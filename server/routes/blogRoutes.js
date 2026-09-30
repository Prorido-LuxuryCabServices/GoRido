import express from "express";
import {
    getPublishedBlogs,
    getBlogBySlug,
    getAllBlogs,
    saveBlog,
    deleteBlog
} from "../controllers/blogController.js";
import { protect, authorizeRoles } from "../middleware/auth.js";

// Admin panel endpoints: logged in AND owner/admin role
const adminOnly = [protect, authorizeRoles("owner", "admin")];

const blogRouter = express.Router();

// Public routes
blogRouter.get("/", getPublishedBlogs);
blogRouter.get("/post/:slug", getBlogBySlug);

// Admin routes
blogRouter.get("/admin/all", adminOnly, getAllBlogs);
blogRouter.post("/admin/save", adminOnly, saveBlog);
blogRouter.delete("/admin/:id", adminOnly, deleteBlog);

export default blogRouter;
