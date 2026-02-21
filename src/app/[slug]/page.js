import { notFound } from "next/navigation";
import dbConnect from "@/lib/db";
import Page from "@/models/Page";
import { Navbar } from "@/components/global/navbar";
import { Footer } from "@/components/global/footer";
import { Hero } from "@/components/sections/hero";

export const revalidate = 60;

export async function generateMetadata({ params }) {
    const resolvedParams = await params;
    await dbConnect();
    const decodedSlug = decodeURIComponent(resolvedParams.slug);
    const pageContent = await Page.findOne({ slug: decodedSlug, isPublished: true });

    if (!pageContent) return { title: "Not Found" };

    return {
        title: pageContent.title,
        description: pageContent.hero?.subheading || "Page Description",
    };
}

export default async function DynamicSlugPage({ params }) {
    const resolvedParams = await params;
    await dbConnect();
    const decodedSlug = decodeURIComponent(resolvedParams.slug);
    const pageContent = await Page.findOne({ slug: decodedSlug, isPublished: true }).lean();

    if (!pageContent) {
        notFound();
    }

    // Parse for serialization
    const data = JSON.parse(JSON.stringify(pageContent));

    return (
        <div className="flex flex-col min-h-screen">
            <Navbar />
            <main className="flex-1">
                {/* If the page has a hero section configured, render it */}
                {data.hero && data.hero.heading && (
                    <Hero {...data.hero} />
                )}

                {/* Render dynamic sections if they exist */}
                {data.sections && data.sections.length > 0 && (
                    <div className="container mx-auto px-4 py-16">
                        {data.sections.sort((a, b) => a.order - b.order).map((section, idx) => {
                            if (section.type === "text") {
                                return (
                                    <div key={idx} className="prose dark:prose-invert max-w-4xl mx-auto mb-12">
                                        <h2 className="text-3xl font-bold mb-6">{section.content.title}</h2>
                                        <div dangerouslySetInnerHTML={{ __html: section.content.body }} />
                                    </div>
                                );
                            }
                            // Add more section types like testimonials here
                            return null;
                        })}
                    </div>
                )}

                {/* If no sections are found but it's just a simple page */}
                {(!data.sections || data.sections.length === 0) && !data.hero?.heading && (
                    <div className="container mx-auto px-4 py-24 text-center">
                        <h1 className="text-4xl font-bold">{data.title}</h1>
                        <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
                            This page has been created but has no content sections yet. Please add content via the Admin Dashboard.
                        </p>
                    </div>
                )}
            </main>
            <Footer />
        </div>
    );
}
