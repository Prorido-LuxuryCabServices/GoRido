import Blog from "../models/Blog.js";
import { findBlockedWord } from "../utils/contentGuard.js";

// Public: Get all published blogs (optional category filter)
export const getPublishedBlogs = async (req, res) => {
    try {
        const { category, search } = req.query;
        const now = new Date();
        const baseVisibility = {
            $or: [
                { status: "published", isPublished: true },
                { status: "scheduled", scheduledAt: { $lte: now }, isPublished: true },
                { status: { $exists: false }, isPublished: true }
            ]
        };

        const query = { ...baseVisibility };

        if (category && category !== "All Articles") {
            query.category = category;
        }

        if (search) {
            const regex = new RegExp(search, "i");
            query.$and = [
                baseVisibility,
                { $or: [{ title: regex }, { summary: regex }, { content: regex }] }
            ];
            delete query.$or;
        }

        const blogs = await Blog.find(query).sort({ createdAt: -1 });
        res.json({ success: true, blogs });
    } catch (error) {
        console.error("getPublishedBlogs error:", error);
        res.status(500).json({ success: false, message: error.message });
    }
};

// Public: Get single blog by slug
export const getBlogBySlug = async (req, res) => {
    try {
        const { slug } = req.params;
        const blog = await Blog.findOne({ slug });

        if (!blog) {
            return res.json({ success: false, message: "Blog post not found" });
        }

        // Increment views
        blog.views = (blog.views || 0) + 1;
        await blog.save();

        res.json({ success: true, blog });
    } catch (error) {
        console.error("getBlogBySlug error:", error);
        res.status(500).json({ success: false, message: error.message });
    }
};

// Admin: Get all blogs (including unpublished drafts)
export const getAllBlogs = async (req, res) => {
    try {
        if (req.user.role !== "owner" && req.user.role !== "admin") {
            return res.json({ success: false, message: "Unauthorized" });
        }

        const blogs = await Blog.find({}).sort({ createdAt: -1 });
        res.json({ success: true, blogs });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Admin: Create or Update Blog Post
export const saveBlog = async (req, res) => {
    try {
        if (req.user.role !== "owner" && req.user.role !== "admin") {
            return res.json({ success: false, message: "Unauthorized" });
        }

        const { id, title, slug, category, summary, content, author, readTime, image, isPublished, status, scheduledAt, tags } = req.body;

        if (!title || !summary || !content) {
            return res.json({ success: false, message: "Title, summary, and content are required" });
        }

        const blocked = findBlockedWord(title, slug, summary, content, tags);
        if (blocked) {
            return res.json({ success: false, message: `Please remove the word "${blocked}". It is on the blocked-keyword list because search engines treat it as spam.` });
        }

        const computedSlug = slug
            ? slug.toLowerCase().trim().replace(/ +/g, "-")
            : title.toLowerCase().replace(/[^\w ]+/g, "").replace(/ +/g, "-");

        const blogStatus = status || (isPublished === false ? "draft" : "published");
        const blogScheduledAt = blogStatus === "scheduled" && scheduledAt ? new Date(scheduledAt) : null;

        let blog;
        if (id) {
            blog = await Blog.findByIdAndUpdate(
                id,
                {
                    title: title.trim(),
                    slug: computedSlug,
                    category: category || "Travel Tips",
                    summary: summary.trim(),
                    content: content.trim(),
                    author: author || "GoRido Editorial Team",
                    readTime: readTime || "5 min read",
                    image: image || "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?q=80&w=1200",
                    isPublished: isPublished !== undefined ? isPublished : true,
                    status: blogStatus,
                    scheduledAt: blogScheduledAt,
                    tags: Array.isArray(tags) ? tags : []
                },
                { new: true }
            );
        } else {
            // Check for duplicate slug
            const existing = await Blog.findOne({ slug: computedSlug });
            const finalSlug = existing ? `${computedSlug}-${Date.now().toString().slice(-4)}` : computedSlug;

            blog = await Blog.create({
                title: title.trim(),
                slug: finalSlug,
                category: category || "Travel Tips",
                summary: summary.trim(),
                content: content.trim(),
                author: author || "GoRido Editorial Team",
                readTime: readTime || "5 min read",
                image: image || "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?q=80&w=1200",
                isPublished: isPublished !== undefined ? isPublished : true,
                status: blogStatus,
                scheduledAt: blogScheduledAt,
                tags: Array.isArray(tags) ? tags : []
            });
        }

        res.json({ success: true, message: "Article saved successfully", blog });
    } catch (error) {
        console.error("saveBlog error:", error);
        res.status(500).json({ success: false, message: error.message });
    }
};

// Admin: Delete Blog Post
export const deleteBlog = async (req, res) => {
    try {
        if (req.user.role !== "owner" && req.user.role !== "admin") {
            return res.json({ success: false, message: "Unauthorized" });
        }

        const { id } = req.params;
        await Blog.findByIdAndDelete(id);

        res.json({ success: true, message: "Article deleted successfully" });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};
