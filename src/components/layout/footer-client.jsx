"use client";
import Link from "next/link";
import { Twitter, Github, Linkedin, Instagram, Youtube, ArrowRight } from "lucide-react";

function SocialLink({ url, icon: Icon }) {
    if (!url) return null;
    return (
        <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative w-10 h-10 flex items-center justify-center rounded-full bg-card border border-border/50 text-muted-foreground hover:border-primary/50 hover:text-primary transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/10"
        >
            <div className="absolute inset-0 rounded-full bg-primary/10 scale-50 opacity-0 group-hover:scale-100 group-hover:opacity-100 transition-all duration-300" />
            <Icon className="w-4 h-4 relative z-10" />
        </a>
    );
}

// ══════════════════════════════════════════════════════════════
// V1 — Premium 4-Column (With top edge glow & hover arrows)
// ══════════════════════════════════════════════════════════════
function FooterV1({ config, siteConfig }) {
    return (
        <footer className="relative bg-background pt-20 pb-10 overflow-hidden border-t border-border/20">
            {/* Top edge glowing accent */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-4/5 max-w-2xl h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent opacity-50" />
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-primary/5 blur-[100px] rounded-full pointer-events-none" />

            <div className="container mx-auto px-4 max-w-7xl relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8 mb-16">
                    {/* Col 1: Brand & About (Takes up 2 cols on lg) */}
                    <div className="lg:col-span-2">
                        <Link href="/" className="inline-block mb-6 group">
                            {siteConfig?.logoUrl ? (
                                <img src={siteConfig.logoUrl} alt={siteConfig.name} className="h-10 w-auto object-contain group-hover:opacity-80 transition-opacity" />
                            ) : (
                                <span className="text-2xl font-black tracking-tight text-foreground group-hover:text-primary transition-colors">{siteConfig?.name || "Acme Corp"}</span>
                            )}
                        </Link>
                        {config.description && (
                            <p className="text-muted-foreground text-sm /relaxed max-w-sm mb-8">
                                {config.description}
                            </p>
                        )}
                        <div className="flex flex-wrap gap-3">
                            <SocialLink url={config.twitterUrl} icon={Twitter} />
                            <SocialLink url={config.githubUrl} icon={Github} />
                            <SocialLink url={config.linkedinUrl} icon={Linkedin} />
                            <SocialLink url={config.instagramUrl} icon={Instagram} />
                            <SocialLink url={config.youtubeUrl} icon={Youtube} />
                        </div>
                    </div>

                    {/* Col 2: Links */}
                    <div className="lg:col-span-1">
                        <h4 className="font-bold text-foreground mb-6 uppercase tracking-wider text-xs">{config.column1Title}</h4>
                        <ul className="space-y-4">
                            {config.column1Links?.map((link, i) => (
                                <li key={i}>
                                    <Link href={link.url} className="group flex items-center text-sm font-medium text-muted-foreground hover:text-primary transition-colors duration-200">
                                        <ArrowRight className="w-3 h-3 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 mr-2 transition-all duration-300" />
                                        <span>{link.label}</span>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Col 3: Links */}
                    <div className="lg:col-span-1">
                        <h4 className="font-bold text-foreground mb-6 uppercase tracking-wider text-xs">{config.column2Title}</h4>
                        <ul className="space-y-4">
                            {config.column2Links?.map((link, i) => (
                                <li key={i}>
                                    <Link href={link.url} className="group flex items-center text-sm font-medium text-muted-foreground hover:text-primary transition-colors duration-200">
                                        <ArrowRight className="w-3 h-3 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 mr-2 transition-all duration-300" />
                                        <span>{link.label}</span>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="pt-8 border-t border-border/40 flex flex-col md:flex-row items-center justify-between gap-4">
                    <p className="text-xs font-medium text-muted-foreground/60">{config.copyrightText}</p>
                    <div className="flex gap-6">
                        <Link href="/privacy" className="text-xs font-medium text-muted-foreground hover:text-foreground transition-colors">Privacy Policy</Link>
                        <Link href="/terms" className="text-xs font-medium text-muted-foreground hover:text-foreground transition-colors">Terms of Service</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}

// ══════════════════════════════════════════════════════════════
// V2 — Ultra-Modern Massive Structured Card
// ══════════════════════════════════════════════════════════════
function FooterV2({ config, siteConfig }) {
    return (
        <footer className="relative bg-background pt-12 pb-6 px-4">
            <div className="container mx-auto max-w-7xl">
                {/* Main Card Wrapper */}
                <div className="relative rounded-[2.5rem] bg-card/60 backdrop-blur-xl border border-border/50 overflow-hidden px-8 py-16 md:px-16 md:py-20 shadow-2xl">

                    {/* Decorative Glowing Orbs inside the card */}
                    <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/10 blur-[140px] rounded-full pointer-events-none translate-x-1/3 -translate-y-1/3" />
                    <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-primary/5 blur-[100px] rounded-full pointer-events-none -translate-x-1/3 translate-y-1/3" />

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 relative z-10 w-full">

                        {/* Left Side: Massive Branding & Description */}
                        <div className="lg:col-span-6 flex flex-col items-start h-full">
                            <Link href="/" className="inline-flex items-center gap-4 mb-10 group">
                                {siteConfig?.logoUrl ? (
                                    <img src={siteConfig.logoUrl} alt={siteConfig.name} className="h-12 w-auto object-contain group-hover:scale-105 transition-transform duration-500" />
                                ) : (
                                    <>
                                        <div className="relative w-14 h-14 rounded-2xl bg-gradient-to-br from-primary to-primary/70 text-primary-foreground flex items-center justify-center text-2xl font-black shadow-lg shadow-primary/25 group-hover:-translate-y-1 transition-all duration-300">
                                            {siteConfig?.name?.charAt(0) || "A"}
                                            <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/20" />
                                        </div>
                                        <span className="text-3xl font-black tracking-tight text-foreground transition-opacity group-hover:opacity-90">{siteConfig?.name || "Acme Corp"}</span>
                                    </>
                                )}
                            </Link>

                            {/* Elevated Description */}
                            {config.description && (
                                <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-foreground/90 leading-[1.1] max-w-xl mb-12">
                                    {config.description}
                                </h2>
                            )}

                            {/* Socials pinned to bottom-left */}
                            <div className="flex gap-4 mt-auto">
                                <SocialLink url={config.twitterUrl} icon={Twitter} />
                                <SocialLink url={config.githubUrl} icon={Github} />
                                <SocialLink url={config.linkedinUrl} icon={Linkedin} />
                                <SocialLink url={config.instagramUrl} icon={Instagram} />
                                <SocialLink url={config.youtubeUrl} icon={Youtube} />
                            </div>
                        </div>

                        {/* Right Side: Clean Structured Links */}
                        <div className="lg:col-span-5 lg:col-start-8 flex flex-col h-full">
                            <div className="grid grid-cols-2 gap-8 mb-16 lg:mb-auto">
                                <div>
                                    <h4 className="font-bold text-foreground mb-8 text-sm tracking-[0.15em] uppercase border-b border-border/50 pb-4 inline-block">{config.column1Title}</h4>
                                    <ul className="space-y-5">
                                        {config.column1Links?.map((link, i) => (
                                            <li key={i}>
                                                <Link href={link.url} className="group relative text-base font-semibold text-muted-foreground hover:text-foreground transition-colors inline-block">
                                                    {link.label}
                                                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300 ease-out" />
                                                </Link>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                                <div>
                                    <h4 className="font-bold text-foreground mb-8 text-sm tracking-[0.15em] uppercase border-b border-border/50 pb-4 inline-block">{config.column2Title}</h4>
                                    <ul className="space-y-5">
                                        {config.column2Links?.map((link, i) => (
                                            <li key={i}>
                                                <Link href={link.url} className="group relative text-base font-semibold text-muted-foreground hover:text-foreground transition-colors inline-block">
                                                    {link.label}
                                                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300 ease-out" />
                                                </Link>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Bottom Line / Copyright inside the massive card */}
                    <div className="mt-20 pt-8 border-t border-border/40 flex flex-col md:flex-row items-center justify-between gap-6 relative z-10 w-full">
                        <p className="text-sm font-semibold tracking-wide text-muted-foreground/80">{config.copyrightText}</p>
                        <div className="flex gap-8">
                            <Link href="/privacy" className="text-sm font-semibold tracking-wide text-muted-foreground hover:text-foreground transition-colors">Privacy Policy</Link>
                            <Link href="/terms" className="text-sm font-semibold tracking-wide text-muted-foreground hover:text-foreground transition-colors">Terms of Service</Link>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}

// ── Main Export ──────────────────────────────────────────────
export function FooterClient({ config, siteConfig }) {
    if (!config) return null;
    if (config.variant === "v2") return <FooterV2 config={config} siteConfig={siteConfig} />;
    return <FooterV1 config={config} siteConfig={siteConfig} />;
}

