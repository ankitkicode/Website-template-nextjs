// Server Component — reads Stats + StatSectionConfig directly from DB
import dbConnect from "@/lib/db";
import Stat, { StatSectionConfig } from "@/models/Stat";
import { Stats } from "./stats";

const DEFAULT_STATS = [
    { value: "500+", label: "Happy Clients", description: "Businesses served worldwide", iconName: "Users", order: 0 },
    { value: "99%", label: "Uptime Guarantee", description: "Reliable & always available", iconName: "Shield", order: 1 },
    { value: "120+", label: "Projects Delivered", description: "Across 20+ industries", iconName: "TrendingUp", order: 2 },
    { value: "50+", label: "Countries Reached", description: "Global client presence", iconName: "Globe", order: 3 },
];

export async function StatsSection() {
    await dbConnect();

    // Auto-seed if no stats exist yet
    const count = await Stat.countDocuments();
    if (count === 0) {
        await Stat.insertMany(DEFAULT_STATS);
    }

    const [rawStats, rawConfig] = await Promise.all([
        Stat.find({ isActive: true }).sort({ order: 1 }).lean(),
        StatSectionConfig.findOne().lean(),
    ]);

    const stats = JSON.parse(JSON.stringify(rawStats));
    const config = rawConfig ? JSON.parse(JSON.stringify(rawConfig)) : {};

    if (config.showSection === false) return null;

    return (
        <Stats
            stats={stats}
            variant={config.variant || "v1"}
            title={config.title || ""}
            subtitle={config.subtitle || ""}
            badge={config.badge || ""}
        />
    );
}

