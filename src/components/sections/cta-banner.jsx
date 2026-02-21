"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

// ══════════════════════════════════════════════════════════════
// V1 — Centered floating card with background radial glow
// ══════════════════════════════════════════════════════════════
function CtaBannerV1({ title, subtitle, badge, primaryCta, primaryCtaLink, secondaryCta, secondaryCtaLink }) {
    return (
        <section className="relative py-24 bg-background px-4">
            <div className="container mx-auto max-w-5xl relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="relative rounded-3xl overflow-hidden border border-primary/20 bg-card/40 backdrop-blur-md px-6 py-16 md:py-20 text-center shadow-2xl shadow-primary/5"
                >
                    {/* Inner glowing orb */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-primary/20 blur-[120px] rounded-[100%] pointer-events-none" />

                    <div className="relative z-10 max-w-3xl mx-auto flex flex-col items-center">
                        {badge && (
                            <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-primary mb-6">
                                <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
                                {badge}
                            </span>
                        )}

                        <h2 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-foreground mb-6 leading-[1.1]">
                            {title}
                        </h2>

                        {subtitle && (
                            <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl leading-relaxed">
                                {subtitle}
                            </p>
                        )}

                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
                            {primaryCta && (
                                <Link
                                    href={primaryCtaLink || "/"}
                                    className="w-full sm:w-auto inline-flex h-12 items-center justify-center rounded-full bg-primary px-8 text-sm font-semibold text-primary-foreground transition-all hover:bg-primary/90 hover:scale-105 active:scale-95 shadow-lg shadow-primary/20"
                                >
                                    {primaryCta}
                                    <ArrowRight className="ml-2 w-4 h-4" />
                                </Link>
                            )}
                            {secondaryCta && (
                                <Link
                                    href={secondaryCtaLink || "/"}
                                    className="w-full sm:w-auto inline-flex h-12 items-center justify-center rounded-full border-2 border-primary/30 bg-background/50 backdrop-blur-sm px-8 text-sm font-semibold text-foreground transition-all hover:border-primary/60 hover:bg-primary/5 hover:scale-105 active:scale-95"
                                >
                                    {secondaryCta}
                                </Link>
                            )}
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}

// ══════════════════════════════════════════════════════════════
// V2 — Split layout (Left: Text, Right: Buttons)
// ══════════════════════════════════════════════════════════════
function CtaBannerV2({ title, subtitle, badge, primaryCta, primaryCtaLink, secondaryCta, secondaryCtaLink }) {
    return (
        <section className="relative py-20 bg-primary/5 border-y border-border/40 overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(hsl(var(--primary)/0.05)_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />

            <div className="container mx-auto px-4 max-w-6xl relative z-10">
                <div className="flex flex-col lg:flex-row items-center justify-between gap-10 lg:gap-16">
                    {/* Left: Content */}
                    <div className="flex-1 text-center lg:text-left">
                        {badge && (
                            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-primary mb-4">
                                <span className="h-px w-6 bg-primary" />
                                {badge}
                            </span>
                        )}
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-black tracking-tight text-foreground mb-4 leading-tight">
                            {title}
                        </h2>
                        {subtitle && (
                            <p className="text-lg text-muted-foreground max-w-2xl mx-auto lg:mx-0">
                                {subtitle}
                            </p>
                        )}
                    </div>

                    {/* Right: Buttons */}
                    <div className="flex-shrink-0 flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
                        {secondaryCta && (
                            <Link
                                href={secondaryCtaLink || "/"}
                                className="w-full sm:w-auto inline-flex h-12 items-center justify-center rounded-full border border-border bg-background px-8 text-sm font-semibold text-foreground transition-all hover:border-primary/40 hover:bg-card"
                            >
                                {secondaryCta}
                            </Link>
                        )}
                        {primaryCta && (
                            <Link
                                href={primaryCtaLink || "/"}
                                className="w-full sm:w-auto inline-flex h-12 items-center justify-center rounded-full bg-primary px-8 text-sm font-semibold text-primary-foreground transition-all hover:bg-primary/90 hover:scale-105 active:scale-95 shadow-[0_0_20px_hsl(var(--primary)/0.3)]"
                            >
                                {primaryCta}
                            </Link>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
}

// ── Main export ──────────────────────────────────────────────
export function CtaBanner({ variant = "v1", ...props }) {
    if (!props.title) return null; // title is required to show anything useful
    if (variant === "v2") return <CtaBannerV2 {...props} />;
    return <CtaBannerV1 {...props} />;
}
