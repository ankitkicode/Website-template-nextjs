import mongoose from "mongoose";

const FaqSchema = new mongoose.Schema({
    question: { type: String, required: true },
    answer: { type: String, required: true },
    isActive: { type: Boolean, default: true },
    order: { type: Number, default: 0 },
}, { timestamps: true });

const FaqSectionConfigSchema = new mongoose.Schema({
    variant: { type: String, enum: ["v1", "v2"], default: "v1" },
    title: { type: String, default: "" },
    subtitle: { type: String, default: "" },
    badge: { type: String, default: "" },
    showSection: { type: Boolean, default: true },
}, { timestamps: true });

export default mongoose.models.Faq || mongoose.model("Faq", FaqSchema);

export const FaqSectionConfig =
    mongoose.models.FaqSectionConfig ||
    mongoose.model("FaqSectionConfig", FaqSectionConfigSchema);
