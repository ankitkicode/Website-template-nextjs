import mongoose from "mongoose";

const FooterSchema = new mongoose.Schema({
    variant: { type: String, enum: ["v1", "v2"], default: "v1" },
    description: { type: String, default: "Building digital products, brands, and experiences." },
    copyrightText: { type: String, default: "© 2024 Acme Inc. All rights reserved." },
    // Features / Highlights / Links title 1
    column1Title: { type: String, default: "Product" },
    column1Links: [{ label: String, url: String }],
    // Company / Resources / Links title 2
    column2Title: { type: String, default: "Company" },
    column2Links: [{ label: String, url: String }],
    // Socials
    twitterUrl: { type: String, default: "" },
    githubUrl: { type: String, default: "" },
    linkedinUrl: { type: String, default: "" },
    instagramUrl: { type: String, default: "" },
    youtubeUrl: { type: String, default: "" },
}, { timestamps: true });

if (mongoose.models.FooterConfig) delete mongoose.models.FooterConfig;
export default mongoose.model("FooterConfig", FooterSchema);
