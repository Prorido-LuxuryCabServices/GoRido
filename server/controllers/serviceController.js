import Service from "../models/Service.js";
import { findBlockedWord } from "../utils/contentGuard.js";

// Public: Get all active services
export const getServices = async (req, res) => {
    try {
        const services = await Service.find({ isActive: true }).sort({ order: 1, createdAt: 1 });
        res.json({ success: true, services });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Admin: Get all services including inactive
export const getAllServicesAdmin = async (req, res) => {
    try {
        const services = await Service.find({}).sort({ order: 1, createdAt: 1 });
        res.json({ success: true, services });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Admin: Save or update service
export const saveService = async (req, res) => {
    try {
        const { id, name, slug, serviceType, tagline, description, features, startingPrice, pricingUnit, icon, image, isActive, order } = req.body;

        if (!name || !slug || !serviceType || !startingPrice) {
            return res.json({ success: false, message: "Please fill all required service fields" });
        }

        const blocked = findBlockedWord(name, slug, tagline, description, features);
        if (blocked) {
            return res.json({ success: false, message: `Please remove the word "${blocked}". It is on the blocked-keyword list because search engines treat it as spam.` });
        }

        let service;
        if (id) {
            service = await Service.findByIdAndUpdate(
                id,
                { name, slug: slug.toLowerCase().trim(), serviceType, tagline, description, features, startingPrice, pricingUnit, icon, image, isActive, order },
                { new: true }
            );
        } else {
            service = await Service.create({
                name, slug: slug.toLowerCase().trim(), serviceType, tagline, description, features, startingPrice, pricingUnit, icon, image, isActive, order
            });
        }

        res.json({ success: true, message: "Service saved successfully", service });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Admin: Delete service
export const deleteService = async (req, res) => {
    try {
        const { id } = req.params;
        await Service.findByIdAndDelete(id);
        res.json({ success: true, message: "Service deleted" });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};
