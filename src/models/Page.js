import mongoose from "mongoose";

const PageSchema = new mongoose.Schema({
    slug: { type: String, required: true, unique: true },
    title: { type: String, required: true },
    hero: {
        variant: { type: String, enum: ["v1", "v2"], default: "v1" },
        heading: { type: String, default: "Welcome to our platform" },
        subheading: { type: String, default: "We provide the best services for your business" },
        ctaText: { type: String, default: "Get Started" },
        ctaLink: { type: String, default: "/contact" },
        backgroundImageUrl: { type: String, default: "" },
    },
    sections: [
        {
            type: { type: String }, // e.g., "features", "testimonials", "cta", "text", "stats"
            content: { type: mongoose.Schema.Types.Mixed },
            order: { type: Number, default: 0 }
        }
    ],
    isPublished: { type: Boolean, default: true }
}, { timestamps: true });

export default mongoose.models.Page || mongoose.model("Page", PageSchema);
