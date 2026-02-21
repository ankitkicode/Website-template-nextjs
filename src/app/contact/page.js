import { Navbar } from "@/components/global/navbar";
import { Footer } from "@/components/global/footer";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";

export const metadata = {
    title: "Contact Us",
    description: "Get in touch with our team today.",
};

export default function ContactPage() {
    return (
        <div className="flex flex-col min-h-screen">
            <Navbar />
            <main className="flex-1 container mx-auto px-4 py-24">
                <div className="max-w-4xl mx-auto flex flex-col md:flex-row gap-12">

                    <div className="flex-1 space-y-8">
                        <div>
                            <h1 className="text-4xl font-extrabold tracking-tight">Let's Connect</h1>
                            <p className="text-muted-foreground mt-4 text-lg">
                                Have a question or want to start a project? We're here to help you elevate your business.
                            </p>
                        </div>
                        <div className="space-y-4">
                            <div className="grid gap-1">
                                <span className="font-semibold text-foreground">Email</span>
                                <span className="text-muted-foreground">{siteConfig.contact.email}</span>
                            </div>
                            <div className="grid gap-1">
                                <span className="font-semibold text-foreground">Phone</span>
                                <span className="text-muted-foreground">{siteConfig.contact.phone}</span>
                            </div>
                            <div className="grid gap-1">
                                <span className="font-semibold text-foreground">Office</span>
                                <span className="text-muted-foreground">{siteConfig.contact.address}</span>
                            </div>
                        </div>
                    </div>

                    <Card className="flex-1">
                        <CardHeader>
                            <CardTitle>Send a Message</CardTitle>
                            <CardDescription>We will get back to you within 24 hours.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <form className="space-y-4">
                                <div className="space-y-2">
                                    <Label>Name</Label>
                                    <Input placeholder="John Doe" />
                                </div>
                                <div className="space-y-2">
                                    <Label>Email</Label>
                                    <Input type="email" placeholder="john@company.com" />
                                </div>
                                <div className="space-y-2">
                                    <Label>Message</Label>
                                    <Textarea placeholder="How can we help?" className="min-h-[120px]" />
                                </div>
                                <Button className="w-full">Submit</Button>
                            </form>
                        </CardContent>
                    </Card>

                </div>
            </main>
            <Footer />
        </div>
    );
}
