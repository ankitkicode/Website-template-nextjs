import { siteConfig } from "@/config/site";

export function Footer() {
    return (
        <footer className="border-t bg-muted/20">
            <div className="container mx-auto px-4 py-12 md:py-16">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div className="col-span-1 md:col-span-2 space-y-4">
                        <h3 className="font-bold text-xl">{siteConfig.logoText}</h3>
                        <p className="text-muted-foreground max-w-sm">
                            {siteConfig.description}
                        </p>
                    </div>
                    <div className="space-y-4">
                        <h4 className="font-medium text-sm text-foreground uppercase tracking-wider">Contact</h4>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                            <li>{siteConfig.contact.email}</li>
                            <li>{siteConfig.contact.phone}</li>
                            <li>{siteConfig.contact.address}</li>
                        </ul>
                    </div>
                    <div className="space-y-4">
                        <h4 className="font-medium text-sm text-foreground uppercase tracking-wider">Legal</h4>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                            <li>Privacy Policy</li>
                            <li>Terms of Service</li>
                        </ul>
                    </div>
                </div>
                <div className="mt-12 pt-8 border-t text-sm text-muted-foreground flex flex-col md:flex-row items-center justify-between">
                    <p>© {new Date().getFullYear()} {siteConfig.clientName}. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}
