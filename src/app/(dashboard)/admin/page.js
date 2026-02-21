import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { redirect } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { FileText, Layers, Users, TrendingUp } from "lucide-react";
import dbConnect from "@/lib/db";
import Page from "@/models/Page";
import Service from "@/models/Service";

export default async function AdminDashboardPage() {
    const session = await getServerSession(authOptions);

    if (!session) {
        redirect("/login");
    }

    await dbConnect();
    const pageCount = await Page.countDocuments();
    const serviceCount = await Service.countDocuments();

    const stats = [
        { title: "Total Pages", value: pageCount, icon: FileText, desc: "Dynamic pages" },
        { title: "Active Services", value: serviceCount, icon: Layers, desc: "Configured offerings" },
        { title: "Registered Admins", value: "1", icon: Users, desc: "Active users" },
        { title: "Session", value: "Active", icon: TrendingUp, desc: `Logged in as ${session.user.name}` },
    ];

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Dashboard Overview</h1>
                <p className="text-muted-foreground mt-2">
                    Welcome back to the unified control center, {session.user.name}. Here's what's happening.
                </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                {stats.map((stat, i) => {
                    const Icon = stat.icon;
                    return (
                        <Card key={i} className="hover:shadow-md transition-shadow">
                            <CardHeader className="flex flex-row items-center justify-between pb-2">
                                <CardTitle className="text-sm font-medium">
                                    {stat.title}
                                </CardTitle>
                                <Icon className="h-4 w-4 text-muted-foreground" />
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold">{stat.value}</div>
                                <p className="text-xs text-muted-foreground mt-1">
                                    {stat.desc}
                                </p>
                            </CardContent>
                        </Card>
                    );
                })}
            </div>

            <div className="grid gap-6 md:grid-cols-2 text-sm mt-8">
                <Card>
                    <CardHeader>
                        <CardTitle>Recent Activity</CardTitle>
                        <CardDescription>
                            Latest changes made to your website.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4 border-l-2 ml-3 py-2 border-muted">
                            <div className="relative border-l ml-[-1px] pl-4">
                                <div className="absolute w-3 h-3 bg-primary rounded-full -left-1.5 top-1" />
                                <p className="font-medium">System Initialization</p>
                                <span className="text-xs text-muted-foreground">Just now</span>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card className="bg-primary/5 text-primary-foreground border-primary/20">
                    <CardHeader>
                        <CardTitle className="text-foreground">SaaS White-Label System</CardTitle>
                    </CardHeader>
                    <CardContent className="text-foreground">
                        <p className="mb-4">This template is a component-based Next.js application designed to function as a modular builder.</p>
                        <ul className="list-disc pl-5 space-y-2 mb-4">
                            <li>Manage Navigation</li>
                            <li>Toggle Themes & Branding</li>
                            <li>Setup Unlimited Services</li>
                        </ul>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
