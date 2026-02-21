"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export function Hero({ variant = "v1", heading, subheading, ctaText, ctaLink }) {
    // ------------------------------------
    // Variant 2: Modern 50/50 Split (Premium SaaS)
    // ------------------------------------
    if (variant === "v2") {
        return (
            <section className="relative overflow-hidden bg-background pt-24 pb-32 md:pt-40 md:pb-40 flex items-center min-h-[90vh]">
                {/* Subtle Grid Background */}
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>

                {/* Glowing Orbs for Depth */}
                <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px] -z-10 pointer-events-none mix-blend-screen" />
                <div className="absolute bottom-[-20%] left-[-10%] w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[150px] -z-10 pointer-events-none mix-blend-screen" />

                <div className="container mx-auto px-4 sm:px-8 relative z-10 w-full max-w-7xl">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        {/* Text Content */}
                        <div className="flex flex-col space-y-8 max-w-2xl text-left">
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5 }}
                            >
                                <span className="inline-flex items-center rounded-full px-3 py-1 text-sm font-medium text-primary ring-1 ring-inset ring-primary/20 bg-primary/10 mb-4 backdrop-blur-md">
                                    ✨ New Features Available
                                </span>
                            </motion.div>

                            <motion.h1
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: 0.1 }}
                                className="text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.05]"
                            >
                                <span className="block text-foreground">{heading || "Elevate Your"}</span>
                                <span className="block text-transparent bg-clip-text bg-gradient-to-br from-primary via-blue-500 to-purple-600 pb-2">Digital Presence</span>
                            </motion.h1>

                            <motion.p
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: 0.2 }}
                                className="text-lg md:text-xl text-muted-foreground leading-relaxed"
                            >
                                {subheading || "Modern, scalable, and fully dynamic platform to accelerate your business growth. Built for speed and superior aesthetics."}
                            </motion.p>

                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: 0.3 }}
                                className="flex flex-col sm:flex-row gap-4 pt-4"
                            >
                                <Button size="lg" asChild className="h-14 px-8 text-lg rounded-full shadow-[0_0_30px_rgba(var(--primary),0.3)] hover:shadow-[0_0_40px_rgba(var(--primary),0.5)] transition-all duration-300 hover:-translate-y-1">
                                    <Link href={ctaLink || "/contact"}>{ctaText || "Get Started"}</Link>
                                </Button>
                                <Button size="lg" variant="outline" asChild className="h-14 px-8 text-lg rounded-full backdrop-blur-md bg-background/50 hover:bg-muted/50 border-border/50 transition-all duration-300">
                                    <Link href="/services">View Services</Link>
                                </Button>
                            </motion.div>

                            {/* Trust badges */}
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ duration: 1, delay: 0.8 }}
                                className="pt-8 flex items-center gap-6 text-sm text-muted-foreground font-medium"
                            >
                                <div className="flex -space-x-3">
                                    {[1, 2, 3, 4].map((i) => (
                                        <div key={i} className="w-8 h-8 rounded-full border-2 border-background bg-muted flex items-center justify-center overflow-hidden">
                                            <img src={`https://i.pravatar.cc/100?img=${i + 10}`} alt="user" className="w-full h-full object-cover" />
                                        </div>
                                    ))}
                                </div>
                                <div>Trusted by over <span className="text-foreground font-bold">2,000+</span> teams</div>
                            </motion.div>
                        </div>

                        {/* Animated Dashboard Graphic */}
                        <motion.div
                            initial={{ opacity: 0, x: 40 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8, delay: 0.4 }}
                            className="relative lg:h-[600px] hidden md:flex items-center justify-center w-full perspective-1000"
                        >
                            {/* Floating Mockup Container */}
                            <motion.div
                                animate={{ y: [-10, 10, -10] }}
                                transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
                                className="relative w-full max-w-lg aspect-[4/3] rounded-2xl border border-white/10 bg-black/40 dark:bg-black/60 backdrop-blur-2xl shadow-2xl overflow-hidden flex flex-col z-20 group"
                                style={{ transformStyle: "preserve-3d", transform: "rotateY(-15deg) rotateX(5deg)" }}
                            >
                                {/* Browser Chrome */}
                                <div className="h-12 border-b border-white/10 bg-white/5 flex items-center px-4 gap-2 backdrop-blur-md">
                                    <div className="w-3 h-3 rounded-full bg-red-500/80 shadow-[0_0_10px_rgba(239,68,68,0.5)]" />
                                    <div className="w-3 h-3 rounded-full bg-yellow-500/80 shadow-[0_0_10px_rgba(234,179,8,0.5)]" />
                                    <div className="w-3 h-3 rounded-full bg-green-500/80 shadow-[0_0_10px_rgba(34,197,94,0.5)]" />
                                </div>

                                {/* Inner Body */}
                                <div className="p-6 flex flex-col gap-6 flex-1 relative overflow-hidden">
                                    {/* Shimmer effect */}
                                    <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/5 to-transparent group-hover:animate-[shimmer_2s_infinite] pointer-events-none" />

                                    <div className="flex gap-4 items-center">
                                        <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-primary/50 to-blue-500/50 flex-shrink-0" />
                                        <div className="flex flex-col gap-2 w-full">
                                            <div className="w-1/3 h-3 bg-white/20 rounded-full" />
                                            <div className="w-1/4 h-2 bg-white/10 rounded-full" />
                                        </div>
                                    </div>

                                    <div className="flex gap-4 h-full">
                                        <div className="w-1/3 h-full bg-white/5 border border-white/10 rounded-xl rounded-tr-none flex flex-col gap-3 p-4">
                                            <div className="w-full h-2 bg-white/20 rounded-full" />
                                            <div className="w-3/4 h-2 bg-white/10 rounded-full" />
                                            <div className="w-5/6 h-2 bg-white/10 rounded-full" />
                                        </div>
                                        <div className="w-2/3 h-full flex flex-col gap-4">
                                            <div className="w-full h-1/2 bg-gradient-to-br from-primary/20 to-purple-500/20 border border-white/10 rounded-xl" />
                                            <div className="w-full h-1/2 flex gap-4">
                                                <div className="w-1/2 h-full bg-white/5 border border-white/10 rounded-xl" />
                                                <div className="w-1/2 h-full bg-white/5 border border-white/10 rounded-xl" />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>

                            {/* Floating Floating Cards */}
                            <motion.div
                                animate={{ y: [0, -15, 0] }}
                                transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
                                className="absolute -bottom-8 -left-8 w-48 h-32 bg-background/80 backdrop-blur-xl border border-border rounded-xl shadow-2xl p-4 flex flex-col gap-3 z-30"
                            >
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold">✓</div>
                                    <div className="flex flex-col gap-1">
                                        <div className="w-16 h-2 bg-primary/50 rounded-full" />
                                        <div className="w-10 h-2 bg-muted rounded-full" />
                                    </div>
                                </div>
                                <div className="w-full h-12 bg-muted/50 rounded-lg mt-auto" />
                            </motion.div>

                            <motion.div
                                animate={{ y: [0, 15, 0] }}
                                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut", delay: 2 }}
                                className="absolute -top-12 -right-4 w-40 h-40 bg-background/80 backdrop-blur-xl border border-border rounded-2xl shadow-2xl p-4 flex flex-col justify-between z-10"
                            >
                                <div className="w-full flex justify-between">
                                    <div className="w-8 h-8 rounded-full bg-purple-500/20" />
                                    <div className="w-8 h-8 rounded-full bg-blue-500/20" />
                                </div>
                                <div className="flex flex-col gap-2">
                                    <div className="w-full h-3 bg-muted rounded-full" />
                                    <div className="w-2/3 h-3 bg-muted rounded-full" />
                                </div>
                            </motion.div>
                        </motion.div>
                    </div>
                </div>
            </section>
        );
    }

    // ------------------------------------
    // Variant 1: Clean Premium Centered (Vercel/Linear style)
    // ------------------------------------
    return (
        <section className="relative overflow-hidden bg-background min-h-[92vh] flex flex-col items-center justify-center text-center px-4 pt-24 pb-32">
            {/* Soft radial gradient */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-10%,hsl(var(--primary)/0.12),transparent)]" />
                <div className="absolute left-1/2 top-0 -translate-x-1/2 w-[900px] h-[1px] bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
            </div>
            {/* Dot grid */}
            <div className="absolute inset-0 bg-[radial-gradient(circle,hsl(var(--muted-foreground)/0.10)_1px,transparent_1px)] bg-[size:28px_28px] pointer-events-none" />

            <div className="relative z-10 w-full max-w-5xl mx-auto flex flex-col items-center gap-8">
                {/* Badge */}
                <motion.div
                    initial={{ opacity: 0, y: -12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-sm font-medium text-primary backdrop-blur-sm">
                        <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
                        Fully Managed · Beautifully Designed
                    </span>
                </motion.div>

                {/* Headline */}
                <motion.h1
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.65, delay: 0.1 }}
                    className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight leading-[1.05] text-foreground max-w-4xl"
                >
                    {heading || "Build Something"}
                    <br />
                    <span className="relative inline-block">
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-violet-500">
                            Extraordinary
                        </span>
                        <span className="absolute -bottom-2 left-0 w-full h-[3px] bg-gradient-to-r from-primary to-violet-500 rounded-full blur-sm opacity-60" />
                    </span>
                </motion.h1>

                {/* Subheading */}
                <motion.p
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.65, delay: 0.2 }}
                    className="max-w-2xl text-lg md:text-xl text-muted-foreground leading-relaxed"
                >
                    {subheading || "A modern, scalable, and fully dynamic platform to accelerate your growth. Launch fast, iterate easily, and impress every visitor."}
                </motion.p>

                {/* CTAs */}
                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.65, delay: 0.3 }}
                    className="flex flex-col sm:flex-row items-center gap-4"
                >
                    <Button size="lg" asChild className="h-14 px-9 text-base font-bold rounded-full shadow-lg shadow-primary/30 hover:shadow-primary/50 hover:-translate-y-0.5 transition-all duration-300">
                        <Link href={ctaLink || "/contact"}>{ctaText || "Get Started Free"}</Link>
                    </Button>
                    <Button size="lg" variant="ghost" asChild className="h-14 px-9 text-base font-semibold rounded-full bg-muted/60 transition-all duration-300 group">
                        <Link href="/services" className="flex items-center gap-2">
                            See How It Works
                            <span className="group-hover:translate-x-1 transition-transform duration-200">→</span>
                        </Link>
                    </Button>
                </motion.div>

                {/* Social proof */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.5 }}
                    className="flex flex-col sm:flex-row items-center gap-4 text-sm text-muted-foreground"
                >
                    <div className="flex -space-x-2.5">
                        {[11, 12, 13, 14, 15].map((i) => (
                            <img key={i} src={`https://i.pravatar.cc/80?img=${i}`} alt="user" className="w-8 h-8 rounded-full border-2 border-background object-cover" />
                        ))}
                    </div>
                    <p><span className="font-semibold text-foreground">2,000+</span> businesses already growing with us</p>
                </motion.div>

                {/* Hero Preview Card */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                    className="w-full max-w-4xl mt-6 rounded-2xl border border-border/50 bg-muted/20 backdrop-blur-sm shadow-2xl shadow-black/10 overflow-hidden"
                >
                    <div className="flex items-center gap-2 px-4 h-9 border-b border-border/50 bg-background/40">
                        <div className="flex gap-1.5">
                            <div className="w-2.5 h-2.5 rounded-full bg-red-400/80" />
                            <div className="w-2.5 h-2.5 rounded-full bg-yellow-400/80" />
                            <div className="w-2.5 h-2.5 rounded-full bg-green-400/80" />
                        </div>
                        <div className="flex-1 h-4 mx-4 rounded-full bg-muted/60 max-w-[200px]" />
                    </div>
                    <div className="p-6 grid grid-cols-3 gap-4">
                        <div className="col-span-1 flex flex-col gap-3 pt-2">
                            <div className="h-2.5 w-3/4 bg-muted rounded-full" />
                            <div className="h-2 w-full bg-muted/50 rounded-full" />
                            <div className="h-2 w-2/3 bg-muted/50 rounded-full" />
                            <div className="h-2 w-5/6 bg-muted/50 rounded-full" />
                        </div>
                        <div className="col-span-2 h-36 rounded-xl bg-gradient-to-br from-primary/10 via-violet-500/5 to-transparent border border-border/30" />
                        <div className="col-span-3 grid grid-cols-3 gap-3">
                            {[1, 2, 3].map((i) => (
                                <div key={i} className="h-14 rounded-lg bg-muted/40 border border-border/30" />
                            ))}
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
