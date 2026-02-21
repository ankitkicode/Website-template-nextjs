import mongoose from "mongoose";

const TeamMemberSchema = new mongoose.Schema({
    name: { type: String, required: true },
    role: { type: String, default: "" },
    bio: { type: String, default: "" },
    avatarUrl: { type: String, default: "" },
    twitterUrl: { type: String, default: "" },
    linkedinUrl: { type: String, default: "" },
    githubUrl: { type: String, default: "" },
    isActive: { type: Boolean, default: true },
    order: { type: Number, default: 0 },
}, { timestamps: true });

const TeamSectionConfigSchema = new mongoose.Schema({
    variant: { type: String, enum: ["v1", "v2"], default: "v1" },
    badge: { type: String, default: "" },
    title: { type: String, default: "" },
    subtitle: { type: String, default: "" },
    showSection: { type: Boolean, default: true },
}, { timestamps: true });

export default mongoose.models.TeamMember || mongoose.model("TeamMember", TeamMemberSchema);

if (mongoose.models.TeamSectionConfig) delete mongoose.models.TeamSectionConfig;
export const TeamSectionConfig = mongoose.model("TeamSectionConfig", TeamSectionConfigSchema);
