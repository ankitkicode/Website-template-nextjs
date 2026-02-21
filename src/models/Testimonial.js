import mongoose from "mongoose";

// ─── Individual Testimonial ────────────────────────────────
const TestimonialSchema = new mongoose.Schema({
    name: { type: String, required: true },           // "Sarah Johnson"
    role: { type: String, default: "" },              // "CEO at Acme Inc."
    avatarUrl: { type: String, default: "" },         // optional photo
    content: { type: String, required: true },        // the review text
    rating: { type: Number, default: 5, min: 1, max: 5 },
    company: { type: String, default: "" },           // company name
    isActive: { type: Boolean, default: true },
    order: { type: Number, default: 0 },
}, { timestamps: true });

// ─── Section-level Settings ────────────────────────────────
const TestimonialSectionConfigSchema = new mongoose.Schema({
    variant: { type: String, enum: ["v1", "v2"], default: "v1" },
    title: { type: String, default: "" },
    subtitle: { type: String, default: "" },
    badge: { type: String, default: "" },
    showSection: { type: Boolean, default: true },
}, { timestamps: true });

export default mongoose.models.Testimonial ||
    mongoose.model("Testimonial", TestimonialSchema);

export const TestimonialSectionConfig =
    mongoose.models.TestimonialSectionConfig ||
    mongoose.model("TestimonialSectionConfig", TestimonialSectionConfigSchema);
