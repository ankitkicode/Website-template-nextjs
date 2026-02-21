"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { CheckCircle, Layers, Zap, Shield, BarChart, Smartphone, ArrowRight, ArrowUpRight, Star } from "lucide-react";

const IconMap = { Layers, Zap, Shield, BarChart, Smartphone, CheckCircle };

const inView = (delay = 0) => ({
    initial: { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-60px" },
    transition: { duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98], delay },
});

// ─────────────────────────────────────────────────────────────────
// Shared section header
// ─────────────────────────────────────────────────────────────────
function SectionHeader({ title, subtitle, badge }) {
    return (
        <motion.div {...inView()} className="text-center mb-20 max-w-2xl mx-auto">
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/8 px-4 py-1.5 text-sm font-semibold text-primary mb-6 tracking-wide">
                <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
                {badge}
            </span>
            <h2 className="text-4xl md:text-5xl font-black tracking-tight text-foreground mb-5 leading-tight">
                {title || "Our Services"}
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed">
                {subtitle || "Comprehensive solutions tailored to elevate your business."}
            </p>
        </motion.div>
    );
}

// ─────────────────────────────────────────────────────────────────
// V1 — Glassmorphism card grid (fully theme-aware)
// ─────────────────────────────────────────────────────────────────
function ServicesV1({ services, title, subtitle }) {
    return (
        <section className="relative py-28 bg-background overflow-hidden">
            {/* Grid dot pattern */}
            <div className="absolute inset-0 bg-[radial-gradient(hsl(var(--muted-foreground)/0.07)_1px,transparent_1px)] [background-size:28px_28px] pointer-events-none" />
            {/* Soft bottom glow */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-primary/6 blur-[100px] rounded-full pointer-events-none" />

            <div className="container mx-auto px-4 max-w-7xl relative z-10">
                <SectionHeader title={title} subtitle={subtitle} badge="What We Offer" />

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {services.map((service, index) => {
                        const Icon = IconMap[service.iconName] || CheckCircle;
                        return (
                            <motion.article
                                key={service._id || index}
                                {...inView(index * 0.06)}
                                className="group relative flex flex-col rounded-2xl border border-border/50 bg-card/60 backdrop-blur-sm overflow-hidden
                                           hover:border-primary/30 hover:bg-card/80 hover:shadow-xl hover:shadow-primary/5
                                           transition-all duration-400 cursor-default"
                            >
                                {/* Top accent line */}
                                <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                                {/* Image or decorative top */}
                                {service.imageUrl ? (
                                    <div className="relative h-52 overflow-hidden">
                                        <img
                                            src={service.imageUrl}
                                            alt={service.title}
                                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                        />
                                        {/* Gradient fade to card bg */}
                                        <div className="absolute inset-0 bg-gradient-to-t from-card via-card/30 to-transparent" />
                                    </div>
                                ) : (
                                    /* Decorative no-image panel */
                                    <div className="relative h-44 flex items-center justify-center overflow-hidden bg-gradient-to-br from-primary/6 via-background to-background">
                                        {/* Concentric rings */}
                                        <div className="absolute w-32 h-32 rounded-full border border-primary/10" />
                                        <div className="absolute w-52 h-52 rounded-full border border-primary/6" />
                                        <div className="absolute w-72 h-72 rounded-full border border-primary/3" />
                                        {/* Icon */}
                                        <div className="relative w-14 h-14 rounded-2xl bg-card border border-border/60 flex items-center justify-center
                                                        group-hover:border-primary/30 group-hover:bg-primary/8 transition-all duration-300 shadow-lg">
                                            <Icon className="w-6 h-6 text-primary/70 group-hover:text-primary transition-colors duration-300" />
                                        </div>
                                    </div>
                                )}

                                {/* Content */}
                                <div className="flex flex-col gap-4 p-6 flex-1">
                                    {/* If image exists, show small icon badge */}
                                    {service.imageUrl && (
                                        <div className="w-9 h-9 rounded-xl bg-primary/10 border border-primary/15 flex items-center justify-center -mt-2">
                                            <Icon className="w-4 h-4 text-primary" />
                                        </div>
                                    )}

                                    <div className="flex-1">
                                        <h3 className="text-lg font-bold text-foreground mb-2 group-hover:text-primary transition-colors duration-300">
                                            {service.title}
                                        </h3>
                                        <p className="text-muted-foreground text-sm leading-relaxed">
                                            {service.description}
                                        </p>
                                    </div>

                                    {service.features?.length > 0 && (
                                        <ul className="space-y-2 pt-3 border-t border-border/40">
                                            {service.features.map((f, i) => (
                                                <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                                                    <CheckCircle className="w-3.5 h-3.5 text-primary mt-0.5 flex-shrink-0" />
                                                    {f}
                                                </li>
                                            ))}
                                        </ul>
                                    )}

                                    <div className="flex items-center gap-1 text-xs font-semibold text-primary/60 group-hover:text-primary
                                                    translate-y-1 opacity-0 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                                        Learn more <ArrowRight className="w-3 h-3" />
                                    </div>
                                </div>
                            </motion.article>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}

// ─────────────────────────────────────────────────────────────────
// V2 — Timeline / spotlight feature rows (theme-aware)
// ─────────────────────────────────────────────────────────────────
function ServicesV2({ services, title, subtitle }) {
    return (
        <section className="relative bg-background overflow-hidden">
            {/* Top header */}
            <div className="relative py-24 border-b border-border/30 overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_50%_50%,hsl(var(--primary)/0.07),transparent)]" />
                <SectionHeader title={title} subtitle={subtitle} badge="Core Capabilities" />
            </div>

            {/* Service rows */}
            {services.map((service, index) => {
                const Icon = IconMap[service.iconName] || CheckCircle;
                const isEven = index % 2 === 0;

                return (
                    <div key={service._id || index} className="relative border-b border-border/20 last:border-0">
                        {/* Subtle row bg alternation */}
                        {!isEven && (
                            <div className="absolute inset-0 bg-muted/20 pointer-events-none" />
                        )}

                        <div className="container mx-auto px-4 max-w-6xl py-20 md:py-28 relative z-10">
                            <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 xl:gap-20 items-center`}>

                                {/* Text */}
                                <motion.div
                                    {...inView(0.05)}
                                    className={`flex flex-col gap-6 ${!isEven ? "lg:order-2" : ""}`}
                                >
                                    {/* Index + icon row */}
                                    <div className="flex items-center gap-4">
                                        <span className="text-5xl font-black text-muted/30 leading-none tabular-nums select-none">
                                            {String(index + 1).padStart(2, "0")}
                                        </span>
                                        <div className="w-px h-10 bg-border/60" />
                                        <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/15 flex items-center justify-center">
                                            <Icon className="w-5 h-5 text-primary" />
                                        </div>
                                    </div>

                                    <div>
                                        <h3 className="text-3xl md:text-4xl font-black tracking-tight text-foreground mb-3">
                                            {service.title}
                                        </h3>
                                        <p className="text-muted-foreground text-base md:text-lg leading-relaxed">
                                            {service.description}
                                        </p>
                                    </div>

                                    {service.features?.length > 0 && (
                                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                                            {service.features.map((f, i) => (
                                                <li key={i} className="flex items-center gap-2.5 text-sm text-foreground/75 font-medium">
                                                    <span className="w-5 h-5 rounded-md bg-primary/10 flex items-center justify-center flex-shrink-0">
                                                        <CheckCircle className="w-3 h-3 text-primary" />
                                                    </span>
                                                    {f}
                                                </li>
                                            ))}
                                        </ul>
                                    )}

                                    <div className="flex items-center gap-3 pt-1">
                                        <Button asChild className="rounded-full px-6 h-10 text-sm group/btn">
                                            <Link href="/contact">
                                                Get started
                                                <ArrowRight className="ml-1.5 w-3.5 h-3.5 group-hover/btn:translate-x-0.5 transition-transform" />
                                            </Link>
                                        </Button>
                                        <Link
                                            href="/services"
                                            className="flex items-center gap-1 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                                        >
                                            View details <ArrowUpRight className="w-3.5 h-3.5" />
                                        </Link>
                                    </div>
                                </motion.div>

                                {/* Visual */}
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.97, y: 16 }}
                                    whileInView={{ opacity: 1, scale: 1, y: 0 }}
                                    viewport={{ once: true, margin: "-40px" }}
                                    transition={{ duration: 0.65, ease: [0.21, 0.47, 0.32, 0.98], delay: 0.15 }}
                                    className={`relative ${!isEven ? "lg:order-1" : ""}`}
                                >
                                    {service.imageUrl ? (
                                        /* ── Real image ── */
                                        <div className="relative rounded-2xl overflow-hidden border border-border/50 shadow-2xl shadow-background">
                                            <img
                                                src={service.imageUrl}
                                                alt={service.title}
                                                className="w-full h-[360px] object-cover"
                                            />
                                            {/* Vignette */}
                                            <div className="absolute inset-0 ring-1 ring-inset ring-white/5 rounded-2xl" />
                                        </div>
                                    ) : (
                                        /* ── Decorative feature card ── */
                                        <div className="relative rounded-2xl border border-border/50 bg-card overflow-hidden shadow-xl shadow-background">
                                            {/* Top bar */}
                                            <div className="flex items-center gap-2 px-4 py-3 border-b border-border/40 bg-muted/20">
                                                <div className="flex gap-1.5">
                                                    <div className="w-2.5 h-2.5 rounded-full bg-border" />
                                                    <div className="w-2.5 h-2.5 rounded-full bg-border" />
                                                    <div className="w-2.5 h-2.5 rounded-full bg-border" />
                                                </div>
                                                <div className="flex-1 mx-3 h-5 rounded-full bg-muted/40 border border-border/30 flex items-center px-3">
                                                    <span className="text-[10px] text-muted-foreground/50">{service.title}</span>
                                                </div>
                                            </div>

                                            <div className="p-5 space-y-4">
                                                {/* Metric chips */}
                                                <div className="grid grid-cols-3 gap-2.5">
                                                    {[
                                                        { label: "Speed", value: "4x" },
                                                        { label: "Uptime", value: "99%" },
                                                        { label: "Scale", value: "∞" },
                                                    ].map((m, i) => (
                                                        <div key={i} className="rounded-xl border border-border/50 bg-background/60 p-3 text-center">
                                                            <div className="text-lg font-black text-foreground">{m.value}</div>
                                                            <div className="text-[10px] text-muted-foreground uppercase tracking-wide mt-0.5">{m.label}</div>
                                                        </div>
                                                    ))}
                                                </div>

                                                {/* Animated bar chart */}
                                                <div className="rounded-xl border border-border/40 bg-background/40 p-4">
                                                    <div className="text-xs text-muted-foreground mb-3 font-medium">Performance</div>
                                                    <div className="flex items-end gap-1.5 h-20">
                                                        {[35, 60, 45, 75, 55, 85, 70, 95, 80, 100].map((h, i) => (
                                                            <motion.div
                                                                key={i}
                                                                className="flex-1 bg-primary/20 rounded-sm origin-bottom relative overflow-hidden"
                                                                initial={{ scaleY: 0 }}
                                                                whileInView={{ scaleY: 1 }}
                                                                viewport={{ once: true }}
                                                                transition={{ duration: 0.5, delay: i * 0.04, ease: "easeOut" }}
                                                                style={{ height: `${h}%` }}
                                                            >
                                                                <div className="absolute inset-x-0 top-0 h-1 bg-primary/60 rounded-sm" />
                                                            </motion.div>
                                                        ))}
                                                    </div>
                                                </div>

                                                {/* Feature rows */}
                                                <div className="space-y-2">
                                                    {(service.features?.slice(0, 3) || ["Core feature", "Integration", "Support"]).map((f, i) => (
                                                        <div key={i} className="flex items-center gap-2.5 px-3 py-2.5 rounded-lg bg-background/50 border border-border/30">
                                                            <div className="w-4 h-4 rounded-full bg-primary/15 flex items-center justify-center flex-shrink-0">
                                                                <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                                                            </div>
                                                            <span className="text-xs font-medium text-foreground/70 flex-1">{f}</span>
                                                            <CheckCircle className="w-3.5 h-3.5 text-primary/60" />
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                </motion.div>
                            </div>
                        </div>
                    </div>
                );
            })}
        </section>
    );
}

// ─────────────────────────────────────────────────────────────────
// Main export
// ─────────────────────────────────────────────────────────────────
export function Services({ services = [], variant = "v1", title, subtitle }) {
    if (!services || services.length === 0) return null;
    if (variant === "v2") return <ServicesV2 services={services} title={title} subtitle={subtitle} />;
    return <ServicesV1 services={services} title={title} subtitle={subtitle} />;
}
