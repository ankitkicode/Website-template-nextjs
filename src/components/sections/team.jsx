"use client";

import { motion } from "framer-motion";
import { Twitter, Linkedin, Github } from "lucide-react";

// ── Shared Header ────────────────────────────────────────────
function SectionHeader({ badge, title, subtitle }) {
    if (!badge && !title && !subtitle) return null;
    return (
        <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
        >
            {badge && (
                <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/8 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-primary mb-4">
                    <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
                    {badge}
                </span>
            )}
            {title && <h2 className="text-3xl md:text-4xl lg:text-5xl font-black tracking-tight text-foreground mb-4">{title}</h2>}
            {subtitle && <p className="text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed">{subtitle}</p>}
        </motion.div>
    );
}

// ── Shared Social Links ──────────────────────────────────────
function SocialLinks({ t }) {
    if (!t.twitterUrl && !t.linkedinUrl && !t.githubUrl) return null;
    return (
        <div className="flex items-center gap-3">
            {t.twitterUrl && (
                <a href={t.twitterUrl} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                    <Twitter className="w-4 h-4" />
                </a>
            )}
            {t.linkedinUrl && (
                <a href={t.linkedinUrl} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                    <Linkedin className="w-4 h-4" />
                </a>
            )}
            {t.githubUrl && (
                <a href={t.githubUrl} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                    <Github className="w-4 h-4" />
                </a>
            )}
        </div>
    );
}

// ══════════════════════════════════════════════════════════════
// V1 — Cinematic Poster Cards (Image as background, text overlay)
// ══════════════════════════════════════════════════════════════
function TeamCardV1({ t, index }) {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 30 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.7, delay: index * 0.1, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="group relative flex flex-col justify-end aspect-[3/4] sm:aspect-[4/5] overflow-hidden rounded-[2rem] bg-card/10 border border-white/10 shadow-lg hover:shadow-primary/20 hover:border-primary/40 transition-all duration-500 cursor-default"
        >
            {/* Background Image */}
            <div className="absolute inset-0 z-0 bg-muted">
                {t.avatarUrl ? (
                    <img
                        src={t.avatarUrl}
                        alt={t.name}
                        className="w-full h-full object-cover scale-100 group-hover:scale-105 opacity-80 group-hover:opacity-100 transition-all duration-700 ease-out grayscale group-hover:grayscale-0"
                    />
                ) : (
                    <div className="w-full h-full flex items-center justify-center bg-primary/20 text-primary/50 text-8xl font-black">
                        {t.name.charAt(0)}
                    </div>
                )}
            </div>

            {/* Dark vignette / Gradient Overlay (Always visible at bottom, stronger on hover) */}
            <div className="absolute inset-0 z-10 bg-gradient-to-t from-black/95 via-black/40 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-500" />
            {/* Subtle primary tint */}
            <div className="absolute inset-0 z-10 bg-primary/20 mix-blend-overlay opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            {/* Content Container (Overlay on top of image) */}
            <div className="relative z-20 p-6 sm:p-8 flex flex-col justify-end h-full translate-y-4 group-hover:translate-y-0 transition-transform duration-500 ease-out">
                {/* Accent Line */}
                <div className="w-8 h-1 bg-primary rounded-full mb-4 opacity-0 group-hover:opacity-100 group-hover:w-12 transition-all duration-500 delay-100" />

                <h3 className="text-2xl sm:text-3xl font-black text-white mb-1 drop-shadow-md">
                    {t.name}
                </h3>
                {t.role && (
                    <p className="text-sm font-bold tracking-widest text-primary/90 uppercase mb-3 drop-shadow-sm">
                        {t.role}
                    </p>
                )}

                {/* Bio expands on hover */}
                <div className="grid grid-rows-[0fr] group-hover:grid-rows-[1fr] transition-[grid-template-rows] duration-500 ease-in-out">
                    <div className="overflow-hidden">
                        {t.bio && (
                            <p className="text-sm text-white/80 line-clamp-3 leading-relaxed mb-5 mt-1">
                                {t.bio}
                            </p>
                        )}
                        <div className="flex items-center gap-3">
                            {t.twitterUrl && (
                                <a href={t.twitterUrl} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white hover:bg-primary hover:text-primary-foreground hover:scale-110 transition-all duration-300">
                                    <Twitter className="w-4 h-4" />
                                </a>
                            )}
                            {t.linkedinUrl && (
                                <a href={t.linkedinUrl} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white hover:bg-primary hover:text-primary-foreground hover:scale-110 transition-all duration-300">
                                    <Linkedin className="w-4 h-4" />
                                </a>
                            )}
                            {t.githubUrl && (
                                <a href={t.githubUrl} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white hover:bg-primary hover:text-primary-foreground hover:scale-110 transition-all duration-300">
                                    <Github className="w-4 h-4" />
                                </a>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </motion.div>
    );
}

function TeamV1({ team, title, subtitle, badge }) {
    return (
        <section className="relative py-24 bg-background overflow-hidden border-t border-border/30">
            {/* Ambient gradients */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[1000px] h-[500px] bg-[radial-gradient(ellipse_50%_50%_at_50%_0%,hsl(var(--primary)/0.06),transparent)] pointer-events-none" />

            <div className="container mx-auto px-4 max-w-7xl relative z-10">
                <SectionHeader badge={badge} title={title} subtitle={subtitle} />

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 pt-8">
                    {team.map((t, i) => (
                        <TeamCardV1 key={t._id || i} t={t} index={i} />
                    ))}
                </div>
            </div>
        </section>
    );
}

// ══════════════════════════════════════════════════════════════
// V2 — Ultra-premium Horizontal Bento List
// ══════════════════════════════════════════════════════════════
function TeamV2({ team, title, subtitle, badge }) {
    return (
        <section className="relative py-24 bg-background overflow-hidden border-t border-border/30">
            {/* Ambient subtle glow top-left */}
            <div className="absolute top-0 left-0 w-full h-[500px] bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,hsl(var(--primary)/0.04),transparent)] pointer-events-none" />

            <div className="container mx-auto px-4 max-w-5xl relative z-10">
                <SectionHeader badge={badge} title={title} subtitle={subtitle} />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-8">
                    {team.map((t, i) => (
                        <motion.div
                            key={t._id || i}
                            initial={{ opacity: 0, scale: 0.95, y: 15 }}
                            whileInView={{ opacity: 1, scale: 1, y: 0 }}
                            viewport={{ once: true, margin: "-20px" }}
                            transition={{ duration: 0.5, delay: i * 0.08, ease: "easeOut" }}
                            className="group relative flex flex-col sm:flex-row sm:items-center gap-6 p-6 md:p-8 rounded-3xl border border-border/50 bg-card/40 backdrop-blur-sm overflow-hidden hover:bg-card/80 hover:shadow-xl hover:shadow-primary/5 hover:border-primary/30 transition-all duration-400"
                        >
                            {/* Hover highlight sweep */}
                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out pointer-events-none" />

                            {/* Avatar */}
                            <div className="relative w-24 h-24 sm:w-28 sm:h-28 flex-shrink-0 rounded-2xl overflow-hidden border shadow-sm group-hover:shadow-md transition-all duration-400 border-border/60 group-hover:border-primary/40">
                                {t.avatarUrl ? (
                                    <img
                                        src={t.avatarUrl}
                                        alt={t.name}
                                        className="w-full h-full object-cover grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700"
                                    />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center bg-primary/10 text-primary text-4xl font-black group-hover:bg-primary/20 transition-colors">
                                        {t.name.charAt(0)}
                                    </div>
                                )}
                            </div>

                            {/* Info */}
                            <div className="flex-1 min-w-0 flex flex-col justify-center">
                                <h3 className="text-2xl font-black tracking-tight text-foreground group-hover:text-primary transition-colors duration-300">
                                    {t.name}
                                </h3>
                                {t.role && (
                                    <div className="inline-flex mt-1 mb-3">
                                        <span className="text-xs font-bold uppercase tracking-wider text-primary/80 bg-primary/10 px-3 py-1 rounded-full">
                                            {t.role}
                                        </span>
                                    </div>
                                )}
                                {t.bio && (
                                    <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed mb-4">
                                        {t.bio}
                                    </p>
                                )}

                                {/* Socials pinned to bottom */}
                                <div className="mt-auto pt-2">
                                    <SocialLinks t={t} />
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

// ── Main export ──────────────────────────────────────────────
export function Team({ team = [], variant = "v1", title = "", subtitle = "", badge = "" }) {
    if (!team || team.length === 0) return null;
    if (variant === "v2") return <TeamV2 team={team} title={title} subtitle={subtitle} badge={badge} />;
    return <TeamV1 team={team} title={title} subtitle={subtitle} badge={badge} />;
}
