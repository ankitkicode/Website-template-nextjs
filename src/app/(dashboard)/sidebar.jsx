"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, FileText, Settings, LogOut, Layers, Menu, BarChart2, MessageSquare, HelpCircle, Award, Users, Megaphone, PanelBottom } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { signOut } from "next-auth/react";
import { Sheet, SheetContent, SheetTrigger, SheetTitle, SheetHeader } from "@/components/ui/sheet";

const sidebarNavItems = [
    { title: "Dashboard", href: "/admin", icon: LayoutDashboard },
    { title: "Pages", href: "/admin/pages", icon: FileText },
    { title: "Services", href: "/admin/services", icon: Layers },
    { title: "Stats", href: "/admin/stats", icon: BarChart2 },
    { title: "Testimonials", href: "/admin/testimonials", icon: MessageSquare },
    { title: "Brands", href: "/admin/brands", icon: Award },
    { title: "Team", href: "/admin/team", icon: Users },
    { title: "FAQ", href: "/admin/faqs", icon: HelpCircle },
    { title: "CTA Banner", href: "/admin/cta-banner", icon: Megaphone },
    { title: "Footer", href: "/admin/footer", icon: PanelBottom },
    { title: "Settings", href: "/admin/settings", icon: Settings },
];

export function AdminSidebar({ clientName }) {
    const pathname = usePathname();
    const [open, setOpen] = useState(false);

    const sidebarContent = (
        <>
            <div className="h-16 flex items-center px-6 border-b">
                <Link href="/" className="font-bold tracking-tight text-lg text-primary">
                    {clientName} Admin
                </Link>
            </div>
            <div className="flex-1 px-4 py-8 space-y-2 overflow-y-auto">
                {sidebarNavItems.map((item, index) => {
                    const Icon = item.icon;
                    // Exact match for /admin, prefix match for others
                    const isActive = pathname === item.href || (item.href !== "/admin" && pathname.startsWith(item.href));

                    return (
                        <Link
                            key={index}
                            href={item.href}
                            onClick={() => setOpen(false)}
                            className={cn(
                                "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                                isActive
                                    ? "bg-primary text-primary-foreground"
                                    : "text-muted-foreground hover:bg-muted/50 hover:text-foreground"
                            )}
                        >
                            <Icon className="h-4 w-4" />
                            {item.title}
                        </Link>
                    );
                })}
            </div>
            <div className="p-4 border-t">
                <Button
                    variant="ghost"
                    className="w-full justify-start text-muted-foreground hover:text-foreground"
                    onClick={() => signOut({ callbackUrl: "/" })}
                >
                    <LogOut className="mr-3 h-4 w-4" />
                    Sign Out
                </Button>
            </div>
        </>
    );

    return (
        <>
            {/* Desktop Sidebar */}
            <aside className="w-64 border-r bg-background/95 backdrop-blur hidden md:flex flex-col h-screen sticky top-0">
                {sidebarContent}
            </aside>

            {/* Mobile Header & Sheet */}
            <header className="h-14 border-b bg-background/95 backdrop-blur flex items-center px-4 md:hidden sticky top-0 z-40">
                <Sheet open={open} onOpenChange={setOpen}>
                    <SheetTrigger asChild>
                        <Button variant="ghost" size="icon" className="mr-2">
                            <Menu className="h-5 w-5" />
                            <span className="sr-only">Toggle admin menu</span>
                        </Button>
                    </SheetTrigger>
                    <SheetContent side="left" className="w-64 p-0 flex flex-col">
                        <SheetHeader className="sr-only">
                            <SheetTitle>Admin Navigation</SheetTitle>
                        </SheetHeader>
                        {sidebarContent}
                    </SheetContent>
                </Sheet>
                <span className="font-bold tracking-tight flex-1 truncate">{clientName} Admin</span>
            </header>
        </>
    );
}
