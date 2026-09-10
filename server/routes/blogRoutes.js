import express from "express";
import {
    getPublishedBlogs,
    getBlogBySlug,
    getAllBlogs,
    saveBlog,
    deleteBlog
} from "../controllers/blogController.js";
import { protect } from "../middleware/auth.js";

const blogRouter = express.Router();

// Public routes
blogRouter.get("/", getPublishedBlogs);
blogRouter.get("/post/:slug", getBlogBySlug);

// Admin routes
blogRouter.get("/admin/all", protect, getAllBlogs);
blogRouter.post("/admin/save", protect, saveBlog);
blogRouter.delete("/admin/:id", protect, deleteBlog);

export default blogRouter;
