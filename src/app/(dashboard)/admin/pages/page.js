"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

export default function AdminPagesManager() {
    const [homeHero, setHomeHero] = useState({
        variant: "v1",
        heading: "",
        subheading: "",
        ctaText: "",
        ctaLink: "",
    });
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [saved, setSaved] = useState(false);

    useEffect(() => {
        fetch("/api/pages")
            .then(r => r.json())
            .then(json => {
                if (json.success) {
                    const home = json.data.find(p => p.slug === "home");
                    if (home?.hero) setHomeHero(home.hero);
                }
                setLoading(false);
            });
    }, []);

    const handleSave = async (e) => {
        e.preventDefault();
        setSaving(true);
        const res = await fetch("/api/pages", {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ slug: "home", hero: homeHero }),
        });
        setSaving(false);
        if (res.ok) {
            setSaved(true);
            setTimeout(() => setSaved(false), 3000);
        }
    };

    if (loading) return <div className="p-8 text-muted-foreground">Loading...</div>;

    return (
        <div className="max-w-4xl space-y-8">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Manage Pages</h1>
                <p className="text-muted-foreground mt-2">Edit the Home page hero section and its layout variant.</p>
            </div>

            {/* ── Hero Section Settings ── */}
            <Card>
                <CardHeader>
                    <CardTitle>Hero Section — Home Page</CardTitle>
                    <CardDescription>Control the layout style, headline, subheading and call-to-action button shown at the top of the homepage.</CardDescription>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleSave} className="space-y-6">
                        {/* Variant Selector — Visual Cards */}
                        <div className="space-y-3">
                            <Label className="text-sm font-semibold">Layout Variant</Label>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {[
                                    { value: "v1", label: "Variant 1", desc: "Centered hero with badge, gradient headline, and browser mockup preview card" },
                                    { value: "v2", label: "Variant 2", desc: "50/50 split with left text content and right animated 3D dashboard mockup" },
                                ].map(opt => (
                                    <button
                                        key={opt.value}
                                        type="button"
                                        onClick={() => setHomeHero({ ...homeHero, variant: opt.value })}
                                        className={`text-left p-4 rounded-xl border-2 transition-all duration-200 ${homeHero.variant === opt.value
                                                ? "border-primary bg-primary/5"
                                                : "border-border hover:border-primary/40 bg-background"
                                            }`}
                                    >
                                        <div className="flex items-center gap-2 mb-1.5">
                                            <div className={`w-3 h-3 rounded-full border-2 transition-colors ${homeHero.variant === opt.value ? "border-primary bg-primary" : "border-muted-foreground"
                                                }`} />
                                            <span className="font-semibold text-sm">{opt.label}</span>
                                        </div>
                                        <p className="text-xs text-muted-foreground leading-relaxed">{opt.desc}</p>
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Headline */}
                        <div className="space-y-2">
                            <Label>Main Headline</Label>
                            <Input
                                placeholder="Build Something Extraordinary"
                                value={homeHero.heading || ""}
                                onChange={e => setHomeHero({ ...homeHero, heading: e.target.value })}
                            />
                            <p className="text-xs text-muted-foreground">The large bold heading displayed in the hero. Keep it short and punchy.</p>
                        </div>

                        {/* Subheading */}
                        <div className="space-y-2">
                            <Label>Subheading</Label>
                            <Textarea
                                placeholder="A modern, scalable platform to accelerate your growth..."
                                value={homeHero.subheading || ""}
                                onChange={e => setHomeHero({ ...homeHero, subheading: e.target.value })}
                                rows={2}
                            />
                        </div>

                        {/* CTA */}
                        <div className="grid sm:grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label>CTA Button Text</Label>
                                <Input
                                    placeholder="Get Started Free"
                                    value={homeHero.ctaText || ""}
                                    onChange={e => setHomeHero({ ...homeHero, ctaText: e.target.value })}
                                />
                            </div>
                            <div className="space-y-2">
                                <Label>CTA Button Link</Label>
                                <Input
                                    placeholder="/contact"
                                    value={homeHero.ctaLink || ""}
                                    onChange={e => setHomeHero({ ...homeHero, ctaLink: e.target.value })}
                                />
                            </div>
                        </div>

                        <Button type="submit" disabled={saving} className="min-w-[160px]">
                            {saving ? "Saving..." : saved ? "✓ Saved!" : "Save Hero Settings"}
                        </Button>
                    </form>
                </CardContent>
            </Card>
        </div>
    );
}
