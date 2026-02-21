import dbConnect from "@/lib/db";
import Brand, { BrandSectionConfig } from "@/models/Brand";
import { Brands } from "./brands";

const DEFAULT_BRANDS = [
    { name: "Google", websiteUrl: "https://google.com", order: 0 },
    { name: "Microsoft", websiteUrl: "https://microsoft.com", order: 1 },
    { name: "Amazon", websiteUrl: "https://amazon.com", order: 2 },
    { name: "Stripe", websiteUrl: "https://stripe.com", order: 3 },
    { name: "Vercel", websiteUrl: "https://vercel.com", order: 4 },
    { name: "Shopify", websiteUrl: "https://shopify.com", order: 5 },
    { name: "Figma", websiteUrl: "https://figma.com", order: 6 },
    { name: "Notion", websiteUrl: "https://notion.so", order: 7 },
    { name: "Slack", websiteUrl: "https://slack.com", order: 8 },
    { name: "GitHub", websiteUrl: "https://github.com", order: 9 },
    { name: "Linear", websiteUrl: "https://linear.app", order: 10 },
    { name: "Supabase", websiteUrl: "https://supabase.com", order: 11 },
];

const DEFAULT_CONFIG = {
    variant: "v1",
    badge: "Trusted by",
    title: "Loved by world-class teams",
    subtitle: "Join thousands of companies using our platform to build faster.",
    showSection: true,
};

export async function BrandsSection() {
    await dbConnect();

    const count = await Brand.countDocuments();
    if (count === 0) await Brand.insertMany(DEFAULT_BRANDS);

    let rawConfig = await BrandSectionConfig.findOne().lean();
    // Auto-seed config with badge+title if it doesn't exist
    if (!rawConfig) rawConfig = await BrandSectionConfig.create(DEFAULT_CONFIG);

    const [rawData] = await Promise.all([
        Brand.find({ isActive: true }).sort({ order: 1 }).lean(),
    ]);

    const brands = JSON.parse(JSON.stringify(rawData));
    const config = JSON.parse(JSON.stringify(rawConfig));

    if (config.showSection === false) return null;

    return (
        <Brands
            brands={brands}
            variant={config.variant || "v1"}
            title={config.title || ""}
            subtitle={config.subtitle || ""}
            badge={config.badge || ""}
        />
    );
}

