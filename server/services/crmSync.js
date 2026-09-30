// Sends website leads and bookings to the client's CRM (section 2.1.6 of the scope).
//
// Two ways to connect, both switched on only by environment variables:
//  1. Zoho CRM: ZOHO_CRM_CLIENT_ID, ZOHO_CRM_CLIENT_SECRET, ZOHO_CRM_REFRESH_TOKEN
//     (optional ZOHO_ACCOUNTS_URL, default https://accounts.zoho.in, and ZOHO_API_URL, default
//     https://www.zohoapis.in for India data-centre accounts). Leads become Zoho Leads; bookings
//     become Deals whose Stage follows the booking status.
//  2. Any other CRM or automation tool: CRM_WEBHOOK_URL receives a JSON POST for every event
//     (optional CRM_WEBHOOK_SECRET is sent as the X-GoRido-Signature HMAC header).
//
// Every call is fire-and-forget: a CRM outage never blocks or fails a booking.
import crypto from "crypto";

const zohoConfigured = () =>
    Boolean(process.env.ZOHO_CRM_CLIENT_ID && process.env.ZOHO_CRM_CLIENT_SECRET && process.env.ZOHO_CRM_REFRESH_TOKEN);
const webhookConfigured = () => Boolean(process.env.CRM_WEBHOOK_URL);

export const crmStatus = () => ({
    zoho: zohoConfigured(),
    webhook: webhookConfigured(),
    enabled: zohoConfigured() || webhookConfigured(),
});

// ---------------------------------------------------------------- Zoho auth
let zohoToken = null;
let zohoTokenExpiry = 0;

const getZohoToken = async () => {
    if (zohoToken && Date.now() < zohoTokenExpiry - 60_000) return zohoToken;
    const base = process.env.ZOHO_ACCOUNTS_URL || "https://accounts.zoho.in";
    const params = new URLSearchParams({
        refresh_token: process.env.ZOHO_CRM_REFRESH_TOKEN,
        client_id: process.env.ZOHO_CRM_CLIENT_ID,
        client_secret: process.env.ZOHO_CRM_CLIENT_SECRET,
        grant_type: "refresh_token",
    });
    const res = await fetch(`${base}/oauth/v2/token?${params}`, { method: "POST" });
    const data = await res.json();
    if (!data.access_token) throw new Error(`Zoho token refresh failed: ${data.error || res.status}`);
    zohoToken = data.access_token;
    zohoTokenExpiry = Date.now() + (Number(data.expires_in) || 3600) * 1000;
    return zohoToken;
};

const zohoRequest = async (method, path, body) => {
    const token = await getZohoToken();
    const base = process.env.ZOHO_API_URL || "https://www.zohoapis.in";
    const res = await fetch(`${base}/crm/v2/${path}`, {
        method,
        headers: { Authorization: `Zoho-oauthtoken ${token}`, "Content-Type": "application/json" },
        body: body ? JSON.stringify(body) : undefined,
    });
    const data = await res.json().catch(() => ({}));
    const row = data?.data?.[0];
    if (!res.ok || (row && row.status && row.status !== "success")) {
        throw new Error(`Zoho ${method} ${path} failed: ${row?.message || data?.message || res.status}`);
    }
    return row?.details?.id || null;
};

// ---------------------------------------------------------------- mapping
const SERVICE_LABELS = {
    outstation_roundtrip: "Outstation (round trip)",
    airport_transfer: "Airport transfer",
    local_hourly: "Hourly rental",
    daily_rental: "Daily rental",
};

// GoRido booking status -> Zoho Deal stage (standard Zoho stages)
const DEAL_STAGE = {
    pending: "Qualification",
    confirmed: "Closed Won",
    completed: "Closed Won",
    cancelled: "Closed Lost",
};

const splitName = (full = "") => {
    const parts = String(full).trim().split(/\s+/);
    return parts.length > 1 ? { first: parts.slice(0, -1).join(" "), last: parts.at(-1) } : { first: "", last: parts[0] || "Customer" };
};

export const leadPayload = (enquiry) => ({
    type: "lead",
    id: String(enquiry._id || ""),
    firstName: enquiry.firstName || "",
    lastName: enquiry.lastName || "",
    email: enquiry.email || "",
    phone: enquiry.phone || "",
    subject: enquiry.subject || "",
    message: enquiry.message || "",
    service: enquiry.serviceType || "general",
    sourcePage: enquiry.sourcePage || "",
    status: enquiry.status || "new",
    createdAt: enquiry.createdAt || new Date(),
});

export const bookingPayload = (booking, source = "website") => {
    const name = booking.customerName || booking.passengerDetails?.name || "";
    return {
        type: "booking",
        id: String(booking._id || ""),
        reference: String(booking._id || "").slice(-6).toUpperCase(),
        source,
        customerName: name,
        phone: booking.customerPhone || booking.passengerDetails?.phone || "",
        email: booking.customerEmail || booking.passengerDetails?.email || "",
        service: SERVICE_LABELS[booking.serviceType] || booking.serviceType || "",
        pickup: booking.pickupLocation || "",
        drop: booking.dropLocation || "",
        pickupDate: booking.pickupDate || null,
        returnDate: booking.returnDate || null,
        vehicle: booking.bookedTierName || "",
        amount: Number(booking.price) || 0,
        bookingStatus: booking.status || "pending",
        paymentStatus: booking.paymentStatus || "pending",
    };
};

// ---------------------------------------------------------------- senders
const postWebhook = async (event, payload) => {
    const body = JSON.stringify({ event, sentAt: new Date().toISOString(), data: payload });
    const headers = { "Content-Type": "application/json" };
    if (process.env.CRM_WEBHOOK_SECRET) {
        headers["X-GoRido-Signature"] = crypto.createHmac("sha256", process.env.CRM_WEBHOOK_SECRET).update(body).digest("hex");
    }
    const res = await fetch(process.env.CRM_WEBHOOK_URL, { method: "POST", headers, body });
    if (!res.ok) throw new Error(`CRM webhook returned ${res.status}`);
};

const zohoLead = async (lead) =>
    zohoRequest("POST", "Leads", {
        data: [
            {
                First_Name: lead.firstName,
                Last_Name: lead.lastName || lead.firstName || "Website lead",
                Email: lead.email || undefined,
                Phone: lead.phone || undefined,
                Lead_Source: "Website",
                Description: [`Service: ${lead.service}`, `Page: ${lead.sourcePage || "-"}`, `Subject: ${lead.subject}`, lead.message].join("\n"),
            },
        ],
        trigger: [],
    });

const zohoDeal = async (booking, existingId) => {
    const { first, last } = splitName(booking.customerName);
    const record = {
        Deal_Name: `GoRido #${booking.reference} · ${booking.service} · ${booking.customerName || last}`,
        Stage: DEAL_STAGE[booking.bookingStatus] || "Qualification",
        Amount: booking.amount,
        Closing_Date: booking.pickupDate ? new Date(booking.pickupDate).toISOString().slice(0, 10) : undefined,
        Lead_Source: booking.source === "website" ? "Website" : "Offline",
        Description: [
            `Customer: ${[first, last].filter(Boolean).join(" ")} · ${booking.phone} · ${booking.email}`,
            `Route: ${booking.pickup} → ${booking.drop}`,
            `Vehicle: ${booking.vehicle || "-"}`,
            `Payment: ${booking.paymentStatus}`,
            `Source: ${booking.source}`,
        ].join("\n"),
    };
    if (existingId) {
        await zohoRequest("PUT", `Deals/${existingId}`, { data: [record], trigger: [] });
        return existingId;
    }
    return zohoRequest("POST", "Deals", { data: [record], trigger: [] });
};

// Saves the CRM record id on the document so later status changes update the same record
const rememberId = async (doc, id) => {
    if (!id || !doc || doc.crmRecordId === id || typeof doc.save !== "function") return;
    doc.crmRecordId = id;
    try {
        await doc.save();
    } catch (err) {
        console.warn("CRM: could not store record id:", err.message);
    }
};

const run = (label, work) => {
    if (!crmStatus().enabled) return Promise.resolve(false);
    return work()
        .then(() => true)
        .catch((err) => {
            console.warn(`CRM sync (${label}) failed:`, err.message);
            return false;
        });
};

/** A new website inquiry: creates a Lead. */
export const syncLead = (enquiry) =>
    run("lead", async () => {
        const lead = leadPayload(enquiry);
        if (webhookConfigured()) await postWebhook("lead.created", lead);
        if (zohoConfigured()) await rememberId(enquiry, await zohoLead(lead));
    });

/** A booking was created or its booking/payment status changed: creates or updates the Deal. */
export const syncBooking = (booking, event = "booking.updated", source = "website") =>
    run(event, async () => {
        const payload = bookingPayload(booking, source);
        if (webhookConfigured()) await postWebhook(event, payload);
        if (zohoConfigured()) await rememberId(booking, await zohoDeal(payload, booking.crmRecordId));
    });
