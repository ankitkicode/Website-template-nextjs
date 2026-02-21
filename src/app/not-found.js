import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/global/navbar";
import { Footer } from "@/components/global/footer";

export default function NotFound() {
    return (
        <div className="flex flex-col min-h-screen">
            <Navbar />
            <main className="flex-1 flex flex-col items-center justify-center p-6 text-center">
                <h1 className="text-7xl font-extrabold tracking-tight text-primary">404</h1>
                <h2 className="mt-4 text-2xl font-semibold tracking-tight">Page Not Found</h2>
                <p className="mt-2 text-muted-foreground max-w-md">
                    The page you are looking for doesn't exist or has been moved. Check the URL or navigate back home.
                </p>
                <Button size="lg" asChild className="mt-8">
                    <Link href="/">Back to Home</Link>
                </Button>
            </main>
            <Footer />
        </div>
    );
}
