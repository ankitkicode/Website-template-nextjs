import mongoose from "mongoose";

// ─── Individual Stat Schema ────────────────────────────────
const StatSchema = new mongoose.Schema({
    value: { type: String, required: true },        // e.g. "500+"
    label: { type: String, required: true },        // e.g. "Happy Clients"
    description: { type: String, default: "" },     // optional subtitle
    iconName: { type: String, default: "Star" },    // Lucide icon name
    isActive: { type: Boolean, default: true },
    order: { type: Number, default: 0 },
}, { timestamps: true });

// ─── Section-level Settings (single doc) ──────────────────
const StatSectionConfigSchema = new mongoose.Schema({
    variant: { type: String, enum: ["v1", "v2"], default: "v1" },
    title: { type: String, default: "" },
    subtitle: { type: String, default: "" },
    badge: { type: String, default: "" },
    showSection: { type: Boolean, default: true },
}, { timestamps: true });

export default mongoose.models.Stat || mongoose.model("Stat", StatSchema);

export const StatSectionConfig =
    mongoose.models.StatSectionConfig ||
    mongoose.model("StatSectionConfig", StatSectionConfigSchema);
