import express from "express";
import {
    getSummary,
    listLeads,
    createLead,
    importLeads,
    getLead,
    updateLead,
    addActivity,
    deleteLead,
    previewEstimate,
    sendLeadEstimate,
    convertLead,
    markLost,
    listFollowUps,
    listCustomers,
    getCustomer,
    exportLeads,
} from "../controllers/crmController.js";
import { protect, authorizeRoles } from "../middleware/auth.js";

// Built-in CRM: everything is admin-only
const adminOnly = [protect, authorizeRoles("owner", "admin")];

const crmRouter = express.Router();

crmRouter.get("/summary", adminOnly, getSummary);
crmRouter.get("/leads", adminOnly, listLeads);
crmRouter.get("/leads/export", adminOnly, exportLeads);
crmRouter.post("/leads", adminOnly, createLead);
crmRouter.post("/leads/import", adminOnly, importLeads);
crmRouter.get("/leads/:id", adminOnly, getLead);
crmRouter.patch("/leads/:id", adminOnly, updateLead);
crmRouter.delete("/leads/:id", adminOnly, deleteLead);
crmRouter.post("/leads/:id/activity", adminOnly, addActivity);
crmRouter.post("/leads/:id/estimate/preview", adminOnly, previewEstimate);
crmRouter.post("/leads/:id/estimate/send", adminOnly, sendLeadEstimate);
crmRouter.post("/leads/:id/convert", adminOnly, convertLead);
crmRouter.post("/leads/:id/lost", adminOnly, markLost);
crmRouter.get("/follow-ups", adminOnly, listFollowUps);
crmRouter.get("/customers", adminOnly, listCustomers);
crmRouter.get("/customers/:key", adminOnly, getCustomer);

export default crmRouter;
