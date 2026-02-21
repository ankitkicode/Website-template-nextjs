import dbConnect from "@/lib/db";
import CtaBanner from "@/models/CtaBanner";
import { CtaBanner as CtaBannerComponent } from "./cta-banner";

const DEFAULT_BANNER = {
    variant: "v1",
    badge: "Ready to Start?",
    title: "Elevate your digital presence today.",
    subtitle: "Join the fastest-growing companies using our premium framework to build, scale, and succeed.",
    primaryCta: "Get Started Now",
    primaryCtaLink: "/contact",
    secondaryCta: "Book a Demo",
    secondaryCtaLink: "/demo",
    showSection: true,
};

export async function CtaBannerSection() {
    await dbConnect();

    let banner = await CtaBanner.findOne().lean();
    if (!banner) {
        banner = await CtaBanner.create(DEFAULT_BANNER);
        banner = banner.toObject();
    }

    if (banner.showSection === false) return null;

    // Convert ObjectIDs to string to prevent Next.js serialization error
    const serializedBanner = { ...banner, _id: banner._id?.toString() };

    return <CtaBannerComponent {...serializedBanner} />;
}
