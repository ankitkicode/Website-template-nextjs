import mongoose from "mongoose";

const BrandSchema = new mongoose.Schema({
    name: { type: String, required: true },          // "Google"
    logoUrl: { type: String, default: "" },          // optional image URL
    websiteUrl: { type: String, default: "" },       // optional link
    isActive: { type: Boolean, default: true },
    order: { type: Number, default: 0 },
}, { timestamps: true });

const BrandSectionConfigSchema = new mongoose.Schema({
    variant: { type: String, enum: ["v1", "v2"], default: "v1" },
    title: { type: String, default: "" },
    subtitle: { type: String, default: "" },
    badge: { type: String, default: "" },
    showSection: { type: Boolean, default: true },
}, { timestamps: true });

export default mongoose.models.Brand || mongoose.model("Brand", BrandSchema);

// In dev, always re-register so schema additions (subtitle, badge, etc.) are not silently stripped
if (mongoose.models.BrandSectionConfig) delete mongoose.models.BrandSectionConfig;

export const BrandSectionConfig = mongoose.model("BrandSectionConfig", BrandSectionConfigSchema);

