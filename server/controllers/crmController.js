// Built-in CRM (client's request: "create our own CRM"). Leads live in the Enquiry collection, so
// every website form already feeds it; this controller adds the pipeline, follow-ups, estimates,
// conversion to a booking, customers and the source report. All routes are admin-only.
import Enquiry from "../models/Enquiry.js";
import Booking from "../models/Booking.js";
import Car from "../models/Car.js";
import User from "../models/User.js";
import Vendor from "../models/Vendor.js";
import { computeFareBreakdown } from "./pricingController.js";
import {
    OPEN_STAGES,
    STAGES,
    SOURCES,
    stageOf,
    isOpen,
    phoneKey,
    customerKey,
    followUpBucket,
    buildSummary,
    buildCustomers,
    estimateLines,
    bookingServiceType,
    leadName,
} from "../services/crmCore.js";

const staffName = (req) => req.user?.name || req.user?.email || "Staff";
const clientUrl = () => process.env.CLIENT_URL || "https://gorido.in";

const note = (lead, type, text, by) => {
    lead.activities.push({ type, text, by: by || "System", at: new Date() });
    lead.lastActivityAt = new Date();
};

const asDate = (v) => {
    if (!v) return null;
    const d = new Date(v);
    return Number.isNaN(d.getTime()) ? null : d;
};

const cleanTrip = (t = {}) => ({
    serviceType: String(t.serviceType || "").slice(0, 40),
    pickupLocation: String(t.pickupLocation || "").slice(0, 200),
    dropLocation: String(t.dropLocation || "").slice(0, 200),
    pickupDate: asDate(t.pickupDate),
    returnDate: asDate(t.returnDate),
    pickupTime: String(t.pickupTime || "").slice(0, 12),
    dropTime: String(t.dropTime || "").slice(0, 12),
    passengers: Math.max(0, Number(t.passengers) || 0),
    distanceKm: Math.max(0, Number(t.distanceKm) || 0),
    carId: t.carId || null,
});

// Open-lead lookup used when a customer books on the website after enquiring
export const findOpenLead = async ({ phone, email }) => {
    const key = phoneKey(phone);
    const or = [];
    if (key.length >= 7) or.push({ phone: new RegExp(`${key}$`) });
    if (email) or.push({ email: String(email).trim().toLowerCase() });
    if (!or.length) return null;
    return Enquiry.findOne({ $or: or, status: { $nin: ["converted", "lost", "resolved"] } }).sort({ createdAt: -1 });
};

/** Called after a website booking: closes the customer's open lead as converted */
export const linkBookingToLead = async (booking) => {
    try {
        const lead = await findOpenLead({ phone: booking.customerPhone, email: booking.customerEmail });
        if (!lead) return null;
        lead.status = "converted";
        lead.convertedBookingId = booking._id;
        note(lead, "booking", `Customer booked on ${booking.source || "the website"}: booking #${String(booking._id).slice(-6).toUpperCase()}`, "System");
        await lead.save();
        booking.leadId = lead._id;
        await booking.save();
        return lead;
    } catch (err) {
        console.warn("CRM: could not link booking to lead:", err.message);
        return null;
    }
};

// ------------------------------------------------------------------ dashboard
export const getSummary = async (req, res) => {
    try {
        const [leads, bookings] = await Promise.all([
            Enquiry.find({}).select("status source createdAt lastActivityAt followUpAt expectedValue estimate estimateAmount").lean(),
            Booking.find({}).select("status price source createdAt").lean(),
        ]);
        res.json({ success: true, summary: buildSummary(leads, bookings) });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// ------------------------------------------------------------------ leads
export const listLeads = async (req, res) => {
    try {
        const { stage, source, q, assignedTo, followUp } = req.query;
        const leads = await Enquiry.find({}).sort({ lastActivityAt: -1, createdAt: -1 }).limit(1500).lean();
        const needle = String(q || "").trim().toLowerCase();
        const rows = leads
            .filter((l) => (!stage || stage === "all" ? true : stageOf(l) === stage))
            .filter((l) => (!source || source === "all" ? true : (l.source || "website") === source))
            .filter((l) => (!assignedTo || assignedTo === "all" ? true : (l.assignedTo || "") === assignedTo))
            .filter((l) => {
                if (!followUp || followUp === "all") return true;
                return followUpBucket(l) === followUp;
            })
            .filter((l) => {
                if (!needle) return true;
                return `${leadName(l)} ${l.email} ${l.phone} ${l.subject} ${l.message} ${(l.tags || []).join(" ")}`.toLowerCase().includes(needle);
            })
            .map((l) => ({ ...l, stage: stageOf(l), followUpBucket: followUpBucket(l) }));
        res.json({ success: true, leads: rows });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

const validateContact = ({ firstName, phone, email }) => {
    if (!String(firstName || "").trim()) return "Please enter the customer's name.";
    if (!String(phone || "").trim() && !String(email || "").trim()) return "Add a phone number or an email so we can reach the customer.";
    return null;
};

const buildLead = (row, req) => {
    const source = SOURCES.includes(row.source) ? row.source : "other";
    return {
        firstName: String(row.firstName || "").trim().slice(0, 80),
        lastName: String(row.lastName || "").trim().slice(0, 80),
        email: String(row.email || "").trim().toLowerCase().slice(0, 120),
        phone: String(row.phone || "").trim().slice(0, 30),
        subject: String(row.subject || `Enquiry via ${source.replace("_", " ")}`).slice(0, 160),
        message: String(row.message || "").slice(0, 2000),
        serviceType: String(row.serviceType || row.trip?.serviceType || "general").slice(0, 40),
        sourcePage: String(row.sourcePage || "").slice(0, 200),
        source,
        assignedTo: String(row.assignedTo || staffName(req)).slice(0, 80),
        priority: ["low", "normal", "high"].includes(row.priority) ? row.priority : "normal",
        followUpAt: asDate(row.followUpAt),
        followUpNote: String(row.followUpNote || "").slice(0, 300),
        expectedValue: Math.max(0, Number(row.expectedValue) || 0),
        tags: Array.isArray(row.tags) ? row.tags.map((t) => String(t).trim()).filter(Boolean).slice(0, 10) : [],
        trip: cleanTrip(row.trip),
    };
};

export const createLead = async (req, res) => {
    try {
        const problem = validateContact(req.body);
        if (problem) return res.json({ success: false, message: problem });
        const data = buildLead(req.body, req);
        const lead = new Enquiry(data);
        note(lead, "created", `Lead added by hand (${data.source.replace("_", " ")})`, staffName(req));
        await lead.save();
        res.json({ success: true, message: "Lead added.", lead });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

export const importLeads = async (req, res) => {
    try {
        const rows = Array.isArray(req.body.rows) ? req.body.rows.slice(0, 500) : [];
        if (!rows.length) return res.json({ success: false, message: "The file has no rows to import." });
        let added = 0;
        const skipped = [];
        for (let i = 0; i < rows.length; i++) {
            const row = rows[i] || {};
            const problem = validateContact(row);
            if (problem) {
                skipped.push({ row: i + 2, reason: problem });
                continue;
            }
            const lead = new Enquiry(buildLead(row, req));
            note(lead, "created", "Imported from a spreadsheet", staffName(req));
            await lead.save();
            added += 1;
        }
        res.json({ success: true, message: `${added} lead${added === 1 ? "" : "s"} imported${skipped.length ? `, ${skipped.length} skipped` : ""}.`, added, skipped });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

export const getLead = async (req, res) => {
    try {
        const lead = await Enquiry.findById(req.params.id).lean();
        if (!lead) return res.status(404).json({ success: false, message: "Lead not found." });
        const key = customerKey(lead);
        const phoneRe = phoneKey(lead.phone).length >= 7 ? new RegExp(`${phoneKey(lead.phone)}$`) : null;
        const or = [];
        if (phoneRe) or.push({ phone: phoneRe });
        if (lead.email) or.push({ email: lead.email });
        const [others, bookings] = await Promise.all([
            or.length ? Enquiry.find({ $or: or, _id: { $ne: lead._id } }).select("subject status createdAt source").sort({ createdAt: -1 }).limit(10).lean() : [],
            Booking.find({ $or: [{ customerPhone: phoneRe || "__none__" }, ...(lead.email ? [{ customerEmail: lead.email }] : [])] })
                .select("serviceType pickupLocation dropLocation pickupDate price status paymentStatus source createdAt")
                .sort({ createdAt: -1 })
                .limit(10)
                .lean(),
        ]);
        res.json({
            success: true,
            lead: { ...lead, stage: stageOf(lead), followUpBucket: followUpBucket(lead) },
            history: { key, otherLeads: others.map((o) => ({ ...o, stage: stageOf(o) })), bookings },
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

const EDITABLE_TEXT = ["firstName", "lastName", "email", "phone", "subject", "message", "assignedTo", "followUpNote", "adminNotes", "assignedDriver", "assignedVendor"];

export const updateLead = async (req, res) => {
    try {
        const lead = await Enquiry.findById(req.params.id);
        if (!lead) return res.status(404).json({ success: false, message: "Lead not found." });
        const by = staffName(req);
        const b = req.body;

        EDITABLE_TEXT.forEach((k) => {
            if (b[k] === undefined) return;
            const v = String(b[k]).slice(0, k === "message" ? 2000 : 300);
            if (k === "assignedTo" && v !== lead.assignedTo) note(lead, "assignment", v ? `Assigned to ${v}` : "Unassigned", by);
            if ((k === "assignedDriver" || k === "assignedVendor") && v !== lead[k]) {
                note(lead, "assignment", `${k === "assignedDriver" ? "Driver" : "Vendor"}: ${v || "none"}`, by);
            }
            lead[k] = v;
        });
        if (b.source !== undefined && SOURCES.includes(b.source)) lead.source = b.source;
        if (b.priority !== undefined && ["low", "normal", "high"].includes(b.priority)) lead.priority = b.priority;
        if (b.expectedValue !== undefined) lead.expectedValue = Math.max(0, Number(b.expectedValue) || 0);
        if (b.tags !== undefined) lead.tags = Array.isArray(b.tags) ? b.tags.map((t) => String(t).trim()).filter(Boolean).slice(0, 10) : [];
        if (b.trip !== undefined) lead.trip = { ...(lead.trip?.toObject?.() || {}), ...cleanTrip(b.trip) };
        if (b.followUpAt !== undefined) {
            const next = asDate(b.followUpAt);
            const prev = lead.followUpAt ? new Date(lead.followUpAt).getTime() : 0;
            if ((next ? next.getTime() : 0) !== prev) {
                note(lead, "follow_up", next ? `Follow-up set for ${next.toLocaleDateString("en-IN")}${b.followUpNote ? `: ${b.followUpNote}` : ""}` : "Follow-up cleared", by);
            }
            lead.followUpAt = next;
        }

        if (b.stage !== undefined && b.stage !== stageOf(lead)) {
            if (!STAGES.includes(b.stage)) return res.json({ success: false, message: "Unknown stage." });
            if (b.stage === "converted" && !lead.convertedBookingId) {
                return res.json({ success: false, message: "Use “Convert to booking”: converting a lead creates its booking." });
            }
            const from = stageOf(lead);
            lead.status = b.stage;
            if (b.stage === "lost") lead.lostReason = String(b.lostReason || lead.lostReason || "").slice(0, 200);
            if (b.stage !== "lost") lead.lostReason = "";
            note(lead, "stage", `Stage changed: ${from.replace("_", " ")} → ${b.stage.replace("_", " ")}${b.stage === "lost" && lead.lostReason ? ` (${lead.lostReason})` : ""}`, by);
        }
        await lead.save();
        res.json({ success: true, message: "Lead updated.", lead: { ...lead.toObject(), stage: stageOf(lead), followUpBucket: followUpBucket(lead) } });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

export const addActivity = async (req, res) => {
    try {
        const { type = "note", text = "" } = req.body;
        if (!["note", "call", "whatsapp", "email"].includes(type)) return res.json({ success: false, message: "Unknown activity type." });
        if (!String(text).trim()) return res.json({ success: false, message: "Write what happened." });
        const lead = await Enquiry.findById(req.params.id);
        if (!lead) return res.status(404).json({ success: false, message: "Lead not found." });
        note(lead, type, String(text).trim().slice(0, 1000), staffName(req));
        // First real contact moves a new lead along
        if (stageOf(lead) === "new" && type !== "note") {
            lead.status = "contacted";
            note(lead, "stage", "Stage changed: new → contacted", "System");
        }
        await lead.save();
        res.json({ success: true, lead: { ...lead.toObject(), stage: stageOf(lead) } });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

export const deleteLead = async (req, res) => {
    try {
        await Enquiry.findByIdAndDelete(req.params.id);
        res.json({ success: true, message: "Lead deleted." });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// ------------------------------------------------------------------ estimates
const fareInputs = (lead, body) => {
    const t = { ...(lead.trip?.toObject?.() || lead.trip || {}), ...cleanTrip(body) };
    return {
        serviceType: bookingServiceType(body.serviceType || t.serviceType || lead.serviceType),
        carId: body.carId || t.carId || lead.estimate?.car || null,
        pickupLocation: t.pickupLocation,
        dropLocation: t.dropLocation,
        pickupDate: t.pickupDate,
        returnDate: t.returnDate || t.pickupDate,
        pickupTime: t.pickupTime || "10:00 AM",
        dropTime: t.dropTime || "08:00 PM",
        distanceKm: Number(body.distanceKm ?? t.distanceKm) || 0,
        packageHours: Number(body.packageHours) || 8,
    };
};

/** Price the trip with the same pricing engine the website uses, without saving anything */
export const previewEstimate = async (req, res) => {
    try {
        const lead = await Enquiry.findById(req.params.id);
        if (!lead) return res.status(404).json({ success: false, message: "Lead not found." });
        const input = fareInputs(lead, req.body);
        if (!input.carId) return res.json({ success: false, message: "Choose a vehicle first." });
        if (input.serviceType.startsWith("outstation") && !input.distanceKm) {
            return res.json({ success: false, message: "Enter the one-way distance in km for an outstation trip." });
        }
        const fare = await computeFareBreakdown(input);
        if (!fare?.totalPrice) return res.json({ success: false, message: "The pricing engine could not price this trip. Check the vehicle and dates." });
        res.json({ success: true, fare: { ...fare, serviceType: input.serviceType }, lines: estimateLines(fare) });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

/** Save the estimate on the lead and give back the link the customer opens to accept and pay */
export const sendLeadEstimate = async (req, res) => {
    try {
        const lead = await Enquiry.findById(req.params.id);
        if (!lead) return res.status(404).json({ success: false, message: "Lead not found." });
        const amount = Math.round(Number(req.body.amount) || 0);
        if (amount <= 0) return res.json({ success: false, message: "Enter or calculate an estimate amount first." });
        const trip = cleanTrip({ ...(lead.trip?.toObject?.() || {}), ...req.body });
        const lines = Array.isArray(req.body.lines) ? req.body.lines.map(String).slice(0, 30) : [];
        const description = [String(req.body.description || "").trim(), ...lines].filter(Boolean).join("\n");

        lead.trip = trip;
        lead.estimate = {
            amount,
            description,
            car: trip.carId || lead.estimate?.car || null,
            serviceType: bookingServiceType(trip.serviceType || lead.serviceType),
            pickupDate: trip.pickupDate,
            returnDate: trip.returnDate || trip.pickupDate,
            pickupLocation: trip.pickupLocation,
            dropLocation: trip.dropLocation,
            status: "sent",
            sentAt: new Date(),
            razorpayOrderId: "",
        };
        lead.estimateAmount = amount;
        lead.estimateDetails = description;
        lead.estimateStatus = "sent";
        lead.estimateSentAt = new Date();
        lead.expectedValue = amount;
        if (isOpen(lead)) lead.status = "estimate_sent";
        note(lead, "estimate", `Estimate of Rs ${amount.toLocaleString("en-IN")} sent`, staffName(req));
        await lead.save();

        const estimateUrl = `${clientUrl()}/estimate/${lead.estimateToken}`;
        const greeting = `Hi ${lead.firstName}, here is your GoRido estimate for ${trip.pickupLocation || "your trip"}${trip.dropLocation ? ` to ${trip.dropLocation}` : ""}: Rs ${amount.toLocaleString("en-IN")}. Review it and pay securely here: ${estimateUrl}`;
        const phone = String(lead.phone || "").replace(/\D/g, "");
        res.json({
            success: true,
            message: "Estimate saved. Share the link with the customer.",
            estimateUrl,
            whatsappUrl: phone ? `https://wa.me/${phone.length === 10 ? `91${phone}` : phone}?text=${encodeURIComponent(greeting)}` : "",
            emailUrl: lead.email ? `mailto:${lead.email}?subject=${encodeURIComponent("Your GoRido estimate")}&body=${encodeURIComponent(greeting)}` : "",
            lead: { ...lead.toObject(), stage: stageOf(lead) },
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// ------------------------------------------------------------------ convert / lost
/** Creates the managed booking from the lead (the "converted" step of the workflow) */
export const convertLead = async (req, res) => {
    try {
        const lead = await Enquiry.findById(req.params.id);
        if (!lead) return res.status(404).json({ success: false, message: "Lead not found." });
        if (lead.convertedBookingId) {
            return res.json({ success: true, message: "This lead already has a booking.", bookingId: lead.convertedBookingId });
        }
        const b = req.body;
        const trip = cleanTrip({ ...(lead.trip?.toObject?.() || {}), ...b });
        const carId = b.carId || trip.carId || lead.estimate?.car;
        if (!carId) return res.json({ success: false, message: "Choose the vehicle for this booking." });
        const car = await Car.findById(carId);
        if (!car) return res.json({ success: false, message: "That vehicle was not found." });
        if (!trip.pickupLocation || !trip.pickupDate) return res.json({ success: false, message: "Add the pickup place and date first." });

        const serviceType = bookingServiceType(trip.serviceType || lead.serviceType);
        let price = Math.round(Number(b.price) || Number(lead.estimate?.amount) || Number(lead.estimateAmount) || 0);
        let fare = null;
        if (!price) {
            fare = await computeFareBreakdown({
                serviceType,
                carId,
                pickupLocation: trip.pickupLocation,
                pickupDate: trip.pickupDate,
                returnDate: trip.returnDate || trip.pickupDate,
                pickupTime: trip.pickupTime || "10:00 AM",
                dropTime: trip.dropTime || "08:00 PM",
                distanceKm: trip.distanceKm,
                packageHours: Number(b.packageHours) || 8,
            });
            price = Math.round(fare?.totalPrice || 0);
        }
        if (!price) return res.json({ success: false, message: "Enter the booking amount." });

        let vendor = null;
        if (b.vendorId) vendor = await Vendor.findById(b.vendorId);
        const driverName = String(b.driverName ?? lead.assignedDriver ?? "").trim();
        const customerName = leadName(lead);

        const booking = await Booking.create({
            car: car._id,
            owner: req.user._id,
            serviceType,
            tripSubtype: serviceType,
            bookingMode: "individual",
            bookedTierName: car.category || "Standard",
            bookedModels: `${car.brand} ${car.model}`,
            pickupLocation: trip.pickupLocation,
            dropLocation: trip.dropLocation,
            pickupDate: trip.pickupDate,
            returnDate: trip.returnDate || trip.pickupDate,
            pickupTime: trip.pickupTime || "10:00 AM",
            passengerCount: trip.passengers || 1,
            customerName,
            customerPhone: lead.phone || "",
            customerEmail: lead.email || "",
            passengerDetails: { name: customerName, phone: lead.phone || "", email: lead.email || "" },
            selectedColor: "Any",
            additionalRequirements: [lead.estimate?.description, lead.message].filter(Boolean).join("\n").slice(0, 1500),
            price,
            basePrice: fare?.basePrice || price,
            status: "confirmed",
            paymentStatus: ["paid", "pending"].includes(b.paymentStatus) ? b.paymentStatus : "pending",
            paymentMethod: b.paymentStatus === "paid" ? "offline" : "pay_on_pickup",
            paymentGateway: "manual",
            driverName,
            driverPhone: String(b.driverPhone || "").trim(),
            vehicleNumber: String(b.vehicleNumber || "").trim().toUpperCase(),
            driverAssignedAt: driverName ? new Date() : null,
            vendor: vendor?._id || null,
            vendorName: vendor?.name || "",
            vendorCompany: vendor?.companyName || "",
            vendorPhone: vendor?.phone || "",
            vendorAssignedAt: vendor ? new Date() : null,
            source: lead.source === "website" ? "estimate" : lead.source,
            leadId: lead._id,
        });

        lead.status = "converted";
        lead.convertedBookingId = booking._id;
        lead.trip = trip;
        lead.lostReason = "";
        note(lead, "booking", `Converted: booking #${String(booking._id).slice(-6).toUpperCase()} created for Rs ${price.toLocaleString("en-IN")}`, staffName(req));
        await lead.save();
        res.json({ success: true, message: "Lead converted. The booking is in Manage Bookings.", bookingId: booking._id, booking });
    } catch (error) {
        console.error("CRM convert error:", error);
        res.status(500).json({ success: false, message: error.message });
    }
};

export const markLost = async (req, res) => {
    try {
        const lead = await Enquiry.findById(req.params.id);
        if (!lead) return res.status(404).json({ success: false, message: "Lead not found." });
        if (lead.convertedBookingId) return res.json({ success: false, message: "This lead already has a booking." });
        lead.status = "lost";
        lead.lostReason = String(req.body.reason || "").slice(0, 200);
        note(lead, "stage", `Marked lost${lead.lostReason ? `: ${lead.lostReason}` : ""}`, staffName(req));
        await lead.save();
        res.json({ success: true, lead: { ...lead.toObject(), stage: "lost" } });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// ------------------------------------------------------------------ follow-ups
export const listFollowUps = async (req, res) => {
    try {
        const leads = await Enquiry.find({ followUpAt: { $ne: null }, status: { $nin: ["converted", "lost", "resolved"] } })
            .sort({ followUpAt: 1 })
            .limit(300)
            .lean();
        const rows = leads.map((l) => ({ ...l, stage: stageOf(l), followUpBucket: followUpBucket(l) })).filter((l) => l.followUpBucket !== "none");
        res.json({ success: true, leads: rows });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// ------------------------------------------------------------------ customers
export const listCustomers = async (req, res) => {
    try {
        const [leads, bookings, users] = await Promise.all([
            Enquiry.find({}).select("firstName lastName email phone status source createdAt lastActivityAt").limit(3000).lean(),
            Booking.find({}).select("customerName customerPhone customerEmail price status paymentStatus source createdAt").limit(5000).lean(),
            User.find({}).select("email isWhitelisted").lean(),
        ]);
        res.json({ success: true, customers: buildCustomers(leads, bookings, users) });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

export const getCustomer = async (req, res) => {
    try {
        const key = String(req.params.key || "").trim().toLowerCase();
        const isPhone = /^\d{7,}$/.test(key);
        const leadFilter = isPhone ? { phone: new RegExp(`${key}$`) } : { email: key };
        const bookingFilter = isPhone ? { customerPhone: new RegExp(`${key}$`) } : { customerEmail: key };
        const [leads, bookings] = await Promise.all([
            Enquiry.find(leadFilter).sort({ createdAt: -1 }).limit(50).lean(),
            Booking.find(bookingFilter).sort({ createdAt: -1 }).limit(50).lean(),
        ]);
        res.json({ success: true, leads: leads.map((l) => ({ ...l, stage: stageOf(l) })), bookings });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// ------------------------------------------------------------------ export
const csvCell = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;

export const exportLeads = async (req, res) => {
    try {
        const leads = await Enquiry.find({}).sort({ createdAt: -1 }).limit(5000).lean();
        const head = ["Created", "Name", "Phone", "Email", "Stage", "Source", "Page", "Service", "Pickup", "Drop", "Trip date", "Value", "Assigned to", "Follow-up", "Lost reason", "Subject"];
        const rows = leads.map((l) => [
            l.createdAt ? new Date(l.createdAt).toISOString().slice(0, 10) : "",
            leadName(l),
            l.phone,
            l.email,
            stageOf(l),
            l.source || "website",
            l.sourcePage,
            l.serviceType,
            l.trip?.pickupLocation,
            l.trip?.dropLocation,
            l.trip?.pickupDate ? new Date(l.trip.pickupDate).toISOString().slice(0, 10) : "",
            l.expectedValue || l.estimate?.amount || "",
            l.assignedTo,
            l.followUpAt ? new Date(l.followUpAt).toISOString().slice(0, 10) : "",
            l.lostReason,
            l.subject,
        ]);
        const csv = [head, ...rows].map((r) => r.map(csvCell).join(",")).join("\n");
        res.setHeader("Content-Type", "text/csv; charset=utf-8");
        res.setHeader("Content-Disposition", 'attachment; filename="gorido_leads.csv"');
        res.send(csv);
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

export { OPEN_STAGES };
