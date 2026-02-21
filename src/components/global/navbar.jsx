import Link from "next/link";
import { siteConfig as fallbackConfig } from "@/config/site";
import { defaultNav } from "@/config/nav";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import { MobileMenu } from "@/components/global/mobile-menu";
import dbConnect from "@/lib/db";
import SiteConfig from "@/models/SiteConfig";

// Make Navbar an async Server Component to fetch global config dynamically
export async function Navbar() {
    await dbConnect();
    let config = await SiteConfig.findOne().lean();

    // Fallback if none in DB
    if (!config) {
        config = fallbackConfig;
        config.headerVariant = "v1";
    }

    const variant = config.headerVariant || "v1";
    const logoText = config.clientName || fallbackConfig.logoText;

    // Determine nav links (from DB, else fallback to code config)
    let finalNavLinks = defaultNav;
    if (config.navLinks && config.navLinks.length > 0) {
        const sortedLinks = config.navLinks.sort((a, b) => (a.order || 0) - (b.order || 0));
        // Must parse/stringify to prevent Next.js from throwing Mongoose ObjectId serialization errors
        finalNavLinks = JSON.parse(JSON.stringify(sortedLinks));
    }

    // --------------------------------------------------------------------------------
    // VARIANT 2: PREMIUM FLOATING PILL
    // --------------------------------------------------------------------------------
    if (variant === "v2") {
        return (
            <header className="fixed top-6 z-50 w-full px-4 flex justify-center pointer-events-none">
                <div className="pointer-events-auto w-full max-w-5xl bg-background/60 backdrop-blur-xl border border-border/40 shadow-[0_8px_30px_rgb(0,0,0,0.08)] dark:shadow-[0_8px_30px_rgba(255,255,255,0.03)] rounded-full flex h-16 items-center justify-between px-4 sm:px-8 transition-all duration-300">
                    <div className="flex items-center gap-3">
                        <MobileMenu navLinks={finalNavLinks} logoText={logoText} />
                        <Link href="/" className="flex items-center space-x-2 group">
                            <span className="inline-block font-extrabold text-xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-foreground to-foreground/70 group-hover:from-primary group-hover:to-primary/60 transition-all duration-300">
                                {logoText}
                            </span>
                        </Link>
                    </div>

                    <nav className="hidden md:flex flex-1 justify-center gap-10">
                        {finalNavLinks.map((item, index) => (
                            <Link
                                key={index}
                                href={item.href}
                                className="group relative flex items-center text-sm font-semibold text-muted-foreground hover:text-foreground transition-colors py-2"
                            >
                                {item.title}
                                {/* Animated underline effect */}
                                <span className="absolute -bottom-0.5 left-0 w-0 h-[2px] bg-primary transition-all duration-300 group-hover:w-full rounded-full"></span>
                            </Link>
                        ))}
                    </nav>

                    <div className="flex items-center space-x-4">
                        <ThemeToggle />
                        <Button asChild size="sm" className="hidden sm:inline-flex rounded-full px-6 shadow-md hover:shadow-lg transition-all hover:-translate-y-0.5">
                            <Link href="/contact">Get Started</Link>
                        </Button>
                    </div>
                </div>
            </header>
        );
    }

    // --------------------------------------------------------------------------------
    // VARIANT 1: ULTRA-PREMIUM SAAS HEADER
    // --------------------------------------------------------------------------------
    return (
        <header className="sticky top-0 z-50 w-full border-b border-white/10 dark:border-white/5 bg-background/80 backdrop-blur-2xl supports-[backdrop-filter]:bg-background/60">
            {/* Subtle top glow */}
            <div className="absolute top-0 inset-x-0 h-px w-full bg-gradient-to-r from-transparent via-primary/30 to-transparent"></div>

            <div className="container mx-auto px-4 lg:px-8 max-w-7xl flex h-16 md:h-20 items-center justify-between">
                <div className="flex items-center gap-8">
                    <div className="flex items-center gap-3">
                        <MobileMenu navLinks={finalNavLinks} logoText={logoText} />
                        <Link href="/" className="flex items-center space-x-2 group pl-2 md:pl-0">
                            {/* Modern Logo Mark */}
                            <div className="relative w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-blue-600 flex items-center justify-center shadow-lg shadow-primary/20 hidden sm:flex overflow-hidden">
                                <div className="absolute inset-0 bg-white/20 blur-[2px] rounded-lg"></div>
                                <span className="font-extrabold text-white relative z-10 text-sm">{logoText.charAt(0)}</span>
                            </div>
                            <span className="inline-block font-extrabold text-xl md:text-2xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-foreground to-foreground/80 transition-colors">
                                {logoText}
                            </span>
                        </Link>
                    </div>

                    {/* Premium Navigation Links */}
                    <nav className="hidden lg:flex gap-1 ml-4 items-center">
                        {finalNavLinks.map((item, index) => (
                            <Link
                                key={index}
                                href={item.href}
                                className="relative px-4 py-2 text-sm font-semibold text-muted-foreground hover:text-foreground transition-all duration-300 rounded-full group"
                            >
                                <span className="relative z-10">{item.title}</span>
                                {/* Background pill hover effect */}
                                <span className="absolute inset-0 z-0 bg-muted/0 rounded-full transition-all duration-300 ease-out group-hover:bg-muted/80 scale-50 opacity-0 group-hover:scale-100 group-hover:opacity-100"></span>
                            </Link>
                        ))}
                    </nav>
                </div>

                <div className="flex items-center justify-end space-x-4 md:space-x-6">
                    <ThemeToggle />
                    <Button asChild className="hidden sm:inline-flex h-10 px-6 rounded-full font-bold shadow-[0_0_20px_rgba(var(--primary),0.2)] hover:shadow-[0_0_25px_rgba(var(--primary),0.4)] transition-all duration-300 hover:-translate-y-0.5 relative overflow-hidden group">
                        <Link href="/contact">
                            <span className="relative z-10">Get Started</span>
                            {/* Button subtle gloss effect */}
                            <div className="absolute top-0 left-0 w-full h-[50%] bg-white/10 rounded-t-full pointer-events-none"></div>
                        </Link>
                    </Button>
                </div>
            </div>
        </header>
    );
}
