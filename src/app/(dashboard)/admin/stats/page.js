"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

const ICON_OPTIONS = ["Star", "Users", "TrendingUp", "Globe", "Zap", "Shield", "BarChart", "Layers"];

export default function AdminStatsManager() {
    const [stats, setStats] = useState([]);
    const [sectionConfig, setSectionConfig] = useState({ variant: "v1", title: "", subtitle: "", badge: "", showSection: true });
    const [loading, setLoading] = useState(true);
    const [savingSection, setSavingSection] = useState(false);
    const [sectionSaved, setSectionSaved] = useState(false);
    const [editingId, setEditingId] = useState(null);
    const [editForm, setEditForm] = useState({});
    const [newStat, setNewStat] = useState({ value: "", label: "", description: "", iconName: "Star" });
    const [creating, setCreating] = useState(false);

    useEffect(() => { fetchAll(); }, []);

    const fetchAll = async () => {
        setLoading(true);
        const [statsRes, cfgRes] = await Promise.all([
            fetch("/api/stats").then(r => r.json()),
            fetch("/api/stats/section-config").then(r => r.json()),
        ]);
        if (statsRes.success) setStats(statsRes.data);
        if (cfgRes.success && cfgRes.data) {
            setSectionConfig({
                variant: cfgRes.data.variant || "v1",
                title: cfgRes.data.title || "",
                subtitle: cfgRes.data.subtitle || "",
                badge: cfgRes.data.badge || "",
                showSection: cfgRes.data.showSection !== false,
            });
        }
        setLoading(false);
    };

    const handleSaveSection = async () => {
        setSavingSection(true);
        const res = await fetch("/api/stats/section-config", {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(sectionConfig),
        });
        setSavingSection(false);
        if (res.ok) { setSectionSaved(true); setTimeout(() => setSectionSaved(false), 3000); }
        else { const e = await res.json(); alert("Save failed: " + (e.error || "unknown")); }
    };

    const handleCreate = async (e) => {
        e.preventDefault();
        setCreating(true);
        const res = await fetch("/api/stats", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ ...newStat, order: stats.length }),
        });
        if (res.ok) { setNewStat({ value: "", label: "", description: "", iconName: "Star" }); fetchAll(); }
        setCreating(false);
    };

    const startEdit = (stat) => {
        setEditingId(stat._id);
        setEditForm({ value: stat.value, label: stat.label, description: stat.description || "", iconName: stat.iconName || "Star" });
    };

    const handleUpdate = async (id) => {
        await fetch(`/api/stats/${id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(editForm),
        });
        setEditingId(null);
        fetchAll();
    };

    const handleDelete = async (id) => {
        if (!confirm("Delete this stat?")) return;
        await fetch(`/api/stats/${id}`, { method: "DELETE" });
        fetchAll();
    };

    if (loading) return <div className="p-8 text-muted-foreground">Loading...</div>;

    return (
        <div className="max-w-4xl space-y-8">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Manage Stats</h1>
                <p className="text-muted-foreground mt-2">Control the Stats / Numbers section on the homepage.</p>
            </div>

            {/* ── Section Display Settings ── */}
            <Card>
                <CardHeader>
                    <CardTitle>Section Display Settings</CardTitle>
                    <CardDescription>Choose how the Stats section appears on the homepage.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">

                    {/* Show/Hide toggle */}
                    <div className="flex items-center justify-between p-4 rounded-xl border border-border/50 bg-muted/20">
                        <div>
                            <div className="text-sm font-semibold">Show Stats Section</div>
                            <div className="text-xs text-muted-foreground mt-0.5">Toggle visibility on the homepage</div>
                        </div>
                        <button
                            type="button"
                            onClick={() => setSectionConfig({ ...sectionConfig, showSection: !sectionConfig.showSection })}
                            className={`relative w-11 h-6 rounded-full transition-colors duration-200 ${sectionConfig.showSection ? "bg-primary" : "bg-border"}`}
                        >
                            <span className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-background shadow transition-transform duration-200 ${sectionConfig.showSection ? "translate-x-5" : ""}`} />
                        </button>
                    </div>

                    {/* Variant Picker */}
                    <div className="space-y-3">
                        <Label className="text-sm font-semibold">Layout Variant</Label>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {[
                                { value: "v1", label: "Variant 1 — Centered Grid", desc: "Clean minimal numbers centered on screen. Icons + counter animation + description." },
                                { value: "v2", label: "Variant 2 — Card Grid", desc: "Glassmorphism cards with progress bar animation. Best for 3–6 metrics." },
                            ].map(opt => (
                                <button
                                    key={opt.value}
                                    type="button"
                                    onClick={() => setSectionConfig({ ...sectionConfig, variant: opt.value })}
                                    className={`text-left p-4 rounded-xl border-2 transition-all duration-200 ${sectionConfig.variant === opt.value
                                            ? "border-primary bg-primary/5"
                                            : "border-border hover:border-primary/40 bg-background"
                                        }`}
                                >
                                    <div className="flex items-center gap-2 mb-1.5">
                                        <div className={`w-3 h-3 rounded-full border-2 transition-colors ${sectionConfig.variant === opt.value ? "border-primary bg-primary" : "border-muted-foreground"}`} />
                                        <span className="font-semibold text-sm">{opt.label}</span>
                                    </div>
                                    <p className="text-xs text-muted-foreground leading-relaxed">{opt.desc}</p>
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Fields */}
                    <div className="grid sm:grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label>Section Badge <span className="text-muted-foreground text-xs">(optional pill above title)</span></Label>
                            <Input placeholder="By the numbers" value={sectionConfig.badge} onChange={e => setSectionConfig({ ...sectionConfig, badge: e.target.value })} />
                        </div>
                        <div className="space-y-2">
                            <Label>Section Title <span className="text-muted-foreground text-xs">(optional)</span></Label>
                            <Input placeholder="Our Track Record" value={sectionConfig.title} onChange={e => setSectionConfig({ ...sectionConfig, title: e.target.value })} />
                        </div>
                    </div>
                    <div className="space-y-2">
                        <Label>Section Subtitle <span className="text-muted-foreground text-xs">(optional)</span></Label>
                        <Input placeholder="Numbers that speak for themselves." value={sectionConfig.subtitle} onChange={e => setSectionConfig({ ...sectionConfig, subtitle: e.target.value })} />
                    </div>

                    <Button onClick={handleSaveSection} disabled={savingSection} className="min-w-[180px]">
                        {savingSection ? "Saving..." : sectionSaved ? "✓ Saved!" : "Save Section Settings"}
                    </Button>
                </CardContent>
            </Card>

            {/* ── Add New Stat ── */}
            <Card className="border-primary/30">
                <CardHeader>
                    <CardTitle>Add New Stat</CardTitle>
                    <CardDescription>Add a metric to display (e.g. "500+" / "Happy Clients").</CardDescription>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleCreate} className="space-y-4">
                        <div className="grid sm:grid-cols-3 gap-4">
                            <div className="space-y-2">
                                <Label>Value <span className="text-muted-foreground text-xs">(e.g. "500+" or "99%")</span></Label>
                                <Input placeholder="500+" value={newStat.value} onChange={e => setNewStat({ ...newStat, value: e.target.value })} required />
                            </div>
                            <div className="space-y-2">
                                <Label>Label</Label>
                                <Input placeholder="Happy Clients" value={newStat.label} onChange={e => setNewStat({ ...newStat, label: e.target.value })} required />
                            </div>
                            <div className="space-y-2">
                                <Label>Icon</Label>
                                <select className="w-full h-10 px-3 rounded-md border border-input bg-background text-sm" value={newStat.iconName} onChange={e => setNewStat({ ...newStat, iconName: e.target.value })}>
                                    {ICON_OPTIONS.map(i => <option key={i} value={i}>{i}</option>)}
                                </select>
                            </div>
                        </div>
                        <div className="space-y-2">
                            <Label>Description <span className="text-muted-foreground text-xs">(optional subtitle under the number)</span></Label>
                            <Input placeholder="From 50+ countries worldwide" value={newStat.description} onChange={e => setNewStat({ ...newStat, description: e.target.value })} />
                        </div>
                        <Button type="submit" disabled={creating}>{creating ? "Adding..." : "Add Stat"}</Button>
                    </form>
                </CardContent>
            </Card>

            {/* ── Existing Stats ── */}
            <div className="space-y-4">
                <h3 className="font-semibold text-lg">Active Stats <span className="text-muted-foreground text-sm font-normal">({stats.length})</span></h3>
                {stats.length === 0 ? (
                    <p className="text-muted-foreground text-sm">No stats yet. Add one above.</p>
                ) : (
                    <div className="grid gap-3">
                        {stats.map(stat => (
                            <Card key={stat._id} className={editingId === stat._id ? "border-primary" : ""}>
                                <CardHeader className="pb-3">
                                    <div className="flex items-start justify-between gap-4">
                                        <div className="flex-1 min-w-0">
                                            {editingId === stat._id ? (
                                                <div className="space-y-3">
                                                    <div className="grid sm:grid-cols-3 gap-3">
                                                        <div className="space-y-1">
                                                            <Label className="text-xs">Value</Label>
                                                            <Input value={editForm.value} onChange={e => setEditForm({ ...editForm, value: e.target.value })} />
                                                        </div>
                                                        <div className="space-y-1">
                                                            <Label className="text-xs">Label</Label>
                                                            <Input value={editForm.label} onChange={e => setEditForm({ ...editForm, label: e.target.value })} />
                                                        </div>
                                                        <div className="space-y-1">
                                                            <Label className="text-xs">Icon</Label>
                                                            <select className="w-full h-10 px-3 rounded-md border border-input bg-background text-sm" value={editForm.iconName} onChange={e => setEditForm({ ...editForm, iconName: e.target.value })}>
                                                                {ICON_OPTIONS.map(i => <option key={i} value={i}>{i}</option>)}
                                                            </select>
                                                        </div>
                                                    </div>
                                                    <div className="space-y-1">
                                                        <Label className="text-xs">Description (optional)</Label>
                                                        <Input value={editForm.description} onChange={e => setEditForm({ ...editForm, description: e.target.value })} />
                                                    </div>
                                                    <div className="flex gap-2">
                                                        <Button size="sm" onClick={() => handleUpdate(stat._id)}>Save Changes</Button>
                                                        <Button size="sm" variant="ghost" onClick={() => setEditingId(null)}>Cancel</Button>
                                                    </div>
                                                </div>
                                            ) : (
                                                <div className="flex items-center gap-4">
                                                    <div className="text-2xl font-black text-foreground tabular-nums">{stat.value}</div>
                                                    <div>
                                                        <div className="font-semibold text-sm">{stat.label}</div>
                                                        {stat.description && <div className="text-xs text-muted-foreground">{stat.description}</div>}
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                        {editingId !== stat._id && (
                                            <div className="flex gap-2 flex-shrink-0">
                                                <Button size="sm" variant="outline" onClick={() => startEdit(stat)}>Edit</Button>
                                                <Button size="sm" variant="destructive" onClick={() => handleDelete(stat._id)}>Delete</Button>
                                            </div>
                                        )}
                                    </div>
                                </CardHeader>
                            </Card>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
