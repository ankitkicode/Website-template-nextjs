"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { TrendingUp, Users, Zap, Globe, Star, Shield, BarChart, Layers } from "lucide-react";

const IconMap = { TrendingUp, Users, Zap, Globe, Star, Shield, BarChart, Layers };

// ── Animated counter ────────────────────────────────────────
function useCountUp(rawValue, isActive) {
    const [display, setDisplay] = useState("0");
    useEffect(() => {
        if (!isActive) return;
        const numeric = parseFloat(rawValue.replace(/[^0-9.]/g, ""));
        const suffix = rawValue.replace(/[0-9.]/g, "");
        if (!numeric) { setDisplay(rawValue); return; }

        const duration = 1600; // ms
        const steps = 50;
        const stepMs = duration / steps;
        let step = 0;
        const timer = setInterval(() => {
            step++;
            const ease = 1 - Math.pow(1 - step / steps, 3);
            const val = Math.round(ease * numeric);
            setDisplay(String(val) + suffix);
            if (step >= steps) { setDisplay(rawValue); clearInterval(timer); }
        }, stepMs);
        return () => clearInterval(timer);
    }, [isActive, rawValue]);
    return display;
}

// ══════════════════════════════════════════════════════════════
// V1 — Full-width impact strip  (inspired by Linear / Vercel)
// ══════════════════════════════════════════════════════════════
function StatsV1({ stats, title, subtitle, badge }) {
    return (
        <section className="relative overflow-hidden border-y border-border/40 bg-card/30 backdrop-blur-sm">
            {/* faint radial glow */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_50%,hsl(var(--primary)/0.05),transparent)] pointer-events-none" />

            <div className="container mx-auto px-4 max-w-6xl py-16 relative z-10">

                {/* Optional header */}
                {(title || badge) && (
                    <motion.div
                        initial={{ opacity: 0, y: 14 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="text-center mb-12"
                    >
                        {badge && (
                            <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/8 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-primary mb-3">
                                <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
                                {badge}
                            </span>
                        )}
                        {title && <h2 className="text-2xl md:text-3xl font-black tracking-tight text-foreground">{title}</h2>}
                        {subtitle && <p className="text-muted-foreground mt-2 text-sm max-w-lg mx-auto">{subtitle}</p>}
                    </motion.div>
                )}

                {/* Stat row */}
                <div className={`grid divide-y md:divide-y-0 md:divide-x divide-border/40 ${stats.length === 2 ? "grid-cols-1 md:grid-cols-2" :
                        stats.length === 3 ? "grid-cols-1 md:grid-cols-3" :
                            "grid-cols-2 md:grid-cols-4"
                    }`}>
                    {stats.map((stat, i) => {
                        const Icon = IconMap[stat.iconName] || Star;
                        const ref = useRef(null);
                        const inView = useInView(ref, { once: true, margin: "-30px" });
                        const value = useCountUp(stat.value, inView);

                        return (
                            <motion.div
                                key={stat._id || i}
                                ref={ref}
                                initial={{ opacity: 0, y: 20 }}
                                animate={inView ? { opacity: 1, y: 0 } : {}}
                                transition={{ duration: 0.55, delay: i * 0.1, ease: "easeOut" }}
                                className="flex flex-col items-center gap-3 px-6 py-10 text-center group hover:bg-primary/3 transition-colors duration-300"
                            >
                                {/* Icon circle */}
                                <div className="w-11 h-11 rounded-full border border-border/60 bg-background flex items-center justify-center mb-1 group-hover:border-primary/30 group-hover:bg-primary/8 transition-all duration-300">
                                    <Icon className="w-4.5 h-4.5 text-primary/70 group-hover:text-primary transition-colors duration-300" />
                                </div>

                                {/* Big number */}
                                <span className="text-4xl md:text-5xl font-black tabular-nums tracking-tight text-foreground leading-none">
                                    {value}
                                </span>

                                {/* Label + description */}
                                <div>
                                    <div className="text-sm font-semibold text-foreground/80">{stat.label}</div>
                                    {stat.description && (
                                        <div className="text-xs text-muted-foreground mt-0.5 leading-relaxed">{stat.description}</div>
                                    )}
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}

// ══════════════════════════════════════════════════════════════
// V2 — Bento metric cards (premium dashboard feel)
// ══════════════════════════════════════════════════════════════
function StatCardV2({ stat, delay = 0, index = 0 }) {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, margin: "-30px" });
    const Icon = IconMap[stat.iconName] || Star;
    const value = useCountUp(stat.value, inView);

    // Every first card spans 2 cols on desktop for a featured look
    const isFeatured = index === 0;

    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 22, scale: 0.97 }}
            animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
            transition={{ duration: 0.5, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
            className={`group relative rounded-2xl border border-border/50 bg-card/70 backdrop-blur-sm p-7 flex flex-col gap-4 overflow-hidden
                        hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 transition-all duration-400
                        ${isFeatured ? "md:col-span-2" : ""}`}
        >
            {/* Top shimmer line */}
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            {/* Header row */}
            <div className="flex items-start justify-between">
                <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/15 transition-colors duration-300">
                    <Icon className="w-4.5 h-4.5 text-primary" />
                </div>
                {/* Trend indicator (decorative) */}
                <div className="flex items-center gap-1 text-xs font-semibold text-primary/60 bg-primary/8 border border-primary/15 rounded-full px-2.5 py-1">
                    <TrendingUp className="w-3 h-3" />
                    ↑ Growing
                </div>
            </div>

            {/* Number */}
            <div className={`font-black tabular-nums tracking-tight text-foreground leading-none ${isFeatured ? "text-5xl md:text-6xl" : "text-4xl md:text-5xl"}`}>
                {value}
            </div>

            {/* Label + description */}
            <div>
                <div className="text-sm font-bold text-foreground/90">{stat.label}</div>
                {stat.description && <div className="text-xs text-muted-foreground mt-1 leading-relaxed">{stat.description}</div>}
            </div>

            {/* Animated fill bar */}
            <div className="h-0.5 w-full rounded-full bg-border/40 overflow-hidden mt-auto">
                <motion.div
                    className="h-full bg-primary/40 rounded-full"
                    initial={{ width: 0 }}
                    animate={inView ? { width: "100%" } : {}}
                    transition={{ duration: 1.5, delay: delay + 0.3, ease: "easeOut" }}
                />
            </div>
        </motion.div>
    );
}

function StatsV2({ stats, title, subtitle, badge }) {
    return (
        <section className="relative py-24 bg-background overflow-hidden">
            {/* Background decoration */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_0%,hsl(var(--primary)/0.06),transparent)] pointer-events-none" />
            <div className="absolute inset-0 bg-[radial-gradient(hsl(var(--muted-foreground)/0.04)_1px,transparent_1px)] [background-size:28px_28px] pointer-events-none" />

            <div className="container mx-auto px-4 max-w-6xl relative z-10">
                {/* Optional header */}
                <motion.div
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="mb-10"
                >
                    {badge && (
                        <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/8 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-primary mb-4">
                            <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
                            {badge}
                        </span>
                    )}
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                        <div>
                            {title && <h2 className="text-3xl md:text-4xl font-black tracking-tight text-foreground mb-1">{title}</h2>}
                            {subtitle && <p className="text-muted-foreground text-base">{subtitle}</p>}
                        </div>
                        <span className="text-xs text-muted-foreground font-medium whitespace-nowrap">{stats.length} metrics tracked</span>
                    </div>
                </motion.div>

                {/* Bento grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                    {stats.map((stat, i) => (
                        <StatCardV2 key={stat._id || i} stat={stat} delay={i * 0.08} index={i} />
                    ))}
                </div>
            </div>
        </section>
    );
}

// ── Main export ──────────────────────────────────────────────
export function Stats({ stats = [], variant = "v1", title = "", subtitle = "", badge = "" }) {
    if (!stats || stats.length === 0) return null;
    if (variant === "v2") return <StatsV2 stats={stats} title={title} subtitle={subtitle} badge={badge} />;
    return <StatsV1 stats={stats} title={title} subtitle={subtitle} badge={badge} />;
}
