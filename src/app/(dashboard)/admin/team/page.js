"use client";
import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

export default function AdminTeamManager() {
    const [items, setItems] = useState([]);
    const [cfg, setCfg] = useState({ variant: "v1", title: "", subtitle: "", badge: "", showSection: true });
    const [loading, setLoading] = useState(true);
    const [savingCfg, setSavingCfg] = useState(false);
    const [cfgSaved, setCfgSaved] = useState(false);
    const [editingId, setEditingId] = useState(null);
    const [editForm, setEditForm] = useState({});
    const [newItem, setNewItem] = useState({ name: "", role: "", bio: "", avatarUrl: "", twitterUrl: "", linkedinUrl: "", githubUrl: "" });
    const [creating, setCreating] = useState(false);

    useEffect(() => { fetchAll(); }, []);

    const fetchAll = async () => {
        setLoading(true);
        const [dataRes, cfgRes] = await Promise.all([
            fetch("/api/team").then(r => r.json()),
            fetch("/api/team/section-config").then(r => r.json()),
        ]);
        if (dataRes.success) setItems(dataRes.data);
        if (cfgRes.success && cfgRes.data) {
            setCfg({ variant: cfgRes.data.variant || "v1", title: cfgRes.data.title || "", subtitle: cfgRes.data.subtitle || "", badge: cfgRes.data.badge || "", showSection: cfgRes.data.showSection !== false });
        }
        setLoading(false);
    };

    const saveCfg = async () => {
        setSavingCfg(true);
        await fetch("/api/team/section-config", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(cfg) });
        setSavingCfg(false); setCfgSaved(true); setTimeout(() => setCfgSaved(false), 3000);
    };

    const handleCreate = async (e) => {
        e.preventDefault(); setCreating(true);
        await fetch("/api/team", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...newItem, order: items.length }) });
        setNewItem({ name: "", role: "", bio: "", avatarUrl: "", twitterUrl: "", linkedinUrl: "", githubUrl: "" }); fetchAll(); setCreating(false);
    };

    const handleUpdate = async (id) => {
        await fetch(`/api/team/${id}`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(editForm) });
        setEditingId(null); fetchAll();
    };

    const handleDelete = async (id) => {
        if (!confirm("Remove team member?")) return;
        await fetch(`/api/team/${id}`, { method: "DELETE" }); fetchAll();
    };

    if (loading) return <div className="p-8 text-muted-foreground">Loading...</div>;

    return (
        <div className="max-w-4xl space-y-8">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Manage Team</h1>
                <p className="text-muted-foreground mt-2">Add team members and configure the team grid section.</p>
            </div>

            {/* Config Card */}
            <Card>
                <CardHeader><CardTitle>Section Settings</CardTitle></CardHeader>
                <CardContent className="space-y-5">
                    <div className="flex items-center justify-between p-4 rounded-xl border border-border/50 bg-muted/20">
                        <div><div className="text-sm font-semibold">Show Team Section</div><div className="text-xs text-muted-foreground mt-0.5">Toggle visibility</div></div>
                        <button type="button" onClick={() => setCfg({ ...cfg, showSection: !cfg.showSection })} className={`relative w-11 h-6 rounded-full transition-colors ${cfg.showSection ? "bg-primary" : "bg-border"}`}>
                            <span className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-background shadow transition-transform ${cfg.showSection ? "translate-x-5" : ""}`} />
                        </button>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {[{ value: "v1", label: "V1 — Portrait Cards", desc: "Large 4:5 aspect ratio photo with bottom text." }, { value: "v2", label: "V2 — Compact List", desc: "Horizontal layout with small circular avatars." }].map(opt => (
                            <button key={opt.value} type="button" onClick={() => setCfg({ ...cfg, variant: opt.value })} className={`text-left p-4 rounded-xl border-2 transition-all ${cfg.variant === opt.value ? "border-primary bg-primary/5" : "border-border hover:border-primary/40"}`}>
                                <div className="flex items-center gap-2 mb-1"><div className={`w-3 h-3 rounded-full border-2 ${cfg.variant === opt.value ? "border-primary bg-primary" : "border-muted-foreground"}`} /><span className="font-semibold text-sm">{opt.label}</span></div>
                                <p className="text-xs text-muted-foreground">{opt.desc}</p>
                            </button>
                        ))}
                    </div>
                    <div className="grid sm:grid-cols-2 gap-4">
                        <div className="space-y-2"><Label>Badge</Label><Input value={cfg.badge} onChange={e => setCfg({ ...cfg, badge: e.target.value })} /></div>
                        <div className="space-y-2"><Label>Title</Label><Input value={cfg.title} onChange={e => setCfg({ ...cfg, title: e.target.value })} /></div>
                    </div>
                    <div className="space-y-2"><Label>Subtitle</Label><Input value={cfg.subtitle} onChange={e => setCfg({ ...cfg, subtitle: e.target.value })} /></div>
                    <Button onClick={saveCfg} disabled={savingCfg}>{savingCfg ? "Saving..." : cfgSaved ? "✓ Saved!" : "Save Settings"}</Button>
                </CardContent>
            </Card>

            {/* Add Card */}
            <Card className="border-primary/30">
                <CardHeader><CardTitle>Add Team Member</CardTitle></CardHeader>
                <CardContent>
                    <form onSubmit={handleCreate} className="space-y-4">
                        <div className="grid sm:grid-cols-2 gap-4">
                            <div className="space-y-2"><Label>Name *</Label><Input value={newItem.name} onChange={e => setNewItem({ ...newItem, name: e.target.value })} required /></div>
                            <div className="space-y-2"><Label>Role</Label><Input value={newItem.role} onChange={e => setNewItem({ ...newItem, role: e.target.value })} /></div>
                        </div>
                        <div className="space-y-2"><Label>Bio / Short description</Label><Textarea value={newItem.bio} onChange={e => setNewItem({ ...newItem, bio: e.target.value })} rows={2} /></div>
                        <div className="space-y-2"><Label>Avatar Photo URL (or let it generate an initial avatar)</Label><Input placeholder="https://..." value={newItem.avatarUrl} onChange={e => setNewItem({ ...newItem, avatarUrl: e.target.value })} /></div>
                        <div className="grid sm:grid-cols-3 gap-4 border-t pt-4">
                            <div className="space-y-2"><Label className="text-xs">Twitter/X URL</Label><Input value={newItem.twitterUrl} onChange={e => setNewItem({ ...newItem, twitterUrl: e.target.value })} /></div>
                            <div className="space-y-2"><Label className="text-xs">LinkedIn URL</Label><Input value={newItem.linkedinUrl} onChange={e => setNewItem({ ...newItem, linkedinUrl: e.target.value })} /></div>
                            <div className="space-y-2"><Label className="text-xs">GitHub URL</Label><Input value={newItem.githubUrl} onChange={e => setNewItem({ ...newItem, githubUrl: e.target.value })} /></div>
                        </div>
                        <Button type="submit" disabled={creating}>{creating ? "Adding..." : "Add Member"}</Button>
                    </form>
                </CardContent>
            </Card>

            {/* List */}
            <div className="grid gap-4 sm:grid-cols-2">
                {items.map(t => (
                    <Card key={t._id} className={editingId === t._id ? "border-primary sm:col-span-2" : ""}>
                        <CardContent className="p-5">
                            {editingId === t._id ? (
                                <div className="space-y-4">
                                    <div className="grid sm:grid-cols-2 gap-3">
                                        <div className="space-y-1"><Label className="text-xs">Name</Label><Input value={editForm.name} onChange={e => setEditForm({ ...editForm, name: e.target.value })} /></div>
                                        <div className="space-y-1"><Label className="text-xs">Role</Label><Input value={editForm.role} onChange={e => setEditForm({ ...editForm, role: e.target.value })} /></div>
                                        <div className="space-y-1 sm:col-span-2"><Label className="text-xs">Bio</Label><Textarea value={editForm.bio} onChange={e => setEditForm({ ...editForm, bio: e.target.value })} rows={2} /></div>
                                        <div className="space-y-1 sm:col-span-2"><Label className="text-xs">Avatar URL</Label><Input value={editForm.avatarUrl} onChange={e => setEditForm({ ...editForm, avatarUrl: e.target.value })} /></div>
                                        <div className="space-y-1"><Label className="text-xs">Twitter</Label><Input value={editForm.twitterUrl} onChange={e => setEditForm({ ...editForm, twitterUrl: e.target.value })} /></div>
                                        <div className="space-y-1"><Label className="text-xs">LinkedIn</Label><Input value={editForm.linkedinUrl} onChange={e => setEditForm({ ...editForm, linkedinUrl: e.target.value })} /></div>
                                    </div>
                                    <div className="flex gap-2"><Button size="sm" onClick={() => handleUpdate(t._id)}>Save</Button><Button size="sm" variant="ghost" onClick={() => setEditingId(null)}>Cancel</Button></div>
                                </div>
                            ) : (
                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 rounded-full overflow-hidden bg-muted flex-shrink-0">
                                        {t.avatarUrl ? <img src={t.avatarUrl} className="w-full h-full object-cover" /> : <div className="w-full h-full flex items-center justify-center font-bold text-primary">{t.name[0]}</div>}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <div className="font-bold text-sm truncate">{t.name}</div>
                                        <div className="text-xs text-primary truncate mb-1">{t.role}</div>
                                        <div className="text-xs text-muted-foreground line-clamp-2">{t.bio}</div>
                                        <div className="flex gap-2 mt-3">
                                            <Button size="sm" variant="outline" onClick={() => { setEditingId(t._id); setEditForm(t); }}>Edit</Button>
                                            <Button size="sm" variant="outline" className="text-destructive hover:bg-destructive/10 border-destructive/20" onClick={() => handleDelete(t._id)}>Delete</Button>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
}
