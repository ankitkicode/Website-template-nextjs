import dbConnect from "@/lib/db";
import Faq, { FaqSectionConfig } from "@/models/Faq";
import { Faq as FaqComponent } from "./faq";

const DEFAULT_FAQS = [
    { question: "What services do you offer?", answer: "We offer a full range of digital solutions including web design, development, SEO, and digital marketing to help your business grow online.", order: 0 },
    { question: "How long does a typical project take?", answer: "Project timelines vary depending on complexity. A simple website typically takes 2–4 weeks, while larger custom applications can take 2–3 months.", order: 1 },
    { question: "Do you offer ongoing support after launch?", answer: "Absolutely! We provide post-launch support and maintenance packages to ensure your website remains up-to-date, secure, and performing optimally.", order: 2 },
    { question: "How do I get started?", answer: "Simply reach out via our contact page or book a free consultation. We'll discuss your goals, timeline, and put together a tailored proposal.", order: 3 },
    { question: "What technologies do you use?", answer: "We build with modern, battle-tested technologies including Next.js, React, Node.js, MongoDB, and Tailwind CSS for fast, scalable, and maintainable products.", order: 4 },
    { question: "Is my data and website secure?", answer: "Security is our top priority. All our projects follow industry best practices including HTTPS, regular backups, and secure authentication protocols.", order: 5 },
];

export async function FaqSection() {
    await dbConnect();

    const count = await Faq.countDocuments();
    if (count === 0) await Faq.insertMany(DEFAULT_FAQS);

    const [rawData, rawConfig] = await Promise.all([
        Faq.find({ isActive: true }).sort({ order: 1 }).lean(),
        FaqSectionConfig.findOne().lean(),
    ]);

    const faqs = JSON.parse(JSON.stringify(rawData));
    const config = rawConfig ? JSON.parse(JSON.stringify(rawConfig)) : {};

    if (config.showSection === false) return null;

    return (
        <FaqComponent
            faqs={faqs}
            variant={config.variant || "v1"}
            title={config.title || "Frequently Asked Questions"}
            subtitle={config.subtitle || ""}
            badge={config.badge || ""}
        />
    );
}
