"use client";
import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

export default function AdminFaqManager() {
    const [items, setItems] = useState([]);
    const [cfg, setCfg] = useState({ variant: "v1", title: "", subtitle: "", badge: "", showSection: true });
    const [loading, setLoading] = useState(true);
    const [savingCfg, setSavingCfg] = useState(false);
    const [cfgSaved, setCfgSaved] = useState(false);
    const [editingId, setEditingId] = useState(null);
    const [editForm, setEditForm] = useState({});
    const [newItem, setNewItem] = useState({ question: "", answer: "" });
    const [creating, setCreating] = useState(false);

    useEffect(() => { fetchAll(); }, []);

    const fetchAll = async () => {
        setLoading(true);
        const [dataRes, cfgRes] = await Promise.all([
            fetch("/api/faqs").then(r => r.json()),
            fetch("/api/faqs/section-config").then(r => r.json()),
        ]);
        if (dataRes.success) setItems(dataRes.data);
        if (cfgRes.success && cfgRes.data) {
            setCfg({ variant: cfgRes.data.variant || "v1", title: cfgRes.data.title || "", subtitle: cfgRes.data.subtitle || "", badge: cfgRes.data.badge || "", showSection: cfgRes.data.showSection !== false });
        }
        setLoading(false);
    };

    const saveCfg = async () => {
        setSavingCfg(true);
        await fetch("/api/faqs/section-config", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(cfg) });
        setSavingCfg(false); setCfgSaved(true); setTimeout(() => setCfgSaved(false), 3000);
    };

    const handleCreate = async (e) => {
        e.preventDefault(); setCreating(true);
        await fetch("/api/faqs", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...newItem, order: items.length }) });
        setNewItem({ question: "", answer: "" }); fetchAll(); setCreating(false);
    };

    const handleUpdate = async (id) => {
        await fetch(`/api/faqs/${id}`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(editForm) });
        setEditingId(null); fetchAll();
    };

    const handleDelete = async (id) => {
        if (!confirm("Delete this FAQ?")) return;
        await fetch(`/api/faqs/${id}`, { method: "DELETE" }); fetchAll();
    };

    if (loading) return <div className="p-8 text-muted-foreground">Loading...</div>;

    return (
        <div className="max-w-4xl space-y-8">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Manage FAQ</h1>
                <p className="text-muted-foreground mt-2">Control the FAQ accordion section on the homepage.</p>
            </div>

            <Card>
                <CardHeader><CardTitle>Section Settings</CardTitle></CardHeader>
                <CardContent className="space-y-5">
                    <div className="flex items-center justify-between p-4 rounded-xl border border-border/50 bg-muted/20">
                        <div><div className="text-sm font-semibold">Show FAQ Section</div><div className="text-xs text-muted-foreground mt-0.5">Toggle visibility</div></div>
                        <button type="button" onClick={() => setCfg({ ...cfg, showSection: !cfg.showSection })} className={`relative w-11 h-6 rounded-full transition-colors ${cfg.showSection ? "bg-primary" : "bg-border"}`}>
                            <span className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-background shadow transition-transform ${cfg.showSection ? "translate-x-5" : ""}`} />
                        </button>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {[{ value: "v1", label: "V1 — Numbered accordion", desc: "Full-width minimal list with chevrons and step numbers." }, { value: "v2", label: "V2 — Two-column card grid", desc: "Cards with + toggle, split into two columns." }].map(opt => (
                            <button key={opt.value} type="button" onClick={() => setCfg({ ...cfg, variant: opt.value })} className={`text-left p-4 rounded-xl border-2 transition-all ${cfg.variant === opt.value ? "border-primary bg-primary/5" : "border-border hover:border-primary/40"}`}>
                                <div className="flex items-center gap-2 mb-1"><div className={`w-3 h-3 rounded-full border-2 ${cfg.variant === opt.value ? "border-primary bg-primary" : "border-muted-foreground"}`} /><span className="font-semibold text-sm">{opt.label}</span></div>
                                <p className="text-xs text-muted-foreground">{opt.desc}</p>
                            </button>
                        ))}
                    </div>
                    <div className="grid sm:grid-cols-2 gap-4">
                        <div className="space-y-2"><Label>Badge (optional)</Label><Input placeholder="Got questions?" value={cfg.badge} onChange={e => setCfg({ ...cfg, badge: e.target.value })} /></div>
                        <div className="space-y-2"><Label>Title</Label><Input placeholder="Frequently Asked Questions" value={cfg.title} onChange={e => setCfg({ ...cfg, title: e.target.value })} /></div>
                    </div>
                    <div className="space-y-2"><Label>Subtitle (optional)</Label><Input placeholder="Everything you need to know." value={cfg.subtitle} onChange={e => setCfg({ ...cfg, subtitle: e.target.value })} /></div>
                    <Button onClick={saveCfg} disabled={savingCfg}>{savingCfg ? "Saving..." : cfgSaved ? "✓ Saved!" : "Save Settings"}</Button>
                </CardContent>
            </Card>

            <Card className="border-primary/30">
                <CardHeader><CardTitle>Add FAQ</CardTitle><CardDescription>Add a new question & answer.</CardDescription></CardHeader>
                <CardContent>
                    <form onSubmit={handleCreate} className="space-y-4">
                        <div className="space-y-2"><Label>Question</Label><Input placeholder="What services do you offer?" value={newItem.question} onChange={e => setNewItem({ ...newItem, question: e.target.value })} required /></div>
                        <div className="space-y-2"><Label>Answer</Label><Textarea placeholder="Your detailed answer..." value={newItem.answer} onChange={e => setNewItem({ ...newItem, answer: e.target.value })} required rows={3} /></div>
                        <Button type="submit" disabled={creating}>{creating ? "Adding..." : "Add FAQ"}</Button>
                    </form>
                </CardContent>
            </Card>

            <div className="space-y-4">
                <h3 className="font-semibold text-lg">FAQs <span className="text-muted-foreground text-sm font-normal">({items.length})</span></h3>
                <div className="grid gap-3">
                    {items.map(item => (
                        <Card key={item._id} className={editingId === item._id ? "border-primary" : ""}>
                            <CardHeader className="pb-3">
                                <div className="flex items-start justify-between gap-4">
                                    <div className="flex-1 min-w-0">
                                        {editingId === item._id ? (
                                            <div className="space-y-3">
                                                <div className="space-y-1"><Label className="text-xs">Question</Label><Input value={editForm.question} onChange={e => setEditForm({ ...editForm, question: e.target.value })} /></div>
                                                <div className="space-y-1"><Label className="text-xs">Answer</Label><Textarea value={editForm.answer} onChange={e => setEditForm({ ...editForm, answer: e.target.value })} rows={3} /></div>
                                                <div className="flex gap-2">
                                                    <Button size="sm" onClick={() => handleUpdate(item._id)}>Save</Button>
                                                    <Button size="sm" variant="ghost" onClick={() => setEditingId(null)}>Cancel</Button>
                                                </div>
                                            </div>
                                        ) : (
                                            <div>
                                                <div className="font-semibold text-sm">{item.question}</div>
                                                <div className="text-xs text-muted-foreground mt-1 line-clamp-2">{item.answer}</div>
                                            </div>
                                        )}
                                    </div>
                                    {editingId !== item._id && (
                                        <div className="flex gap-2 flex-shrink-0">
                                            <Button size="sm" variant="outline" onClick={() => { setEditingId(item._id); setEditForm({ question: item.question, answer: item.answer }); }}>Edit</Button>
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
