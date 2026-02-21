import { NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import { StatSectionConfig } from "@/models/Stat";
import { revalidatePath } from "next/cache";

export async function GET() {
    try {
        await dbConnect();
        let config = await StatSectionConfig.findOne().lean();
        if (!config) config = await StatSectionConfig.create({});
        return NextResponse.json({ success: true, data: JSON.parse(JSON.stringify(config)) });
    } catch (error) {
        return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    }
}

export async function PUT(req) {
    try {
        const body = await req.json();
        await dbConnect();
        const config = await StatSectionConfig.findOneAndUpdate(
            {},
            { $set: body },
            { new: true, upsert: true }
        );
        revalidatePath("/");
        return NextResponse.json({ success: true, data: JSON.parse(JSON.stringify(config)) });
    } catch (error) {
        return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    }
}
