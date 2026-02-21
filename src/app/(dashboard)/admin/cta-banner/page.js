"use client";
import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

export default function AdminCtaManager() {
    const [cfg, setCfg] = useState({ variant: "v1", title: "", subtitle: "", badge: "", primaryCta: "", primaryCtaLink: "", secondaryCta: "", secondaryCtaLink: "", showSection: true });
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [saved, setSaved] = useState(false);

    useEffect(() => {
        fetch("/api/cta-banner").then(r => r.json()).then(res => {
            if (res.success && res.data) setCfg({ ...cfg, ...res.data, showSection: res.data.showSection !== false });
            setLoading(false);
        });
    }, []);

    const handleSave = async () => {
        setSaving(true);
        await fetch("/api/cta-banner", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(cfg) });
        setSaving(false); setSaved(true); setTimeout(() => setSaved(false), 3000);
    };

    if (loading) return <div className="p-8 text-muted-foreground">Loading...</div>;

    return (
        <div className="max-w-4xl space-y-8">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Manage CTA Banner</h1>
                <p className="text-muted-foreground mt-2">Control the "Get Started" call-to-action strip on the homepage.</p>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Banner Content & Settings</CardTitle>
                    <CardDescription>Edit text, buttons, and layout variants.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    {/* Visibility */}
                    <div className="flex items-center justify-between p-4 rounded-xl border border-border/50 bg-muted/20">
                        <div><div className="text-sm font-semibold">Show CTA Section</div><div className="text-xs text-muted-foreground mt-0.5">Toggle visibility on homepage</div></div>
                        <button type="button" onClick={() => setCfg({ ...cfg, showSection: !cfg.showSection })} className={`relative w-11 h-6 rounded-full transition-colors ${cfg.showSection ? "bg-primary" : "bg-border"}`}>
                            <span className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-background shadow transition-transform ${cfg.showSection ? "translate-x-5" : ""}`} />
                        </button>
                    </div>

                    {/* Variants */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {[{ value: "v1", label: "V1 — Floating Glow Card", desc: "Centered content inside a bordered glassmorphism card with primary glow." }, { value: "v2", label: "V2 — Split Layout", desc: "Text on left, buttons on right. Full width subtle background." }].map(opt => (
                            <button key={opt.value} type="button" onClick={() => setCfg({ ...cfg, variant: opt.value })} className={`text-left p-4 rounded-xl border-2 transition-all ${cfg.variant === opt.value ? "border-primary bg-primary/5" : "border-border hover:border-primary/40"}`}>
                                <div className="flex items-center gap-2 mb-1"><div className={`w-3 h-3 rounded-full border-2 ${cfg.variant === opt.value ? "border-primary bg-primary" : "border-muted-foreground"}`} /><span className="font-semibold text-sm">{opt.label}</span></div>
                                <p className="text-xs text-muted-foreground">{opt.desc}</p>
                            </button>
                        ))}
                    </div>

                    <div className="space-y-4 pt-4 border-t border-border/50">
                        <div className="space-y-2"><Label>Badge <span className="text-xs text-muted-foreground">(optional)</span></Label><Input placeholder="Ready to start?" value={cfg.badge} onChange={e => setCfg({ ...cfg, badge: e.target.value })} /></div>
                        <div className="space-y-2"><Label>Main Title (Required)</Label><Textarea placeholder="Elevate your digital presence today." value={cfg.title} onChange={e => setCfg({ ...cfg, title: e.target.value })} rows={2} /></div>
                        <div className="space-y-2"><Label>Subtitle <span className="text-xs text-muted-foreground">(optional)</span></Label><Textarea placeholder="Join thousands of companies..." value={cfg.subtitle} onChange={e => setCfg({ ...cfg, subtitle: e.target.value })} rows={2} /></div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-6 pt-4 border-t border-border/50">
                        <div className="space-y-4">
                            <h4 className="font-semibold text-sm text-primary">Primary Button</h4>
                            <div className="space-y-2"><Label className="text-xs">Label</Label><Input placeholder="Get Started" value={cfg.primaryCta} onChange={e => setCfg({ ...cfg, primaryCta: e.target.value })} /></div>
                            <div className="space-y-2"><Label className="text-xs">Link/URL</Label><Input placeholder="/contact" value={cfg.primaryCtaLink} onChange={e => setCfg({ ...cfg, primaryCtaLink: e.target.value })} /></div>
                        </div>
                        <div className="space-y-4">
                            <h4 className="font-semibold text-sm text-muted-foreground">Secondary Button</h4>
                            <div className="space-y-2"><Label className="text-xs">Label (Clear to hide)</Label><Input placeholder="Book a Demo" value={cfg.secondaryCta} onChange={e => setCfg({ ...cfg, secondaryCta: e.target.value })} /></div>
                            <div className="space-y-2"><Label className="text-xs">Link/URL</Label><Input placeholder="/demo" value={cfg.secondaryCtaLink} onChange={e => setCfg({ ...cfg, secondaryCtaLink: e.target.value })} /></div>
                        </div>
                    </div>

                    <div className="pt-4"><Button size="lg" onClick={handleSave} disabled={saving}>{saving ? "Saving..." : saved ? "✓ Saved!" : "Save Banner Configuration"}</Button></div>
                </CardContent>
            </Card>
        </div>
    );
}
