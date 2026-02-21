"use client";
import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

export default function AdminBrandsManager() {
    const [items, setItems] = useState([]);
    const [cfg, setCfg] = useState({ variant: "v1", title: "", subtitle: "", badge: "", showSection: true });
    const [loading, setLoading] = useState(true);
    const [savingCfg, setSavingCfg] = useState(false);
    const [cfgSaved, setCfgSaved] = useState(false);
    const [editingId, setEditingId] = useState(null);
    const [editForm, setEditForm] = useState({});
    const [newItem, setNewItem] = useState({ name: "", logoUrl: "", websiteUrl: "" });
    const [creating, setCreating] = useState(false);

    useEffect(() => { fetchAll(); }, []);

    const fetchAll = async () => {
        setLoading(true);
        const [dataRes, cfgRes] = await Promise.all([
            fetch("/api/brands").then(r => r.json()),
            fetch("/api/brands/section-config").then(r => r.json()),
        ]);
        if (dataRes.success) setItems(dataRes.data);
        if (cfgRes.success && cfgRes.data) {
            setCfg({ variant: cfgRes.data.variant || "v1", title: cfgRes.data.title || "", subtitle: cfgRes.data.subtitle || "", badge: cfgRes.data.badge || "", showSection: cfgRes.data.showSection !== false });
        }
        setLoading(false);
    };

    const saveCfg = async () => {
        setSavingCfg(true);
        await fetch("/api/brands/section-config", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(cfg) });
        setSavingCfg(false); setCfgSaved(true); setTimeout(() => setCfgSaved(false), 3000);
    };

    const handleCreate = async (e) => {
        e.preventDefault(); setCreating(true);
        await fetch("/api/brands", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...newItem, order: items.length }) });
        setNewItem({ name: "", logoUrl: "", websiteUrl: "" }); fetchAll(); setCreating(false);
    };

    const handleUpdate = async (id) => {
        await fetch(`/api/brands/${id}`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(editForm) });
        setEditingId(null); fetchAll();
    };

    const handleDelete = async (id) => {
        if (!confirm("Delete this brand?")) return;
        await fetch(`/api/brands/${id}`, { method: "DELETE" }); fetchAll();
    };

    if (loading) return <div className="p-8 text-muted-foreground">Loading...</div>;

    return (
        <div className="max-w-4xl space-y-8">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Manage Brands</h1>
                <p className="text-muted-foreground mt-2">Control the "Trusted by" brand strip section on the homepage.</p>
            </div>

            <Card>
                <CardHeader><CardTitle>Section Settings</CardTitle></CardHeader>
                <CardContent className="space-y-5">
                    <div className="flex items-center justify-between p-4 rounded-xl border border-border/50 bg-muted/20">
                        <div><div className="text-sm font-semibold">Show Brand Strip</div><div className="text-xs text-muted-foreground mt-0.5">Toggle visibility</div></div>
                        <button type="button" onClick={() => setCfg({ ...cfg, showSection: !cfg.showSection })} className={`relative w-11 h-6 rounded-full transition-colors ${cfg.showSection ? "bg-primary" : "bg-border"}`}>
                            <span className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-background shadow transition-transform ${cfg.showSection ? "translate-x-5" : ""}`} />
                        </button>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {[{ value: "v1", label: "V1 — Infinite ticker", desc: "Dual-row auto-scrolling marquee. Pauses on hover." }, { value: "v2", label: "V2 — Static grid", desc: "Centered flex grid with fade-in animation." }].map(opt => (
                            <button key={opt.value} type="button" onClick={() => setCfg({ ...cfg, variant: opt.value })} className={`text-left p-4 rounded-xl border-2 transition-all ${cfg.variant === opt.value ? "border-primary bg-primary/5" : "border-border hover:border-primary/40"}`}>
                                <div className="flex items-center gap-2 mb-1"><div className={`w-3 h-3 rounded-full border-2 ${cfg.variant === opt.value ? "border-primary bg-primary" : "border-muted-foreground"}`} /><span className="font-semibold text-sm">{opt.label}</span></div>
                                <p className="text-xs text-muted-foreground">{opt.desc}</p>
                            </button>
                        ))}
                    </div>
                    <div className="space-y-2"><Label>Heading text <span className="text-xs text-muted-foreground">(shown above brands)</span></Label><Input placeholder="Trusted by leading companies worldwide" value={cfg.title} onChange={e => setCfg({ ...cfg, title: e.target.value })} /></div>
                    <div className="grid sm:grid-cols-2 gap-4">
                        <div className="space-y-2"><Label>Badge <span className="text-xs text-muted-foreground">(optional)</span></Label><Input placeholder="Our clients" value={cfg.badge} onChange={e => setCfg({ ...cfg, badge: e.target.value })} /></div>
                        <div className="space-y-2"><Label>Subtitle <span className="text-xs text-muted-foreground">(optional)</span></Label><Input placeholder="Trusted by 500+ businesses worldwide" value={cfg.subtitle} onChange={e => setCfg({ ...cfg, subtitle: e.target.value })} /></div>
                    </div>
                    <Button onClick={saveCfg} disabled={savingCfg}>{savingCfg ? "Saving..." : cfgSaved ? "✓ Saved!" : "Save Settings"}</Button>
                </CardContent>
            </Card>

            <Card className="border-primary/30">
                <CardHeader><CardTitle>Add Brand</CardTitle><CardDescription>Add a brand / client logo. If no logo URL, the brand name is shown styled.</CardDescription></CardHeader>
                <CardContent>
                    <form onSubmit={handleCreate} className="space-y-4">
                        <div className="grid sm:grid-cols-3 gap-4">
                            <div className="space-y-2"><Label>Brand Name</Label><Input placeholder="Google" value={newItem.name} onChange={e => setNewItem({ ...newItem, name: e.target.value })} required /></div>
                            <div className="space-y-2"><Label>Logo URL <span className="text-xs text-muted-foreground">(optional)</span></Label><Input placeholder="https://logo.com/logo.png" value={newItem.logoUrl} onChange={e => setNewItem({ ...newItem, logoUrl: e.target.value })} /></div>
                            <div className="space-y-2"><Label>Website URL <span className="text-xs text-muted-foreground">(optional link)</span></Label><Input placeholder="https://google.com" value={newItem.websiteUrl} onChange={e => setNewItem({ ...newItem, websiteUrl: e.target.value })} /></div>
                        </div>
                        {newItem.logoUrl && <div className="rounded-md border border-border h-14 w-32 overflow-hidden flex items-center justify-center bg-muted/20"><img src={newItem.logoUrl} alt="preview" className="h-10 w-auto object-contain" onError={e => e.target.style.display = "none"} /></div>}
                        <Button type="submit" disabled={creating}>{creating ? "Adding..." : "Add Brand"}</Button>
                    </form>
                </CardContent>
            </Card>

            <div className="space-y-4">
                <h3 className="font-semibold text-lg">Brands <span className="text-muted-foreground text-sm font-normal">({items.length})</span></h3>
                <div className="grid gap-3">
                    {items.map(item => (
                        <Card key={item._id} className={editingId === item._id ? "border-primary" : ""}>
                            <CardHeader className="pb-3">
                                <div className="flex items-center justify-between gap-4">
                                    <div className="flex-1 min-w-0">
                                        {editingId === item._id ? (
                                            <div className="space-y-3">
                                                <div className="grid sm:grid-cols-3 gap-3">
                                                    <div className="space-y-1"><Label className="text-xs">Name</Label><Input value={editForm.name} onChange={e => setEditForm({ ...editForm, name: e.target.value })} /></div>
                                                    <div className="space-y-1"><Label className="text-xs">Logo URL</Label><Input value={editForm.logoUrl} onChange={e => setEditForm({ ...editForm, logoUrl: e.target.value })} /></div>
                                                    <div className="space-y-1"><Label className="text-xs">Website URL</Label><Input value={editForm.websiteUrl} onChange={e => setEditForm({ ...editForm, websiteUrl: e.target.value })} /></div>
                                                </div>
                                                <div className="flex gap-2"><Button size="sm" onClick={() => handleUpdate(item._id)}>Save</Button><Button size="sm" variant="ghost" onClick={() => setEditingId(null)}>Cancel</Button></div>
                                            </div>
                                        ) : (
                                            <div className="flex items-center gap-3">
                                                {item.logoUrl && <img src={item.logoUrl} alt={item.name} className="h-8 w-auto object-contain" onError={e => e.target.style.display = "none"} />}
                                                <div>
                                                    <div className="font-semibold text-sm">{item.name}</div>
                                                    {item.websiteUrl && <div className="text-xs text-muted-foreground">{item.websiteUrl}</div>}
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                    {editingId !== item._id && (
                                        <div className="flex gap-2 flex-shrink-0">
                                            <Button size="sm" variant="outline" onClick={() => { setEditingId(item._id); setEditForm({ name: item.name, logoUrl: item.logoUrl || "", websiteUrl: item.websiteUrl || "" }); }}>Edit</Button>
                                            <Button size="sm" variant="destructive" onClick={() => handleDelete(item._id)}>Delete</Button>
                                        </div>
                                    )}
                                </div>
                            </CardHeader>
                        </Card>
                    ))}
                </div>
            </div>
        </div>
    );
}
