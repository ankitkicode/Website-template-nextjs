import { Navbar } from "@/components/global/navbar";
import { Footer } from "@/components/layout/footer";
import { Hero } from "@/components/sections/hero";
import { ServicesSection } from "@/components/sections/services-section";
import { StatsSection } from "@/components/sections/stats-section";
import { TestimonialsSection } from "@/components/sections/testimonials-section";
import { BrandsSection } from "@/components/sections/brands-section";
import { FaqSection } from "@/components/sections/faq-section";
import { TeamSection } from "@/components/sections/team-section";
import { CtaBannerSection } from "@/components/sections/cta-banner-section";
import dbConnect from "@/lib/db";
import Page from "@/models/Page";
import Service from "@/models/Service";

// Always render fresh — admin changes reflect instantly
export const dynamic = 'force-dynamic';

async function getHomePageData() {
  await dbConnect();

  // Fetch home page data
  let page = await Page.findOne({ slug: "home" }).lean();

  // Seed if it doesn't exist just so we can demonstrate
  if (!page) {
    page = await Page.create({
      slug: "home",
      title: "Home",
      hero: {
        variant: "v1",
        heading: "Next-Gen Web Experiences",
        subheading: "Build scalable, dark-mode ready, interactive sites with our premium Next.js SaaS template.",
        ctaText: "Start Building",
        ctaLink: "/contact"
      }
    });
  }

  // Seed services if empty
  const count = await Service.countDocuments();
  if (count === 0) {
    const defaultServices = [
      { title: "Web Development", description: "Modern, fast, and scalable web apps.", iconName: "Layers", features: ["Next.js", "React", "Server Components", "TailwindCSS"] },
      { title: "UI/UX Design", description: "Premium design with perfect user experience.", iconName: "Smartphone", features: ["Framer Motion", "ShadCN", "Dark Mode"] },
      { title: "SEO Optimization", description: "Built in features for maximum visibility.", iconName: "BarChart", features: ["Meta tags", "OpenGraph", "Sitemap"] }
    ];
    await Service.insertMany(defaultServices);
  }

  return {
    hero: JSON.parse(JSON.stringify(page.hero)),
  };
}

export default async function HomePage() {
  const { hero } = await getHomePageData();

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1">
        <Hero {...hero} />
        {/* StatsSection reads its own fresh data from DB */}
        <StatsSection />
        {/* ServicesSection reads its own fresh data from DB */}
        <ServicesSection />
        {/* TestimonialsSection reads its own fresh data from DB */}
        <TestimonialsSection />
        {/* BrandsSection — trusted by ticker */}
        <BrandsSection />
        {/* FaqSection — accordion Q&A */}
        <FaqSection />
        {/* TeamSection — team members grid */}
        <TeamSection />
        {/* CtaBannerSection — bottom call to action */}
        <CtaBannerSection />
      </main>
      <Footer />
    </div>
  );
}
