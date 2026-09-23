import mongoose from "mongoose";

const blogSchema = new mongoose.Schema({
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    category: {
        type: String,
        enum: ["Road Trips", "Travel Tips", "Booking Guide", "Fleet & Luxury", "Company News"],
        default: "Travel Tips"
    },
    summary: { type: String, required: true },
    content: { type: String, required: true },
    author: { type: String, default: "GoRido Editorial Team" },
    readTime: { type: String, default: "5 min read" },
    image: { type: String, default: "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?q=80&w=1200" },
    isPublished: { type: Boolean, default: true },
    status: {
        type: String,
        enum: ["draft", "scheduled", "published"],
        default: "published"
    },
    scheduledAt: { type: Date },
    views: { type: Number, default: 0 },
    tags: [{ type: String }]
}, { timestamps: true });

// Auto-generate slug from title if not explicitly provided
blogSchema.pre("validate", function (next) {
    if (!this.slug && this.title) {
        this.slug = this.title
            .toLowerCase()
            .replace(/[^\w ]+/g, "")
            .replace(/ +/g, "-");
    }
    next();
});

const Blog = mongoose.model("Blog", blogSchema);

export default Blog;
