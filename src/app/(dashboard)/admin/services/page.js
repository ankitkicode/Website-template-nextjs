"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

const ICON_OPTIONS = ["Layers", "Zap", "Shield", "BarChart", "Smartphone", "CheckCircle"];

export default function AdminServicesManager() {
    const [services, setServices] = useState([]);
    const [sectionConfig, setSectionConfig] = useState({ featuresVariant: "v1", featuresTitle: "", featuresSubtitle: "" });
    const [loading, setLoading] = useState(true);
    const [savingSection, setSavingSection] = useState(false);
    const [sectionSaved, setSectionSaved] = useState(false);
    const [editingId, setEditingId] = useState(null);
    const [editForm, setEditForm] = useState({});
    const [newService, setNewService] = useState({ title: "", description: "", iconName: "CheckCircle", imageUrl: "", features: "" });
    const [creating, setCreating] = useState(false);

    useEffect(() => {
        fetchAll();
    }, []);

    const fetchAll = async () => {
        setLoading(true);
        const [svcRes, cfgRes] = await Promise.all([
            fetch("/api/services").then(r => r.json()),
            fetch("/api/services/section-config").then(r => r.json()),
        ]);
        if (svcRes.success) setServices(svcRes.data);
        if (cfgRes.success && cfgRes.data) {
            setSectionConfig({
                featuresVariant: cfgRes.data.variant || "v1",
                featuresTitle: cfgRes.data.title || "",
                featuresSubtitle: cfgRes.data.subtitle || "",
            });
        }
        setLoading(false);
    };

    // ── Section Settings Save ──
    const handleSaveSection = async () => {
        setSavingSection(true);
        const res = await fetch("/api/services/section-config", {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                variant: sectionConfig.featuresVariant,
                title: sectionConfig.featuresTitle,
                subtitle: sectionConfig.featuresSubtitle,
            }),
        });
        setSavingSection(false);
        if (res.ok) {
            setSectionSaved(true);
            setTimeout(() => setSectionSaved(false), 3000);
        } else {
            const err = await res.json();
            alert("Save failed: " + (err.error || "unknown error"));
        }
    };

    // ── Create ──
    const handleCreate = async (e) => {
        e.preventDefault();
        setCreating(true);
        const payload = {
            ...newService,
            features: newService.features.split(",").map(f => f.trim()).filter(Boolean),
        };
        const res = await fetch("/api/services", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
        });
        if (res.ok) {
            setNewService({ title: "", description: "", iconName: "CheckCircle", imageUrl: "", features: "" });
            fetchAll();
        }
        setCreating(false);
    };

    // ── Inline Edit ──
    const startEdit = (service) => {
        setEditingId(service._id);
        setEditForm({
            title: service.title,
            description: service.description,
            iconName: service.iconName,
            imageUrl: service.imageUrl || "",
            features: service.features.join(", "),
        });
    };

    const handleUpdate = async (id) => {
        const payload = {
            ...editForm,
            features: editForm.features.split(",").map(f => f.trim()).filter(Boolean),
        };
        await fetch(`/api/services/${id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
        });
        setEditingId(null);
        fetchAll();
    };

    // ── Delete ──
    const handleDelete = async (id) => {
        if (!confirm("Delete this service?")) return;
        await fetch(`/api/services/${id}`, { method: "DELETE" });
        fetchAll();
    };

    if (loading) return <div className="p-8 text-muted-foreground">Loading...</div>;

    return (
        <div className="max-w-4xl space-y-8">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Manage Services</h1>
                <p className="text-muted-foreground mt-2">Control the Services section layout, variant, and individual service cards.</p>
            </div>

            {/* ── Section Display Settings ── */}
            <Card>
                <CardHeader>
                    <CardTitle>Section Display Settings</CardTitle>
                    <CardDescription>Choose how the Services section appears on the homepage.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    {/* Visual Variant Picker */}
                    <div className="space-y-3">
                        <Label className="text-sm font-semibold">Layout Variant</Label>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {[
                                { value: "v1", label: "Variant 1 — Card Grid", desc: "A clean 3-column card grid. Each service gets an icon, title, description and feature list." },
                                { value: "v2", label: "Variant 2 — Split Rows", desc: "Alternating left/right rows. Best for 2–3 services with detailed descriptions." },
                            ].map(opt => (
                                <button
                                    key={opt.value}
                                    type="button"
                                    onClick={() => setSectionConfig({ ...sectionConfig, featuresVariant: opt.value })}
                                    className={`text-left p-4 rounded-xl border-2 transition-all duration-200 ${sectionConfig.featuresVariant === opt.value
                                        ? "border-primary bg-primary/5"
                                        : "border-border hover:border-primary/40 bg-background"
                                        }`}
                                >
                                    <div className="flex items-center gap-2 mb-1.5">
                                        <div className={`w-3 h-3 rounded-full border-2 transition-colors ${sectionConfig.featuresVariant === opt.value
                                            ? "border-primary bg-primary"
                                            : "border-muted-foreground"
                                            }`} />
                                        <span className="font-semibold text-sm">{opt.label}</span>
                                    </div>
                                    <p className="text-xs text-muted-foreground leading-relaxed">{opt.desc}</p>
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Section Title & Subtitle */}
                    <div className="grid sm:grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label>Section Title</Label>
                            <Input
                                placeholder="Our Services"
                                value={sectionConfig.featuresTitle}
                                onChange={(e) => setSectionConfig({ ...sectionConfig, featuresTitle: e.target.value })}
                            />
                        </div>
                        <div className="space-y-2">
                            <Label>Section Subtitle</Label>
                            <Input
                                placeholder="Comprehensive solutions..."
                                value={sectionConfig.featuresSubtitle}
                                onChange={(e) => setSectionConfig({ ...sectionConfig, featuresSubtitle: e.target.value })}
                            />
                        </div>
                    </div>

                    <Button onClick={handleSaveSection} disabled={savingSection} className="min-w-[180px]">
                        {savingSection ? "Saving..." : sectionSaved ? "✓ Saved!" : "Save Section Settings"}
                    </Button>
                </CardContent>
            </Card>

            {/* ── Add New Service ── */}
            <Card className="border-primary/30">
                <CardHeader>
                    <CardTitle>Add New Service</CardTitle>
                    <CardDescription>Create a new service card to display in the section.</CardDescription>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleCreate} className="space-y-4">
                        <div className="grid sm:grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label>Title</Label>
                                <Input placeholder="Web Development" value={newService.title} onChange={e => setNewService({ ...newService, title: e.target.value })} required />
                            </div>
                            <div className="space-y-2">
                                <Label>Icon</Label>
                                <select
                                    className="w-full h-10 px-3 rounded-md border border-input bg-background text-sm"
                                    value={newService.iconName}
                                    onChange={e => setNewService({ ...newService, iconName: e.target.value })}
                                >
                                    {ICON_OPTIONS.map(i => <option key={i} value={i}>{i}</option>)}
                                </select>
                            </div>
                        </div>
                        <div className="space-y-2">
                            <Label>Description</Label>
                            <Textarea placeholder="Short description of the service..." value={newService.description} onChange={e => setNewService({ ...newService, description: e.target.value })} required rows={2} />
                        </div>
                        <div className="space-y-2">
                            <Label>Image URL <span className="text-muted-foreground text-xs">(optional — paste a direct image link)</span></Label>
                            <Input
                                placeholder="https://example.com/image.png"
                                value={newService.imageUrl}
                                onChange={e => setNewService({ ...newService, imageUrl: e.target.value })}
                            />
                            {newService.imageUrl && (
                                <div className="mt-2 rounded-lg overflow-hidden border border-border h-28">
                                    <img src={newService.imageUrl} alt="preview" className="w-full h-full object-cover" onError={e => e.target.style.display = 'none'} />
                                </div>
                            )}
                        </div>
                        <div className="space-y-2">
                            <Label>Features <span className="text-muted-foreground text-xs">(comma separated)</span></Label>
                            <Input placeholder="Next.js, React, TailwindCSS" value={newService.features} onChange={e => setNewService({ ...newService, features: e.target.value })} />
                        </div>
                        <Button type="submit" disabled={creating}>{creating ? "Creating..." : "Create Service"}</Button>
                    </form>
                </CardContent>
            </Card>

            {/* ── Existing Services ── */}
            <div className="space-y-4">
                <h3 className="font-semibold text-lg">Active Services <span className="text-muted-foreground text-sm font-normal">({services.length})</span></h3>
                {services.length === 0 ? (
                    <p className="text-muted-foreground text-sm">No services yet. Add one above.</p>
                ) : (
                    <div className="grid gap-4">
                        {services.map(service => (
                            <Card key={service._id} className={editingId === service._id ? "border-primary" : ""}>
                                <CardHeader className="pb-3">
                                    <div className="flex items-start justify-between gap-4">
                                        <div className="flex-1 min-w-0">
                                            {editingId === service._id ? (
                                                <div className="space-y-3">
                                                    <div className="grid sm:grid-cols-2 gap-3">
                                                        <div className="space-y-1">
                                                            <Label className="text-xs">Title</Label>
                                                            <Input value={editForm.title} onChange={e => setEditForm({ ...editForm, title: e.target.value })} />
                                                        </div>
                                                        <div className="space-y-1">
                                                            <Label className="text-xs">Icon</Label>
                                                            <select
                                                                className="w-full h-10 px-3 rounded-md border border-input bg-background text-sm"
                                                                value={editForm.iconName}
                                                                onChange={e => setEditForm({ ...editForm, iconName: e.target.value })}
                                                            >
                                                                {ICON_OPTIONS.map(i => <option key={i} value={i}>{i}</option>)}
                                                            </select>
                                                        </div>
                                                    </div>
                                                    <div className="space-y-1">
                                                        <Label className="text-xs">Description</Label>
                                                        <Textarea value={editForm.description} onChange={e => setEditForm({ ...editForm, description: e.target.value })} rows={2} />
                                                    </div>
                                                    <div className="space-y-1">
                                                        <Label className="text-xs">Image URL <span className="text-muted-foreground">(optional)</span></Label>
                                                        <Input
                                                            placeholder="https://example.com/image.png"
                                                            value={editForm.imageUrl}
                                                            onChange={e => setEditForm({ ...editForm, imageUrl: e.target.value })}
                                                        />
                                                        {editForm.imageUrl && (
                                                            <div className="mt-1.5 rounded-md overflow-hidden border border-border h-24">
                                                                <img src={editForm.imageUrl} alt="preview" className="w-full h-full object-cover" onError={e => (e.target.style.display = "none")} />
                                                            </div>
                                                        )}
                                                    </div>
                                                    <div className="space-y-1">
                                                        <Label className="text-xs">Features (comma separated)</Label>
                                                        <Input value={editForm.features} onChange={e => setEditForm({ ...editForm, features: e.target.value })} />
                                                    </div>
                                                    <div className="flex gap-2">
                                                        <Button size="sm" onClick={() => handleUpdate(service._id)}>Save Changes</Button>
                                                        <Button size="sm" variant="ghost" onClick={() => setEditingId(null)}>Cancel</Button>
                                                    </div>
                                                </div>
                                            ) : (
                                                <>
                                                    {service.imageUrl && (
                                                        <div className="rounded-lg overflow-hidden border border-border h-28 mb-3">
                                                            <img src={service.imageUrl} alt={service.title} className="w-full h-full object-cover" />
                                                        </div>
                                                    )}
                                                    <CardTitle className="text-base">{service.title}</CardTitle>
                                                    <CardDescription className="mt-1 line-clamp-2">{service.description}</CardDescription>
                                                    {service.features?.length > 0 && (
                                                        <div className="flex flex-wrap gap-1.5 mt-2">
                                                            {service.features.map((f, i) => (
                                                                <span key={i} className="text-xs bg-muted px-2 py-0.5 rounded-full text-muted-foreground">{f}</span>
                                                            ))}
                                                        </div>
                                                    )}
                                                </>
                                            )}
                                        </div>
                                        {editingId !== service._id && (
                                            <div className="flex gap-2 flex-shrink-0">
                                                <Button size="sm" variant="outline" onClick={() => startEdit(service)}>Edit</Button>
                                                <Button size="sm" variant="destructive" onClick={() => handleDelete(service._id)}>Delete</Button>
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
