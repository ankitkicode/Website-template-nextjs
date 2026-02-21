// Server Component — reads Testimonials + config directly from DB
import dbConnect from "@/lib/db";
import Testimonial, { TestimonialSectionConfig } from "@/models/Testimonial";
import { Testimonials } from "./testimonials";

const DEFAULT_TESTIMONIALS = [
    {
        name: "Sarah Johnson",
        role: "CEO",
        company: "Acme Inc.",
        content: "Working with this team transformed our digital presence completely. The attention to detail and speed of delivery is unmatched. Highly recommended for any serious business.",
        rating: 5,
        order: 0,
    },
    {
        name: "Michael Chen",
        role: "CTO",
        company: "TechVenture",
        content: "The best development partner we've had. Their code quality is exceptional and they always deliver on time. The admin panel makes managing content a breeze.",
        rating: 5,
        order: 1,
    },
    {
        name: "Priya Sharma",
        role: "Product Manager",
        company: "StartupX",
        content: "Incredible experience from start to finish. They understood our vision immediately and brought it to life beautifully. The performance and UX are outstanding.",
        rating: 5,
        order: 2,
    },
    {
        name: "David Miller",
        role: "Founder",
        company: "GrowthLab",
        content: "Five stars without hesitation. Modern design, blazing fast performance, and an admin dashboard that even non-technical team members love using every day.",
        rating: 5,
        order: 3,
    },
];

export async function TestimonialsSection() {
    await dbConnect();

    // Auto-seed if empty
    const count = await Testimonial.countDocuments();
    if (count === 0) {
        await Testimonial.insertMany(DEFAULT_TESTIMONIALS);
    }

    const [rawData, rawConfig] = await Promise.all([
        Testimonial.find({ isActive: true }).sort({ order: 1 }).lean(),
        TestimonialSectionConfig.findOne().lean(),
    ]);

    const testimonials = JSON.parse(JSON.stringify(rawData));
    const config = rawConfig ? JSON.parse(JSON.stringify(rawConfig)) : {};

    if (config.showSection === false) return null;

    return (
        <Testimonials
            testimonials={testimonials}
            variant={config.variant || "v1"}
            title={config.title || ""}
            subtitle={config.subtitle || ""}
            badge={config.badge || ""}
        />
    );
}
