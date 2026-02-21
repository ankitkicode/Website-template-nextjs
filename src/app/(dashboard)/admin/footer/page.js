"use client";
import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Trash2, Plus } from "lucide-react";

export default function AdminFooterManager() {
    const [cfg, setCfg] = useState({
        variant: "v1", description: "", copyrightText: "",
        column1Title: "", column1Links: [],
        column2Title: "", column2Links: [],
        twitterUrl: "", githubUrl: "", linkedinUrl: "", instagramUrl: "", youtubeUrl: ""
    });
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [saved, setSaved] = useState(false);

    useEffect(() => {
        fetch("/api/footer").then(r => r.json()).then(res => {
            if (res.success && res.data) setCfg(res.data);
            setLoading(false);
        });
    }, []);

    const handleSave = async () => {
        setSaving(true);
        await fetch("/api/footer", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(cfg) });
        setSaving(false); setSaved(true); setTimeout(() => setSaved(false), 3000);
    };

    const addLink = (col) => {
        setCfg({ ...cfg, [col]: [...cfg[col], { label: "", url: "" }] });
    };

    const updateLink = (col, idx, field, value) => {
        const newLinks = [...cfg[col]];
        newLinks[idx][field] = value;
        setCfg({ ...cfg, [col]: newLinks });
    };

    const removeLink = (col, idx) => {
        const newLinks = [...cfg[col]];
        newLinks.splice(idx, 1);
        setCfg({ ...cfg, [col]: newLinks });
    };

    if (loading) return <div className="p-8 text-muted-foreground">Loading...</div>;

    return (
        <div className="max-w-4xl space-y-8">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Manage Footer</h1>
                <p className="text-muted-foreground mt-2">Control the bottom section of your website across all pages.</p>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Layout & General Info</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {[{ value: "v1", label: "V1 — Classic 4-Column", desc: "Standard footer with extensive links lists." }, { value: "v2", label: "V2 — Minimal Centered", desc: "Clean, center-aligned slim footer." }].map(opt => (
                            <button key={opt.value} type="button" onClick={() => setCfg({ ...cfg, variant: opt.value })} className={`text-left p-4 rounded-xl border-2 transition-all ${cfg.variant === opt.value ? "border-primary bg-primary/5" : "border-border hover:border-primary/40"}`}>
                                <div className="flex items-center gap-2 mb-1"><div className={`w-3 h-3 rounded-full border-2 ${cfg.variant === opt.value ? "border-primary bg-primary" : "border-muted-foreground"}`} /><span className="font-semibold text-sm">{opt.label}</span></div>
                                <p className="text-xs text-muted-foreground">{opt.desc}</p>
                            </button>
                        ))}
                    </div>

                    <div className="space-y-4 pt-4 border-t border-border/50">
                        <div className="space-y-2"><Label>Main Description (Below Logo)</Label><Textarea value={cfg.description} onChange={e => setCfg({ ...cfg, description: e.target.value })} rows={2} /></div>
                        <div className="space-y-2"><Label>Copyright Text</Label><Input value={cfg.copyrightText} onChange={e => setCfg({ ...cfg, copyrightText: e.target.value })} /></div>
                    </div>
                </CardContent>
            </Card>

            <div className="grid md:grid-cols-2 gap-6">
                {/* Column 1 Links */}
                <Card>
                    <CardHeader className="pb-4">
                        <CardTitle className="text-lg">Link Column 1</CardTitle>
                        <Input value={cfg.column1Title} onChange={e => setCfg({ ...cfg, column1Title: e.target.value })} placeholder="e.g. Products" className="mt-2 font-bold" />
                    </CardHeader>
                    <CardContent className="space-y-3">
                        {cfg.column1Links?.map((link, i) => (
                            <div key={i} className="flex items-center gap-2 group">
                                <div className="flex-1 space-y-2">
                                    <Input placeholder="Label" value={link.label} onChange={e => updateLink("column1Links", i, "label", e.target.value)} className="h-8 text-sm" />
                                    <Input placeholder="/url" value={link.url} onChange={e => updateLink("column1Links", i, "url", e.target.value)} className="h-8 text-sm" />
                                </div>
                                <Button variant="ghost" size="icon" onClick={() => removeLink("column1Links", i)} className="text-destructive h-8 w-8 opacity-50 group-hover:opacity-100"><Trash2 className="w-4 h-4" /></Button>
                            </div>
                        ))}
                        <Button variant="outline" size="sm" className="w-full mt-2" onClick={() => addLink("column1Links")}><Plus className="w-4 h-4 mr-2" /> Add Link</Button>
                    </CardContent>
                </Card>

                {/* Column 2 Links */}
                <Card>
                    <CardHeader className="pb-4">
                        <CardTitle className="text-lg">Link Column 2</CardTitle>
                        <Input value={cfg.column2Title} onChange={e => setCfg({ ...cfg, column2Title: e.target.value })} placeholder="e.g. Company" className="mt-2 font-bold" />
                    </CardHeader>
                    <CardContent className="space-y-3">
                        {cfg.column2Links?.map((link, i) => (
                            <div key={i} className="flex items-center gap-2 group">
                                <div className="flex-1 space-y-2">
                                    <Input placeholder="Label" value={link.label} onChange={e => updateLink("column2Links", i, "label", e.target.value)} className="h-8 text-sm" />
                                    <Input placeholder="/url" value={link.url} onChange={e => updateLink("column2Links", i, "url", e.target.value)} className="h-8 text-sm" />
                                </div>
                                <Button variant="ghost" size="icon" onClick={() => removeLink("column2Links", i)} className="text-destructive h-8 w-8 opacity-50 group-hover:opacity-100"><Trash2 className="w-4 h-4" /></Button>
                            </div>
                        ))}
                        <Button variant="outline" size="sm" className="w-full mt-2" onClick={() => addLink("column2Links")}><Plus className="w-4 h-4 mr-2" /> Add Link</Button>
                    </CardContent>
                </Card>
            </div>

            <Card>
                <CardHeader><CardTitle>Social Media Links</CardTitle><CardDescription>Leave empty to hide the icon.</CardDescription></CardHeader>
                <CardContent>
                    <div className="grid sm:grid-cols-2 gap-4">
                        <div className="space-y-2"><Label>Twitter / X</Label><Input value={cfg.twitterUrl} onChange={e => setCfg({ ...cfg, twitterUrl: e.target.value })} placeholder="https://x.com/..." /></div>
                        <div className="space-y-2"><Label>LinkedIn</Label><Input value={cfg.linkedinUrl} onChange={e => setCfg({ ...cfg, linkedinUrl: e.target.value })} placeholder="https://linkedin.com/..." /></div>
                        <div className="space-y-2"><Label>GitHub</Label><Input value={cfg.githubUrl} onChange={e => setCfg({ ...cfg, githubUrl: e.target.value })} placeholder="https://github.com/..." /></div>
                        <div className="space-y-2"><Label>Instagram</Label><Input value={cfg.instagramUrl} onChange={e => setCfg({ ...cfg, instagramUrl: e.target.value })} placeholder="https://instagram.com/..." /></div>
                        <div className="space-y-2"><Label>YouTube</Label><Input value={cfg.youtubeUrl} onChange={e => setCfg({ ...cfg, youtubeUrl: e.target.value })} placeholder="https://youtube.com/..." /></div>
                    </div>
                </CardContent>
            </Card>

            <div className="pb-20">
                <Button size="lg" onClick={handleSave} disabled={saving}>{saving ? "Saving..." : saved ? "✓ Config Saved!" : "Save Footer Configuration"}</Button>
            </div>
        </div>
    );
}
