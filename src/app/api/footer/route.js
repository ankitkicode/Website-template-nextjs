import { NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import FooterConfig from "@/models/Footer";
import { revalidatePath } from "next/cache";

export async function GET() {
    try {
        await dbConnect();
        let config = await FooterConfig.findOne().lean();
        if (!config) config = await FooterConfig.create({
            column1Links: [
                { label: "Features", url: "/#features" },
                { label: "Pricing", url: "/#pricing" },
                { label: "Updates", url: "/#updates" },
            ],
            column2Links: [
                { label: "About", url: "/about" },
                { label: "Contact", url: "/contact" },
                { label: "Blog", url: "/blog" },
            ]
        });
        return NextResponse.json({ success: true, data: JSON.parse(JSON.stringify(config)) });
    } catch (e) {
        return NextResponse.json({ success: false, error: e.message }, { status: 500 });
    }
}

export async function PUT(req) {
    try {
        const body = await req.json();
        await dbConnect();
        const config = await FooterConfig.findOneAndUpdate(
            {}, { $set: body }, { new: true, upsert: true }
        );
        revalidatePath("/");
        return NextResponse.json({ success: true, data: JSON.parse(JSON.stringify(config)) });
    } catch (e) {
        return NextResponse.json({ success: false, error: e.message }, { status: 500 });
    }
}
