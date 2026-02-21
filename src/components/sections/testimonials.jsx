"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";

// ── Star rating row ──────────────────────────────────────────
function StarRating({ rating = 5 }) {
    return (
        <div className="flex items-center gap-0.5">
            {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className={`w-3.5 h-3.5 ${i < rating ? "fill-primary text-primary" : "text-border"}`} />
            ))}
        </div>
    );
}

// ── Avatar ───────────────────────────────────────────────────
function Avatar({ name, avatarUrl, size = "md" }) {
    const sizes = { sm: "w-8 h-8 text-xs", md: "w-11 h-11 text-sm", lg: "w-14 h-14 text-base" };
    const initials = name?.split(" ").map(w => w[0]).join("").slice(0, 2).toUpperCase();
    if (avatarUrl) {
        return <img src={avatarUrl} alt={name} className={`${sizes[size]} rounded-full object-cover border border-border/50 flex-shrink-0`} />;
    }
    return (
        <div className={`${sizes[size]} rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center font-bold text-primary flex-shrink-0`}>
            {initials}
        </div>
    );
}

// ── Single testimonial card ──────────────────────────────────
function TestimonialCard({ t }) {
    return (
        <div className="group relative flex-shrink-0 w-[320px] md:w-[380px] rounded-2xl border border-border/50 bg-card/70 backdrop-blur-sm p-6 mx-3 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300">
            {/* Shimmer top */}
            <div className="absolute top-0 left-4 right-4 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            {/* Quote */}
            <Quote className="w-7 h-7 text-primary/15 mb-3 -scale-x-100" />

            {/* Stars */}
            <StarRating rating={t.rating} />

            {/* Content */}
            <p className="text-foreground/80 text-sm leading-relaxed mt-3 mb-5 line-clamp-4">
                "{t.content}"
            </p>

            {/* Author */}
            <div className="flex items-center gap-3 pt-4 border-t border-border/40">
                <Avatar name={t.name} avatarUrl={t.avatarUrl} size="md" />
                <div className="min-w-0">
                    <div className="text-sm font-bold text-foreground truncate">{t.name}</div>
                    {(t.role || t.company) && (
                        <div className="text-xs text-muted-foreground truncate">
                            {t.role}{t.role && t.company ? " · " : ""}{t.company}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

// ══════════════════════════════════════════════════════════════
// V1 — Infinite horizontal auto-slider (dual row marquee)
// ══════════════════════════════════════════════════════════════
function TestimonialsV1({ testimonials, title, subtitle, badge }) {
    // Duplicate for seamless infinite loop
    const row1 = [...testimonials, ...testimonials, ...testimonials];
    const row2 = [...testimonials].reverse();
    const row2Loop = [...row2, ...row2, ...row2];

    return (
        <section className="relative py-24 bg-background overflow-hidden">
            {/* Background */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_0%,hsl(var(--primary)/0.06),transparent)] pointer-events-none" />
            <div className="absolute inset-0 bg-[radial-gradient(hsl(var(--muted-foreground)/0.04)_1px,transparent_1px)] [background-size:28px_28px] pointer-events-none" />

            {/* Header */}
            <div className="container mx-auto px-4 max-w-6xl relative z-10 mb-14 text-center">
                {badge && (
                    <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/8 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-primary mb-4">
                        <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
                        {badge}
                    </span>
                )}
                {title && <h2 className="text-3xl md:text-4xl font-black tracking-tight text-foreground mb-3">{title}</h2>}
                {subtitle && <p className="text-muted-foreground text-lg">{subtitle}</p>}
            </div>

            {/* Left + Right fade masks */}
            <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
            <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />

            {/* Row 1 — slides LEFT */}
            <div className="flex overflow-hidden mb-4 group/row1">
                <div
                    className="flex"
                    style={{
                        animation: "marquee-left 40s linear infinite",
                        animationPlayState: "running",
                    }}
                    onMouseEnter={e => (e.currentTarget.style.animationPlayState = "paused")}
                    onMouseLeave={e => (e.currentTarget.style.animationPlayState = "running")}
                >
                    {row1.map((t, i) => <TestimonialCard key={`r1-${i}`} t={t} />)}
                </div>
            </div>

            {/* Row 2 — slides RIGHT */}
            <div className="flex overflow-hidden group/row2">
                <div
                    className="flex"
                    style={{
                        animation: "marquee-right 45s linear infinite",
                        animationPlayState: "running",
                    }}
                    onMouseEnter={e => (e.currentTarget.style.animationPlayState = "paused")}
                    onMouseLeave={e => (e.currentTarget.style.animationPlayState = "running")}
                >
                    {row2Loop.map((t, i) => <TestimonialCard key={`r2-${i}`} t={t} />)}
                </div>
            </div>

            {/* CSS keyframes injected inline */}
            <style>{`
                @keyframes marquee-left {
                    0%   { transform: translateX(0); }
                    100% { transform: translateX(-33.333%); }
                }
                @keyframes marquee-right {
                    0%   { transform: translateX(-33.333%); }
                    100% { transform: translateX(0); }
                }
            `}</style>
        </section>
    );
}

// ══════════════════════════════════════════════════════════════
// V2 — Large featured carousel with side list
// ══════════════════════════════════════════════════════════════
function TestimonialsV2({ testimonials, title, subtitle, badge }) {
    const [active, setActive] = useState(0);
    const current = testimonials[active];
    const prev = () => setActive(i => (i - 1 + testimonials.length) % testimonials.length);
    const next = () => setActive(i => (i + 1) % testimonials.length);

    if (!current) return null;

    return (
        <section className="relative py-24 bg-background overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_50%_50%,hsl(var(--primary)/0.05),transparent)] pointer-events-none" />

            <div className="container mx-auto px-4 max-w-6xl relative z-10">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="mb-12"
                >
                    {badge && (
                        <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/8 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-primary mb-4">
                            <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
                            {badge}
                        </span>
                    )}
                    {title && <h2 className="text-3xl md:text-4xl font-black tracking-tight text-foreground mb-2">{title}</h2>}
                    {subtitle && <p className="text-muted-foreground text-base">{subtitle}</p>}
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* ── Left: Featured ── */}
                    <div className="lg:col-span-2">
                        <motion.div
                            key={active}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.4, ease: "easeOut" }}
                            className="relative h-full rounded-2xl border border-border/50 bg-card/80 backdrop-blur-sm p-8 md:p-10 flex flex-col"
                        >
                            {/* Big quote mark */}
                            <Quote className="absolute top-6 right-8 w-20 h-20 text-primary/5 -scale-x-100" />

                            <StarRating rating={current.rating} />

                            <p className="text-foreground text-xl md:text-2xl font-medium leading-relaxed mt-6 mb-8 flex-1">
                                "{current.content}"
                            </p>

                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-4">
                                    <Avatar name={current.name} avatarUrl={current.avatarUrl} size="lg" />
                                    <div>
                                        <div className="font-bold text-foreground">{current.name}</div>
                                        {(current.role || current.company) && (
                                            <div className="text-sm text-muted-foreground mt-0.5">
                                                {current.role}{current.role && current.company ? " · " : ""}{current.company}
                                            </div>
                                        )}
                                    </div>
                                </div>

                                {/* Nav arrows */}
                                <div className="flex items-center gap-2">
                                    <button onClick={prev} className="w-9 h-9 rounded-full border border-border/60 bg-background flex items-center justify-center hover:border-primary/40 hover:bg-primary/5 transition-all duration-200">
                                        <ChevronLeft className="w-4 h-4 text-foreground/60" />
                                    </button>
                                    <button onClick={next} className="w-9 h-9 rounded-full border border-border/60 bg-background flex items-center justify-center hover:border-primary/40 hover:bg-primary/5 transition-all duration-200">
                                        <ChevronRight className="w-4 h-4 text-foreground/60" />
                                    </button>
                                </div>
                            </div>

                            {/* Dot indicators */}
                            <div className="flex items-center gap-1.5 mt-6">
                                {testimonials.map((_, i) => (
                                    <button
                                        key={i}
                                        onClick={() => setActive(i)}
                                        className={`rounded-full transition-all duration-300 ${i === active ? "w-5 h-1.5 bg-primary" : "w-1.5 h-1.5 bg-border hover:bg-muted-foreground"
                                            }`}
                                    />
                                ))}
                            </div>
                        </motion.div>
                    </div>

                    {/* ── Right: Sidebar list ── */}
                    <div className="flex flex-col gap-3">
                        {testimonials.map((t, i) => (
                            <button
                                key={t._id || i}
                                onClick={() => setActive(i)}
                                className={`text-left rounded-xl border p-4 transition-all duration-300 ${i === active
                                    ? "border-primary/40 bg-primary/5 shadow-sm"
                                    : "border-border/40 bg-card/40 hover:border-border hover:bg-card/60"
                                    }`}
                            >
                                <div className="flex items-center gap-3 mb-2">
                                    <Avatar name={t.name} avatarUrl={t.avatarUrl} size="sm" />
                                    <div className="min-w-0 flex-1">
                                        <div className="text-sm font-semibold text-foreground truncate">{t.name}</div>
                                        {t.company && <div className="text-xs text-muted-foreground truncate">{t.company}</div>}
                                    </div>
                                    <StarRating rating={t.rating} />
                                </div>
                                <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">"{t.content}"</p>
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

// ── Main export ──────────────────────────────────────────────
export function Testimonials({ testimonials = [], variant = "v1", title = "", subtitle = "", badge = "" }) {
    if (!testimonials || testimonials.length === 0) return null;
    if (variant === "v2") return <TestimonialsV2 testimonials={testimonials} title={title} subtitle={subtitle} badge={badge} />;
    return <TestimonialsV1 testimonials={testimonials} title={title} subtitle={subtitle} badge={badge} />;
}
