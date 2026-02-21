"use client";

import { motion } from "framer-motion";

// ── Brand color palette (cycles through, CSS vars only) ──────
const BRAND_ACCENTS = [
    { bg: "hsl(var(--primary)/0.10)", border: "hsl(var(--primary)/0.25)", text: "hsl(var(--primary))" },
    { bg: "hsl(190 80% 50% / 0.10)", border: "hsl(190 80% 50% / 0.25)", text: "hsl(190 80% 40%)" },
    { bg: "hsl(280 70% 60% / 0.10)", border: "hsl(280 70% 60% / 0.25)", text: "hsl(280 70% 50%)" },
    { bg: "hsl(340 80% 55% / 0.10)", border: "hsl(340 80% 55% / 0.25)", text: "hsl(340 80% 45%)" },
    { bg: "hsl(45 90% 55% / 0.10)", border: "hsl(45 90% 55% / 0.25)", text: "hsl(45 90% 40%)" },
    { bg: "hsl(150 60% 45% / 0.10)", border: "hsl(150 60% 45% / 0.25)", text: "hsl(150 60% 35%)" },
];

// ── Brand card (shared, used in both variants) ───────────────
function BrandCard({ brand, index, size = "sm" }) {
    const accent = BRAND_ACCENTS[index % BRAND_ACCENTS.length];
    const initial = brand.name?.charAt(0)?.toUpperCase() ?? "?";
    const isLarge = size === "lg";

    const inner = (
        <div
            className={`group relative flex items-center gap-3 flex-shrink-0 rounded-2xl border bg-card/70 backdrop-blur-sm overflow-hidden
                        hover:shadow-lg transition-all duration-350 cursor-default
                        ${isLarge ? "px-6 py-4" : "px-4 py-3"}`}
            style={{ borderColor: accent.border }}
        >
            {/* Background shimmer on hover */}
            <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-400"
                style={{ background: `radial-gradient(ellipse at 30% 50%, ${accent.bg}, transparent 70%)` }}
            />

            {/* Avatar or Logo */}
            {brand.logoUrl ? (
                <img
                    src={brand.logoUrl}
                    alt={brand.name}
                    className={`${isLarge ? "h-9 w-9" : "h-7 w-7"} rounded-xl object-contain flex-shrink-0 relative z-10
                                grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-400`}
                    onError={e => { e.target.style.display = "none"; }}
                />
            ) : (
                <div
                    className={`${isLarge ? "w-9 h-9 text-sm" : "w-7 h-7 text-xs"} rounded-xl flex items-center justify-center font-black flex-shrink-0 relative z-10 transition-all duration-300`}
                    style={{ background: accent.bg, color: accent.text, border: `1px solid ${accent.border}` }}
                >
                    {initial}
                </div>
            )}

            {/* Name + optional tagline */}
            <div className="relative z-10 min-w-0">
                <div className={`font-bold text-foreground/70 group-hover:text-foreground transition-colors duration-300 whitespace-nowrap
                                ${isLarge ? "text-base" : "text-sm"}`}>
                    {brand.name}
                </div>
                {isLarge && brand.websiteUrl && (
                    <div className="text-xs text-muted-foreground truncate max-w-[120px]">
                        {brand.websiteUrl.replace(/https?:\/\//, "")}
                    </div>
                )}
            </div>

            {/* Top accent line */}
            <div
                className="absolute top-0 left-0 right-0 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-400"
                style={{ background: `linear-gradient(90deg, transparent, ${accent.text}, transparent)` }}
            />
        </div>
    );

    if (brand.websiteUrl) {
        return (
            <a href={brand.websiteUrl} target="_blank" rel="noopener noreferrer" className="flex-shrink-0">
                {inner}
            </a>
        );
    }
    return <div className="flex-shrink-0">{inner}</div>;
}

// ── Section header ───────────────────────────────────────────
function SectionHeader({ badge, title, subtitle }) {
    if (!badge && !title && !subtitle) return null;
    return (
        <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
        >
            {badge && (
                <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/8 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-primary mb-4">
                    <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
                    {badge}
                </span>
            )}
            {title && (
                <h2 className="text-2xl md:text-3xl font-black tracking-tight text-foreground mb-2">
                    {title}
                </h2>
            )}
            {subtitle && (
                <p className="text-muted-foreground text-base max-w-xl mx-auto leading-relaxed">{subtitle}</p>
            )}
        </motion.div>
    );
}

// ══════════════════════════════════════════════════════════════
// V1 — Infinite dual-row premium marquee
// ══════════════════════════════════════════════════════════════
function BrandsV1({ brands, title, subtitle, badge }) {
    // Triple for seamless loop, keep per-brand index consistent
    const makeRow = (list) => [...list, ...list, ...list];
    const row1 = makeRow(brands);
    const row2 = makeRow([...brands].reverse());

    return (
        <section className="relative py-20 bg-background overflow-hidden">
            {/* Ambient glow */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_50%,hsl(var(--primary)/0.04),transparent)] pointer-events-none" />
            {/* Dot grid */}
            <div className="absolute inset-0 bg-[radial-gradient(hsl(var(--muted-foreground)/0.04)_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />

            <div className="relative z-10">
                {(badge || title || subtitle) && (
                    <div className="container mx-auto px-4 max-w-4xl">
                        <SectionHeader badge={badge} title={title} subtitle={subtitle} />
                    </div>
                )}

                {/* Left/right fade */}
                <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
                <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />

                {/* Row 1 → LEFT */}
                <div className="flex overflow-hidden mb-3">
                    <div
                        className="flex gap-3 py-1"
                        style={{ animation: "brands-ltr 32s linear infinite" }}
                        onMouseEnter={e => (e.currentTarget.style.animationPlayState = "paused")}
                        onMouseLeave={e => (e.currentTarget.style.animationPlayState = "running")}
                    >
                        {row1.map((b, i) => (
                            <BrandCard key={`r1-${i}`} brand={b} index={b._origIndex ?? i % brands.length} size="sm" />
                        ))}
                    </div>
                </div>

                {/* Row 2 → RIGHT */}
                <div className="flex overflow-hidden">
                    <div
                        className="flex gap-3 py-1"
                        style={{ animation: "brands-rtl 38s linear infinite" }}
                        onMouseEnter={e => (e.currentTarget.style.animationPlayState = "paused")}
                        onMouseLeave={e => (e.currentTarget.style.animationPlayState = "running")}
                    >
                        {row2.map((b, i) => (
                            <BrandCard key={`r2-${i}`} brand={b} index={(brands.length - 1 - (i % brands.length))} size="sm" />
                        ))}
                    </div>
                </div>
            </div>

            <style>{`
                @keyframes brands-ltr {
                    0%   { transform: translateX(0); }
                    100% { transform: translateX(-33.333%); }
                }
                @keyframes brands-rtl {
                    0%   { transform: translateX(-33.333%); }
                    100% { transform: translateX(0); }
                }
            `}</style>
        </section>
    );
}

// ══════════════════════════════════════════════════════════════
// V2 — Bento grid with framer-motion stagger
// ══════════════════════════════════════════════════════════════
function BrandsV2({ brands, title, subtitle, badge }) {
    return (
        <section className="relative py-20 bg-background overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_50%_0%,hsl(var(--primary)/0.05),transparent)] pointer-events-none" />
            <div className="absolute inset-0 bg-[radial-gradient(hsl(var(--muted-foreground)/0.04)_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />

            <div className="container mx-auto px-4 max-w-5xl relative z-10">
                <SectionHeader badge={badge} title={title} subtitle={subtitle} />

                <div className="flex flex-wrap items-center justify-center gap-3">
                    {brands.map((brand, i) => (
                        <motion.div
                            key={brand._id || i}
                            initial={{ opacity: 0, scale: 0.88, y: 12 }}
                            whileInView={{ opacity: 1, scale: 1, y: 0 }}
                            viewport={{ once: true, margin: "-20px" }}
                            transition={{ duration: 0.4, delay: i * 0.05, ease: [0.21, 0.47, 0.32, 0.98] }}
                        >
                            <BrandCard brand={brand} index={i} size="lg" />
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

// ── Main export ──────────────────────────────────────────────
export function Brands({ brands = [], variant = "v1", title = "", subtitle = "", badge = "" }) {
    if (!brands || brands.length === 0) return null;
    if (variant === "v2") return <BrandsV2 brands={brands} title={title} subtitle={subtitle} badge={badge} />;
    return <BrandsV1 brands={brands} title={title} subtitle={subtitle} badge={badge} />;
}
