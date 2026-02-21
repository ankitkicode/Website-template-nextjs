"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Plus } from "lucide-react";

// ── Single Accordion Item ────────────────────────────────────
function FaqItem({ faq, index, variant }) {
    const [open, setOpen] = useState(false);

    if (variant === "v2") {
        return (
            <motion.div
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-20px" }}
                transition={{ duration: 0.4, delay: index * 0.04 }}
                className={`group rounded-2xl border overflow-hidden transition-all duration-300 cursor-pointer
                    ${open
                        ? "border-primary/40 bg-gradient-to-br from-primary/5 via-card to-card shadow-lg shadow-primary/5"
                        : "border-border/50 bg-card/60 hover:border-primary/20 hover:bg-card"
                    }`}
                onClick={() => setOpen(!open)}
            >
                <div className="flex items-start justify-between gap-4 p-5">
                    <div className="flex items-start gap-3 flex-1 min-w-0">
                        {/* Index dot */}
                        <span className={`flex-shrink-0 mt-0.5 text-xs font-black tabular-nums transition-colors ${open ? "text-primary" : "text-muted-foreground/40"}`}>
                            {String(index + 1).padStart(2, "0")}
                        </span>
                        <span className={`font-semibold text-sm leading-snug transition-colors ${open ? "text-foreground" : "text-foreground/80"}`}>
                            {faq.question}
                        </span>
                    </div>
                    <div className={`flex-shrink-0 w-7 h-7 rounded-full border flex items-center justify-center transition-all duration-300
                        ${open ? "bg-primary border-primary text-primary-foreground rotate-45" : "border-border/60 text-muted-foreground bg-muted/30"}`}>
                        <Plus className="w-3.5 h-3.5" />
                    </div>
                </div>
                <AnimatePresence initial={false}>
                    {open && (
                        <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.28, ease: "easeInOut" }}
                            className="overflow-hidden"
                        >
                            <p className="px-5 pb-5 text-sm text-muted-foreground leading-relaxed pl-14">
                                {faq.answer}
                            </p>
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.div>
        );
    }

    // V1 — clean line style
    return (
        <motion.div
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-20px" }}
            transition={{ duration: 0.4, delay: index * 0.04 }}
            className="border-b border-border/30 last:border-0"
        >
            <button
                onClick={() => setOpen(!open)}
                className="w-full flex items-center justify-between gap-4 py-5 text-left group"
            >
                <div className="flex items-center gap-5 flex-1 min-w-0">
                    <span className={`text-xs font-black tabular-nums transition-colors flex-shrink-0 ${open ? "text-primary" : "text-primary/30"}`}>
                        {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className={`font-semibold text-base leading-snug transition-colors group-hover:text-primary ${open ? "text-primary" : "text-foreground"}`}>
                        {faq.question}
                    </span>
                </div>
                <ChevronDown className={`w-4 h-4 text-muted-foreground flex-shrink-0 transition-transform duration-300 ${open ? "rotate-180 text-primary" : "group-hover:text-foreground"}`} />
            </button>
            <AnimatePresence initial={false}>
                {open && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: "easeInOut" }}
                        className="overflow-hidden"
                    >
                        <p className="pb-6 pl-12 text-muted-foreground text-[0.9rem] leading-relaxed">
                            {faq.answer}
                        </p>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
}

// ── Section header (shared) ──────────────────────────────────
function SectionHeader({ badge, title, subtitle, center = true }) {
    if (!badge && !title && !subtitle) return null;
    return (
        <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className={`mb-14 ${center ? "text-center max-w-2xl mx-auto" : ""}`}
        >
            {badge && (
                <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/8 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-primary mb-4">
                    <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
                    {badge}
                </span>
            )}
            {title && <h2 className="text-3xl md:text-4xl font-black tracking-tight text-foreground mb-3">{title}</h2>}
            {subtitle && <p className="text-muted-foreground text-lg leading-relaxed">{subtitle}</p>}
        </motion.div>
    );
}

// ══════════════════════════════════════════════════════════════
// V1 — Full-width numbered list inside a clean floating card
// ══════════════════════════════════════════════════════════════
function FaqV1({ faqs, title, subtitle, badge }) {
    return (
        <section className="relative py-24 bg-background overflow-hidden">
            {/* Background */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_50%_0%,hsl(var(--primary)/0.05),transparent)] pointer-events-none" />

            <div className="container mx-auto px-4 max-w-3xl relative z-10">
                <SectionHeader badge={badge} title={title} subtitle={subtitle} center />

                {/* Floating card */}
                <div className="relative rounded-3xl border border-border/40 bg-card/60 backdrop-blur-sm shadow-xl shadow-black/5 overflow-hidden">
                    {/* Top accent line */}
                    <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />

                    <div className="p-6 md:p-10">
                        {faqs.map((faq, i) => (
                            <FaqItem key={faq._id || i} faq={faq} index={i} variant="v1" />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

// ══════════════════════════════════════════════════════════════
// V2 — Two-column card grid  
// ══════════════════════════════════════════════════════════════
function FaqV2({ faqs, title, subtitle, badge }) {
    const left = faqs.filter((_, i) => i % 2 === 0);
    const right = faqs.filter((_, i) => i % 2 !== 0);

    return (
        <section className="relative py-24 bg-background overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_0%,hsl(var(--primary)/0.06),transparent)] pointer-events-none" />
            <div className="absolute inset-0 bg-[radial-gradient(hsl(var(--muted-foreground)/0.04)_1px,transparent_1px)] [background-size:28px_28px] pointer-events-none" />

            <div className="container mx-auto px-4 max-w-6xl relative z-10">
                <SectionHeader badge={badge} title={title} subtitle={subtitle} center />

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                    <div className="space-y-4">
                        {left.map((faq, i) => (
                            <FaqItem key={faq._id || i} faq={faq} index={i * 2} variant="v2" />
                        ))}
                    </div>
                    <div className="space-y-4">
                        {right.map((faq, i) => (
                            <FaqItem key={faq._id || i} faq={faq} index={i * 2 + 1} variant="v2" />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

// ── Main export ──────────────────────────────────────────────
export function Faq({ faqs = [], variant = "v1", title = "", subtitle = "", badge = "" }) {
    if (!faqs || faqs.length === 0) return null;
    if (variant === "v2") return <FaqV2 faqs={faqs} title={title} subtitle={subtitle} badge={badge} />;
    return <FaqV1 faqs={faqs} title={title} subtitle={subtitle} badge={badge} />;
}
