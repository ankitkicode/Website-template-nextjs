import dbConnect from "@/lib/db";
import FooterConfig from "@/models/Footer";
import SiteConfig from "@/models/SiteConfig";
import { FooterClient } from "./footer-client";

export async function Footer() {
    await dbConnect();

    const [siteRes, footerRes] = await Promise.all([
        SiteConfig.findOne().lean(),
        FooterConfig.findOne().lean()
    ]);

    const siteConfig = siteRes ? JSON.parse(JSON.stringify(siteRes)) : {};
    let footerConfig = footerRes;

    if (!footerConfig) {
        // Provide intelligent defaults if somehow config doesn't exist
        footerConfig = {
            variant: "v1",
            description: "Building digital products, brands, and experiences.",
            copyrightText: "© 2024 Acme Inc. All rights reserved.",
            column1Title: "Product",
            column1Links: [{ label: "Features", url: "/#features" }],
            column2Title: "Company",
            column2Links: [{ label: "About", url: "/about" }]
        };
    } else {
        footerConfig = JSON.parse(JSON.stringify(footerConfig));
        // Fix Next.js ObjectID serialization
        if (footerConfig._id) footerConfig._id = footerConfig._id.toString();
        footerConfig.column1Links?.forEach(l => l._id && (l._id = l._id.toString()));
        footerConfig.column2Links?.forEach(l => l._id && (l._id = l._id.toString()));
    }

    return <FooterClient config={footerConfig} siteConfig={siteConfig} />;
}
