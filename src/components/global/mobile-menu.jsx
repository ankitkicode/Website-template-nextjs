"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetTitle, SheetHeader } from "@/components/ui/sheet";
import { usePathname } from "next/navigation";

export function MobileMenu({ navLinks, logoText }) {
    const [open, setOpen] = useState(false);
    const pathname = usePathname();

    // Close mobile menu when route changes
    useEffect(() => {
        setOpen(false);
    }, [pathname]);

    return (
        <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="md:hidden">
                    <Menu className="h-6 w-6" />
                    <span className="sr-only">Toggle mobile menu</span>
                </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-[300px] sm:w-[300px] flex flex-col p-6">
                <SheetHeader>
                    <SheetTitle className="text-left font-bold text-2xl mb-4">{logoText}</SheetTitle>
                </SheetHeader>
                <div className="flex flex-col flex-1 overflow-y-auto w-full">
                    {navLinks.map((item, index) => (
                        <Link
                            key={index}
                            href={item.href}
                            onClick={() => setOpen(false)}
                            className="text-lg font-medium hover:text-primary transition-colors py-4 border-b border-border/40 w-full flex items-center"
                        >
                            {item.title}
                        </Link>
                    ))}

                    {/* Push buttons to the bottom or let them flow naturally with margin */}
                    <div className="mt-8 flex flex-col gap-4 w-full">
                        <Button asChild className="w-full">
                            <Link href="/contact" onClick={() => setOpen(false)}>Get Started</Link>
                        </Button>
                        <Button variant="outline" asChild className="w-full">
                            <Link href="/login" onClick={() => setOpen(false)}>Admin Login</Link>
                        </Button>
                    </div>
                </div>
            </SheetContent>
        </Sheet>
    );
}
