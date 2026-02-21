import mongoose from "mongoose";

const SiteConfigSchema = new mongoose.Schema({
    clientName: { type: String, default: "Acme Corp" },
    primaryColor: { type: String, default: "#0f172a" },
    logoUrl: { type: String, default: "" },
    seo: {
        titleTemplate: { type: String, default: "%s | Acme Corp" },
        defaultDescription: { type: String, default: "Welcome to our website" },
        ogImage: { type: String, default: "" },
    },
    headerVariant: { type: String, enum: ["v1", "v2"], default: "v1" },
    contact: {
        email: { type: String, default: "hello@example.com" },
        phone: { type: String, default: "+1 234 567 890" },
        address: { type: String, default: "123 Main St, City, Country" },
    },
    navLinks: [
        {
            title: { type: String, required: true },
            href: { type: String, required: true },
            order: { type: Number, default: 0 }
        }
    ]
}, { timestamps: true });

export default mongoose.models.SiteConfig || mongoose.model("SiteConfig", SiteConfigSchema);
