// Pure logic for the built-in CRM: stages, sources, summaries and customer roll-ups.
// Nothing here touches the database, so it can be tested on its own (see the CRM test).

export const OPEN_STAGES = ["new", "contacted", "estimate_sent"];
export const STAGES = [...OPEN_STAGES, "converted", "lost"];

export const STAGE_LABELS = {
    new: "New",
    contacted: "Contacted",
    estimate_sent: "Estimate sent",
    converted: "Converted",
    lost: "Lost",
};

export const SOURCES = ["website", "whatsapp", "email", "phone", "walk_in", "referral", "other"];
export const SOURCE_LABELS = {
    website: "Website form",
    whatsapp: "WhatsApp",
    email: "Email",
    phone: "Phone call",
    walk_in: "Walk-in",
    referral: "Referral",
    other: "Other",
    estimate: "Estimate link",
    admin: "Added by staff",
};

/** Older records used "in_review" and "resolved"; they map onto the pipeline stages */
export const stageOf = (lead) => {
    const s = lead?.status || "new";
    if (s === "in_review") return "contacted";
    if (s === "resolved") return "lost";
    return STAGES.includes(s) ? s : "new";
};

export const isOpen = (lead) => OPEN_STAGES.includes(stageOf(lead));

/** Last 10 digits, so +91 98730 41678 and 9873041678 match */
export const phoneKey = (phone) => String(phone || "").replace(/\D/g, "").slice(-10);

export const customerKey = ({ phone, email } = {}) => {
    const p = phoneKey(phone);
    if (p.length >= 7) return p;
    return String(email || "").trim().toLowerCase();
};

export const leadName = (lead) => `${lead?.firstName || ""} ${lead?.lastName || ""}`.trim() || "Unnamed lead";

export const leadValue = (lead) =>
    Number(lead?.expectedValue) || Number(lead?.estimate?.amount) || Number(lead?.estimateAmount) || 0;

const dayKey = (d) => new Date(d).toISOString().slice(0, 10);

const startOfDay = (d) => {
    const x = new Date(d);
    x.setHours(0, 0, 0, 0);
    return x;
};
const endOfDay = (d) => {
    const x = new Date(d);
    x.setHours(23, 59, 59, 999);
    return x;
};

/** "overdue" (before today), "today", "upcoming" (next 7 days), "later" or "none" for an open lead */
export const followUpBucket = (lead, now = new Date()) => {
    if (!isOpen(lead) || !lead.followUpAt) return "none";
    const t = new Date(lead.followUpAt).getTime();
    if (t < startOfDay(now).getTime()) return "overdue";
    if (t <= endOfDay(now).getTime()) return "today";
    if (t <= endOfDay(new Date(now.getTime() + 7 * 86400000)).getTime()) return "upcoming";
    return "later";
};

const pct = (a, b) => (b > 0 ? Math.round((a / b) * 1000) / 10 : 0);

/**
 * Dashboard numbers: pipeline by stage, conversion, follow-ups, and the source report that joins
 * leads with the bookings each source produced.
 */
export const buildSummary = (leads = [], bookings = [], now = new Date()) => {
    const byStage = Object.fromEntries(STAGES.map((s) => [s, { count: 0, value: 0 }]));
    const sources = {};
    const src = (key) => (sources[key] = sources[key] || { source: key, label: SOURCE_LABELS[key] || key, leads: 0, open: 0, converted: 0, lost: 0, bookings: 0, revenue: 0 });
    const followUps = { overdue: 0, today: 0, upcoming: 0 };

    leads.forEach((lead) => {
        const stage = stageOf(lead);
        byStage[stage].count += 1;
        byStage[stage].value += leadValue(lead);
        const row = src(lead.source || "website");
        row.leads += 1;
        if (stage === "converted") row.converted += 1;
        else if (stage === "lost") row.lost += 1;
        else row.open += 1;
        const bucket = followUpBucket(lead, now);
        if (followUps[bucket] !== undefined) followUps[bucket] += 1;
    });

    const live = bookings.filter((b) => b.status !== "cancelled");
    live.forEach((b) => {
        const row = src(b.source || "website");
        row.bookings += 1;
        row.revenue += Number(b.price) || 0;
    });

    const converted = byStage.converted.count;
    const lost = byStage.lost.count;
    const open = OPEN_STAGES.reduce((n, s) => n + byStage[s].count, 0);

    // New leads per day for the last 7 days
    const days = [];
    for (let i = 6; i >= 0; i--) {
        const d = new Date(now.getTime() - i * 86400000);
        days.push({ date: dayKey(d), count: 0 });
    }
    leads.forEach((lead) => {
        const k = lead.createdAt ? dayKey(lead.createdAt) : "";
        const slot = days.find((x) => x.date === k);
        if (slot) slot.count += 1;
    });

    return {
        totals: {
            leads: leads.length,
            open,
            converted,
            lost,
            // Of the leads that were closed one way or the other, how many became bookings
            conversionRate: pct(converted, converted + lost),
            openValue: OPEN_STAGES.reduce((n, s) => n + byStage[s].value, 0),
            bookings: live.length,
            revenue: live.reduce((n, b) => n + (Number(b.price) || 0), 0),
        },
        byStage,
        followUps,
        bySource: Object.values(sources)
            .map((r) => ({ ...r, conversionRate: pct(r.converted, r.converted + r.lost) }))
            .sort((a, b) => b.leads + b.bookings - (a.leads + a.bookings)),
        newLast7Days: days,
    };
};

/** One row per customer, joined across leads and bookings by phone (or email) */
export const buildCustomers = (leads = [], bookings = [], users = []) => {
    const map = new Map();
    const get = (key, seed) => {
        if (!map.has(key)) {
            map.set(key, {
                key,
                name: seed.name || "",
                phone: seed.phone || "",
                email: seed.email || "",
                leads: 0,
                openLeads: 0,
                bookings: 0,
                spent: 0,
                firstSeen: null,
                lastActivity: null,
                lastBookingAt: null,
                sources: new Set(),
            });
        }
        const c = map.get(key);
        if (!c.name && seed.name) c.name = seed.name;
        if (!c.phone && seed.phone) c.phone = seed.phone;
        if (!c.email && seed.email) c.email = seed.email;
        return c;
    };
    const touch = (c, when) => {
        if (!when) return;
        const t = new Date(when);
        if (!c.firstSeen || t < c.firstSeen) c.firstSeen = t;
        if (!c.lastActivity || t > c.lastActivity) c.lastActivity = t;
    };

    leads.forEach((lead) => {
        const key = customerKey(lead);
        if (!key) return;
        const c = get(key, { name: leadName(lead), phone: lead.phone, email: lead.email });
        c.leads += 1;
        if (isOpen(lead)) c.openLeads += 1;
        c.sources.add(lead.source || "website");
        touch(c, lead.createdAt);
        touch(c, lead.lastActivityAt);
    });

    bookings.forEach((b) => {
        const key = customerKey({ phone: b.customerPhone, email: b.customerEmail });
        if (!key) return;
        const c = get(key, { name: b.customerName, phone: b.customerPhone, email: b.customerEmail });
        c.bookings += 1;
        if (b.status !== "cancelled" && (b.paymentStatus === "paid" || b.status === "confirmed" || b.status === "completed")) {
            c.spent += Number(b.price) || 0;
        }
        c.sources.add(b.source || "website");
        touch(c, b.createdAt);
        if (!c.lastBookingAt || new Date(b.createdAt) > c.lastBookingAt) c.lastBookingAt = new Date(b.createdAt);
    });

    const userByEmail = new Map(users.map((u) => [String(u.email || "").toLowerCase(), u]));
    return [...map.values()]
        .map((c) => {
            const u = userByEmail.get(String(c.email || "").toLowerCase());
            return { ...c, sources: [...c.sources], registered: Boolean(u), whitelisted: Boolean(u?.isWhitelisted) };
        })
        .sort((a, b) => (b.lastActivity?.getTime() || 0) - (a.lastActivity?.getTime() || 0));
};

/** Lines for the estimate text, taken from the pricing engine's breakdown */
export const estimateLines = (fare = {}) => {
    const inr = (n) => `Rs ${Math.round(Number(n) || 0).toLocaleString("en-IN")}`;
    const lines = [];
    const add = (label, v) => {
        if (Number(v) > 0) lines.push(`${label}: ${inr(v)}`);
    };
    add("Base fare", fare.basePrice);
    if (fare.includedKm) lines.push(`Included distance: ${fare.includedKm} km`);
    if (fare.perKmRate) lines.push(`Per-km rate: ${inr(fare.perKmRate)}/km`);
    add("Extra km charges", fare.extraKmCharges);
    add("Driver allowance", fare.driverAllowance);
    add("Night charges", fare.nightCharges);
    add("Extra hours", fare.durationCharges);
    add("Peak charge", fare.peakSurgeCharges);
    add("Toll", fare.tollCharges);
    add("Parking", fare.parkingCharges);
    add("Permit", fare.permitCharges);
    if (Number(fare.discountAmount) > 0) lines.push(`Discount: -${inr(fare.discountAmount)}`);
    add(`GST (${fare.gstPercentage ?? 5}%)`, fare.taxAmount);
    if (fare.totalPrice) lines.push(`Total: ${inr(fare.totalPrice)}`);
    return lines;
};

export const SERVICE_TO_BOOKING = {
    outstation: "outstation_roundtrip",
    outstation_oneway: "outstation_roundtrip",
    outstation_roundtrip: "outstation_roundtrip",
    airport: "airport_transfer",
    airport_transfer: "airport_transfer",
    local: "local_hourly",
    local_hourly: "local_hourly",
    hourly: "local_hourly",
    daily_rental: "daily_rental",
    corporate: "corporate",
    wedding: "wedding",
};

export const bookingServiceType = (type) => SERVICE_TO_BOOKING[String(type || "").toLowerCase()] || "outstation_roundtrip";
