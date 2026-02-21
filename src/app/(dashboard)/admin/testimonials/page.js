"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Star } from "lucide-react";

export default function AdminTestimonialsManager() {
    const [items, setItems] = useState([]);
    const [sectionConfig, setSectionConfig] = useState({ variant: "v1", title: "", subtitle: "", badge: "", showSection: true });
    const [loading, setLoading] = useState(true);
    const [savingSection, setSavingSection] = useState(false);
    const [sectionSaved, setSectionSaved] = useState(false);
    const [editingId, setEditingId] = useState(null);
    const [editForm, setEditForm] = useState({});
    const [newItem, setNewItem] = useState({ name: "", role: "", company: "", avatarUrl: "", content: "", rating: 5 });
    const [creating, setCreating] = useState(false);

    useEffect(() => { fetchAll(); }, []);

    const fetchAll = async () => {
        setLoading(true);
        const [dataRes, cfgRes] = await Promise.all([
            fetch("/api/testimonials").then(r => r.json()),
            fetch("/api/testimonials/section-config").then(r => r.json()),
        ]);
        if (dataRes.success) setItems(dataRes.data);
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
        const res = await fetch("/api/testimonials/section-config", {
            method: "PUT", headers: { "Content-Type": "application/json" },
            body: JSON.stringify(sectionConfig),
        });
        setSavingSection(false);
        if (res.ok) { setSectionSaved(true); setTimeout(() => setSectionSaved(false), 3000); }
        else { const e = await res.json(); alert("Save failed: " + (e.error || "unknown")); }
    };

    const handleCreate = async (e) => {
        e.preventDefault();
        setCreating(true);
        const res = await fetch("/api/testimonials", {
            method: "POST", headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ ...newItem, order: items.length }),
        });
        if (res.ok) { setNewItem({ name: "", role: "", company: "", avatarUrl: "", content: "", rating: 5 }); fetchAll(); }
        setCreating(false);
    };

    const startEdit = (item) => {
        setEditingId(item._id);
        setEditForm({ name: item.name, role: item.role || "", company: item.company || "", avatarUrl: item.avatarUrl || "", content: item.content, rating: item.rating });
    };

    const handleUpdate = async (id) => {
        await fetch(`/api/testimonials/${id}`, {
            method: "PUT", headers: { "Content-Type": "application/json" },
            body: JSON.stringify(editForm),
        });
        setEditingId(null); fetchAll();
    };

    const handleDelete = async (id) => {
        if (!confirm("Delete this testimonial?")) return;
        await fetch(`/api/testimonials/${id}`, { method: "DELETE" });
        fetchAll();
    };

    if (loading) return <div className="p-8 text-muted-foreground">Loading...</div>;

    return (
        <div className="max-w-4xl space-y-8">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Manage Testimonials</h1>
                <p className="text-muted-foreground mt-2">Control the Testimonials section on the homepage.</p>
            </div>

            {/* ── Section Settings ── */}
            <Card>
                <CardHeader>
                    <CardTitle>Section Display Settings</CardTitle>
                    <CardDescription>Choose how the Testimonials section appears on the homepage.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    {/* Show/Hide */}
                    <div className="flex items-center justify-between p-4 rounded-xl border border-border/50 bg-muted/20">
                        <div>
                            <div className="text-sm font-semibold">Show Testimonials Section</div>
                            <div className="text-xs text-muted-foreground mt-0.5">Toggle visibility on the homepage</div>
                        </div>
                        <button type="button" onClick={() => setSectionConfig({ ...sectionConfig, showSection: !sectionConfig.showSection })}
                            className={`relative w-11 h-6 rounded-full transition-colors duration-200 ${sectionConfig.showSection ? "bg-primary" : "bg-border"}`}>
                            <span className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-background shadow transition-transform duration-200 ${sectionConfig.showSection ? "translate-x-5" : ""}`} />
                        </button>
                    </div>

                    {/* Variant Picker */}
                    <div className="space-y-3">
                        <Label className="text-sm font-semibold">Layout Variant</Label>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {[
                                { value: "v1", label: "Variant 1 — Card Grid", desc: "Masonry grid of review cards. Star ratings, quote icon, author avatar. Best for 3+ reviews." },
                                { value: "v2", label: "Variant 2 — Featured Carousel", desc: "Large featured review on the left + clickable sidebar list on the right. Interactive." },
                            ].map(opt => (
                                <button key={opt.value} type="button" onClick={() => setSectionConfig({ ...sectionConfig, variant: opt.value })}
                                    className={`text-left p-4 rounded-xl border-2 transition-all duration-200 ${sectionConfig.variant === opt.value ? "border-primary bg-primary/5" : "border-border hover:border-primary/40 bg-background"}`}>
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
                            <Label>Badge <span className="text-xs text-muted-foreground">(optional)</span></Label>
                            <Input placeholder="What our clients say" value={sectionConfig.badge} onChange={e => setSectionConfig({ ...sectionConfig, badge: e.target.value })} />
                        </div>
                        <div className="space-y-2">
                            <Label>Title <span className="text-xs text-muted-foreground">(optional)</span></Label>
                            <Input placeholder="Loved by businesses worldwide" value={sectionConfig.title} onChange={e => setSectionConfig({ ...sectionConfig, title: e.target.value })} />
                        </div>
                    </div>
                    <div className="space-y-2">
                        <Label>Subtitle <span className="text-xs text-muted-foreground">(optional)</span></Label>
                        <Input placeholder="Don't take our word for it." value={sectionConfig.subtitle} onChange={e => setSectionConfig({ ...sectionConfig, subtitle: e.target.value })} />
                    </div>

                    <Button onClick={handleSaveSection} disabled={savingSection} className="min-w-[180px]">
                        {savingSection ? "Saving..." : sectionSaved ? "✓ Saved!" : "Save Section Settings"}
                    </Button>
                </CardContent>
            </Card>

            {/* ── Add New ── */}
            <Card className="border-primary/30">
                <CardHeader>
                    <CardTitle>Add Testimonial</CardTitle>
                    <CardDescription>Add a new client review.</CardDescription>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleCreate} className="space-y-4">
                        <div className="grid sm:grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label>Client Name</Label>
                                <Input placeholder="Sarah Johnson" value={newItem.name} onChange={e => setNewItem({ ...newItem, name: e.target.value })} required />
                            </div>
                            <div className="space-y-2">
                                <Label>Role / Title</Label>
                                <Input placeholder="CEO" value={newItem.role} onChange={e => setNewItem({ ...newItem, role: e.target.value })} />
                            </div>
                        </div>
                        <div className="grid sm:grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label>Company</Label>
                                <Input placeholder="Acme Inc." value={newItem.company} onChange={e => setNewItem({ ...newItem, company: e.target.value })} />
                            </div>
                            <div className="space-y-2">
                                <Label>Avatar URL <span className="text-xs text-muted-foreground">(optional)</span></Label>
                                <Input placeholder="https://..." value={newItem.avatarUrl} onChange={e => setNewItem({ ...newItem, avatarUrl: e.target.value })} />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <Label>Review Text</Label>
                            <Textarea placeholder="What did the client say..." value={newItem.content} onChange={e => setNewItem({ ...newItem, content: e.target.value })} required rows={3} />
                        </div>
                        <div className="space-y-2">
                            <Label>Rating</Label>
                            <div className="flex items-center gap-2">
                                {[1, 2, 3, 4, 5].map(n => (
                                    <button key={n} type="button" onClick={() => setNewItem({ ...newItem, rating: n })}>
                                        <Star className={`w-6 h-6 transition-colors ${n <= newItem.rating ? "fill-primary text-primary" : "text-border hover:text-muted-foreground"}`} />
                                    </button>
                                ))}
                                <span className="text-sm text-muted-foreground ml-1">{newItem.rating}/5</span>
                            </div>
                        </div>
                        <Button type="submit" disabled={creating}>{creating ? "Adding..." : "Add Testimonial"}</Button>
                    </form>
                </CardContent>
            </Card>

            {/* ── List ── */}
            <div className="space-y-4">
                <h3 className="font-semibold text-lg">Testimonials <span className="text-muted-foreground text-sm font-normal">({items.length})</span></h3>
                {items.length === 0 ? <p className="text-muted-foreground text-sm">No testimonials yet.</p> : (
                    <div className="grid gap-3">
                        {items.map(item => (
                            <Card key={item._id} className={editingId === item._id ? "border-primary" : ""}>
                                <CardHeader className="pb-3">
                                    <div className="flex items-start justify-between gap-4">
                                        <div className="flex-1 min-w-0">
                                            {editingId === item._id ? (
                                                <div className="space-y-3">
                                                    <div className="grid sm:grid-cols-2 gap-3">
                                                        <div className="space-y-1"><Label className="text-xs">Name</Label><Input value={editForm.name} onChange={e => setEditForm({ ...editForm, name: e.target.value })} /></div>
                                                        <div className="space-y-1"><Label className="text-xs">Role</Label><Input value={editForm.role} onChange={e => setEditForm({ ...editForm, role: e.target.value })} /></div>
                                                        <div className="space-y-1"><Label className="text-xs">Company</Label><Input value={editForm.company} onChange={e => setEditForm({ ...editForm, company: e.target.value })} /></div>
                                                        <div className="space-y-1"><Label className="text-xs">Avatar URL</Label><Input value={editForm.avatarUrl} onChange={e => setEditForm({ ...editForm, avatarUrl: e.target.value })} /></div>
                                                    </div>
                                                    <div className="space-y-1"><Label className="text-xs">Review</Label><Textarea value={editForm.content} onChange={e => setEditForm({ ...editForm, content: e.target.value })} rows={3} /></div>
                                                    <div className="space-y-1">
                                                        <Label className="text-xs">Rating</Label>
                                                        <div className="flex gap-1">
                                                            {[1, 2, 3, 4, 5].map(n => (
                                                                <button key={n} type="button" onClick={() => setEditForm({ ...editForm, rating: n })}>
                                                                    <Star className={`w-5 h-5 ${n <= editForm.rating ? "fill-primary text-primary" : "text-border"}`} />
                                                                </button>
                                                            ))}
                                                        </div>
                                                    </div>
                                                    <div className="flex gap-2">
                                                        <Button size="sm" onClick={() => handleUpdate(item._id)}>Save Changes</Button>
                                                        <Button size="sm" variant="ghost" onClick={() => setEditingId(null)}>Cancel</Button>
                                                    </div>
                                                </div>
                                            ) : (
                                                <div>
                                                    <div className="flex items-center gap-2 mb-1">
                                                        <span className="font-bold text-sm">{item.name}</span>
                                                        {item.role && <span className="text-xs text-muted-foreground">· {item.role}</span>}
                                                        {item.company && <span className="text-xs text-muted-foreground">@ {item.company}</span>}
                                                        <div className="flex ml-auto">{Array.from({ length: item.rating }).map((_, i) => <Star key={i} className="w-3 h-3 fill-primary text-primary" />)}</div>
                                                    </div>
                                                    <p className="text-xs text-muted-foreground line-clamp-2">"{item.content}"</p>
                                                </div>
                                            )}
                                        </div>
                                        {editingId !== item._id && (
                                            <div className="flex gap-2 flex-shrink-0">
                                                <Button size="sm" variant="outline" onClick={() => startEdit(item)}>Edit</Button>
                                                <Button size="sm" variant="destructive" onClick={() => handleDelete(item._id)}>Delete</Button>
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
