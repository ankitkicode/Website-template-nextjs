import mongoose from "mongoose";

// ─── Individual Service Schema ────────────────────────────────
const ServiceSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String, required: true },
    iconUrl: { type: String, default: "" },
    iconName: { type: String, default: "CheckCircle" },
    imageUrl: { type: String, default: "" }, // optional cover image
    price: { type: Number },
    features: [{ type: String }],
    isActive: { type: Boolean, default: true },
    order: { type: Number, default: 0 }
}, { timestamps: true });

// ─── Section-level Settings (single doc) ─────────────────────
// Stores display settings for the entire Services section on the homepage.
const ServiceSectionConfigSchema = new mongoose.Schema({
    variant: { type: String, enum: ["v1", "v2"], default: "v1" },
    title: { type: String, default: "Our Services" },
    subtitle: { type: String, default: "Comprehensive solutions tailored to elevate your business to the next level." },
}, { timestamps: true });

export default mongoose.models.Service || mongoose.model("Service", ServiceSchema);

export const ServiceSectionConfig =
    mongoose.models.ServiceSectionConfig ||
    mongoose.model("ServiceSectionConfig", ServiceSectionConfigSchema);
