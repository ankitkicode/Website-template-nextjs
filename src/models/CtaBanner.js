import mongoose from "mongoose";

// CTA Banner is a single document (no array of items)
const CtaBannerSchema = new mongoose.Schema({
    variant: { type: String, enum: ["v1", "v2"], default: "v1" },
    badge: { type: String, default: "" },
    title: { type: String, default: "" },
    subtitle: { type: String, default: "" },
    primaryCta: { type: String, default: "" },      // button label
    primaryCtaLink: { type: String, default: "/" },
    secondaryCta: { type: String, default: "" },    // optional second button
    secondaryCtaLink: { type: String, default: "/" },
    showSection: { type: Boolean, default: true },
}, { timestamps: true });

if (mongoose.models.CtaBanner) delete mongoose.models.CtaBanner;
export default mongoose.model("CtaBanner", CtaBannerSchema);
