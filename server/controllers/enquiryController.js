import Enquiry from "../models/Enquiry.js";
import { sendCustomerEnquiryNotificationEmail } from "../utils/emailService.js";

// Public: Create enquiry from Contact page
export const createEnquiry = async (req, res) => {
    try {
        const { firstName, lastName, email, phone, subject, message, serviceType } = req.body;

        if (!firstName || !lastName || !email || !subject || !message) {
            return res.json({ success: false, message: "Please fill all required fields" });
        }

        const enquiry = await Enquiry.create({
            firstName,
            lastName,
            email,
            phone: phone || "",
            subject,
            message,
            serviceType: serviceType || "general"
        });

        // Dispatch email notification to admin (rshekhar418@gmail.com)
        sendCustomerEnquiryNotificationEmail({
            firstName,
            lastName,
            email,
            phone,
            subject,
            message,
            serviceType
        }).catch(err => console.error("Async enquiry notification error:", err.message));

        res.json({
            success: true,
            message: "Thank you for reaching out! Our team will contact you shortly.",
            enquiryId: enquiry._id
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Admin: Get all enquiries
export const getEnquiries = async (req, res) => {
    try {
        const { status } = req.query;
        const filter = status && status !== "all" ? { status } : {};
        const enquiries = await Enquiry.find(filter).sort({ createdAt: -1 });
        res.json({ success: true, enquiries });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Admin: Update enquiry status & notes
export const updateEnquiryStatus = async (req, res) => {
    try {
        const { id, status, adminNotes } = req.body;

        const updateData = {};
        if (status) updateData.status = status;
        if (adminNotes !== undefined) updateData.adminNotes = adminNotes;

        const enquiry = await Enquiry.findByIdAndUpdate(id, updateData, { new: true });
        res.json({ success: true, message: "Enquiry updated", enquiry });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Admin: Delete enquiry
export const deleteEnquiry = async (req, res) => {
    try {
        const { id } = req.params;
        await Enquiry.findByIdAndDelete(id);
        res.json({ success: true, message: "Enquiry deleted" });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};
