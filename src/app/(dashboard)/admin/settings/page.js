"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { defaultNav } from "@/config/nav";

export default function GlobalSettingsPage() {
    const [config, setConfig] = useState(null);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        fetch("/api/config")
            .then(res => res.json())
            .then(res => {
                const fetchedConfig = res.data || {};
                // Ensure navLinks exists and seed with defaultNav if empty
                if (!fetchedConfig.navLinks || fetchedConfig.navLinks.length === 0) {
                    fetchedConfig.navLinks = [...defaultNav].map(link => ({ ...link, order: 0 }));
                }
                if (res.success) setConfig(fetchedConfig);
                setLoading(false);
            });
    }, []);

    const handleAddNavLink = () => {
        setConfig({
            ...config,
            navLinks: [...(config.navLinks || []), { title: "", href: "", order: 0 }]
        });
    };

    const handleRemoveNavLink = (index) => {
        const newLinks = [...config.navLinks];
        newLinks.splice(index, 1);
        setConfig({ ...config, navLinks: newLinks });
    };

    const handleUpdateNavLink = (index, field, value) => {
        const newLinks = [...config.navLinks];
        newLinks[index] = { ...newLinks[index], [field]: value };
        setConfig({ ...config, navLinks: newLinks });
    };

    const handleSave = async (e) => {
        e.preventDefault();
        setSaving(true);
        // Strip _id from navLinks to avoid Mongoose ObjectId casting errors
        const cleanConfig = {
            ...config,
            navLinks: (config.navLinks || []).map(({ _id, __v, ...link }) => link),
        };
        const res = await fetch("/api/config", {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(cleanConfig)
        });
        setSaving(false);
        if (res.ok) {
            alert("Settings saved!");
        } else {
            const err = await res.json();
            alert("Failed: " + (err.error || "unknown error"));
        }
    };

    if (loading) return <div>Loading settings...</div>;

    return (
        <div className="max-w-4xl space-y-6">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Global Settings</h1>
                <p className="text-muted-foreground mt-2">Manage colors, branding, SEO, and contact details centrally.</p>
            </div>

            <form onSubmit={handleSave} className="space-y-6">
                <Card>
                    <CardHeader>
                        <CardTitle>Branding & Colors</CardTitle>
                        <CardDescription>Setup the primary theme colors and client identity.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="grid md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label>Client Name</Label>
                                <Input
                                    value={config.clientName || ""}
                                    onChange={(e) => setConfig({ ...config, clientName: e.target.value })}
                                />
                            </div>
                            <div className="space-y-2">
                                <Label>Primary Color (Hex)</Label>
                                <div className="flex gap-2">
                                    <Input
                                        type="color"
                                        className="w-14 px-1"
                                        value={config.primaryColor || "#0f172a"}
                                        onChange={(e) => setConfig({ ...config, primaryColor: e.target.value })}
                                    />
                                    <Input
                                        placeholder="#hex"
                                        value={config.primaryColor || ""}
                                        onChange={(e) => setConfig({ ...config, primaryColor: e.target.value })}
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="pt-4 border-t mt-4">
                            <h3 className="font-semibold mb-4 text-sm">Component Variants</h3>
                            <div className="space-y-2 max-w-xs">
                                <Label>Header/Navbar Style</Label>
                                <select
                                    className="w-full h-10 px-3 rounded-md border border-input bg-background text-sm"
                                    value={config.headerVariant || "v1"}
                                    onChange={(e) => setConfig({ ...config, headerVariant: e.target.value })}
                                >
                                    <option value="v1">Variant 1 (Default Full-Width)</option>
                                    <option value="v2">Variant 2 (Floating Pill Navbar)</option>
                                </select>
                                <p className="text-xs text-muted-foreground mt-1">Changes the global navigation bar layout instantly.</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Navigation Links</CardTitle>
                        <CardDescription>Manage the links shown in the global header.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {(config.navLinks || []).map((link, idx) => (
                            <div key={idx} className="flex items-center gap-4">
                                <div className="flex-1 space-y-2">
                                    <Label className="sr-only">Title</Label>
                                    <Input
                                        placeholder="Link Title (e.g., About)"
                                        value={link.title}
                                        onChange={(e) => handleUpdateNavLink(idx, "title", e.target.value)}
                                        required
                                    />
                                </div>
                                <div className="flex-1 space-y-2">
                                    <Label className="sr-only">URL/Path</Label>
                                    <Input
                                        placeholder="URL or /path"
                                        value={link.href}
                                        onChange={(e) => handleUpdateNavLink(idx, "href", e.target.value)}
                                        required
                                    />
                                </div>
                                <Button type="button" variant="destructive" onClick={() => handleRemoveNavLink(idx)}>
                                    Remove
                                </Button>
                            </div>
                        ))}
                        <Button type="button" variant="outline" onClick={handleAddNavLink}>
                            + Add Link
                        </Button>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Contact Information</CardTitle>
                        <CardDescription>Global contact details utilized in footers and contact pages.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="grid md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label>Email</Label>
                                <Input
                                    type="email"
                                    value={config.contact?.email || ""}
                                    onChange={(e) => setConfig({ ...config, contact: { ...config.contact, email: e.target.value } })}
                                />
                            </div>
                            <div className="space-y-2">
                                <Label>Phone</Label>
                                <Input
                                    value={config.contact?.phone || ""}
                                    onChange={(e) => setConfig({ ...config, contact: { ...config.contact, phone: e.target.value } })}
                                />
                            </div>
                            <div className="space-y-2 md:col-span-2">
                                <Label>Address</Label>
                                <Input
                                    value={config.contact?.address || ""}
                                    onChange={(e) => setConfig({ ...config, contact: { ...config.contact, address: e.target.value } })}
                                />
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <div className="flex justify-end">
                    <Button type="submit" disabled={saving}>
                        {saving ? "Saving..." : "Save Settings"}
                    </Button>
                </div>
            </form>
        </div>
    );
}
