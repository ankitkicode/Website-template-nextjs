import dbConnect from "@/lib/db";
import TeamMember, { TeamSectionConfig } from "@/models/Team";
import { Team } from "./team";

const DEFAULT_TEAM = [
    { name: "Eleanor Pena", role: "CEO & Founder", bio: "Former Google design lead with 15+ years of experience building world-class digital products.", avatarUrl: "https://i.pravatar.cc/300?img=47", twitterUrl: "https://x.com", githubUrl: "https://github.com", order: 0 },
    { name: "Cody Fisher", role: "Head of Engineering", bio: "Full-stack architect specializing in React, Next.js, and high-performance cloud infrastructure.", avatarUrl: "https://i.pravatar.cc/300?img=11", linkedinUrl: "https://linkedin.com", githubUrl: "https://github.com", order: 1 },
    { name: "Esther Howard", role: "Lead Designer", bio: "Award-winning creative director obsessed with typography, grid systems, and micro-interactions.", avatarUrl: "https://i.pravatar.cc/300?img=5", twitterUrl: "https://x.com", linkedinUrl: "https://linkedin.com", order: 2 },
    { name: "Jacob Jones", role: "Growth Marketing", bio: "Data-driven marketer who scaled 3 startups from zero to $10M+ ARR using organic growth.", avatarUrl: "https://i.pravatar.cc/300?img=33", twitterUrl: "https://x.com", order: 3 },
];

const DEFAULT_CONFIG = {
    variant: "v1",
    badge: "Our Team",
    title: "Meet the minds behind the magic",
    subtitle: "A diverse group of designers, engineers, and strategists working together to build incredible experiences.",
    showSection: true,
};

export async function TeamSection() {
    await dbConnect();

    const count = await TeamMember.countDocuments();
    if (count === 0) await TeamMember.insertMany(DEFAULT_TEAM);

    let rawConfig = await TeamSectionConfig.findOne().lean();
    if (!rawConfig) rawConfig = await TeamSectionConfig.create(DEFAULT_CONFIG);

    const [rawData] = await Promise.all([
        TeamMember.find({ isActive: true }).sort({ order: 1 }).lean(),
    ]);

    const team = JSON.parse(JSON.stringify(rawData));
    const config = JSON.parse(JSON.stringify(rawConfig));

    if (config.showSection === false) return null;

    return (
        <Team
            team={team}
            variant={config.variant || "v1"}
            title={config.title || ""}
            subtitle={config.subtitle || ""}
            badge={config.badge || ""}
        />
    );
}
