import dbConnect from "@/lib/db";
import SiteConfig from "@/models/SiteConfig";
import { siteConfig as fallbackConfig } from "@/config/site";
import { AdminSidebar } from "./sidebar";

export default async function AdminLayout({ children }) {
    await dbConnect();
    let config = await SiteConfig.findOne().lean();
    if (!config) config = fallbackConfig;

    return (
        <div className="flex min-h-screen bg-muted/20 flex-col md:flex-row">
            <AdminSidebar clientName={config.clientName || fallbackConfig.clientName} />

            {/* Main Content */}
            <main className="flex-1 flex flex-col min-w-0">
                <div className="flex-1 p-4 md:p-10 max-w-7xl">
                    {children}
                </div>
            </main>
        </div>
    );
}
