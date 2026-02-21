import { NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import CtaBanner from "@/models/CtaBanner";
import { revalidatePath } from "next/cache";

export async function GET() {
    try {
        await dbConnect();
        let banner = await CtaBanner.findOne().lean();
        if (!banner) banner = await CtaBanner.create({});
        return NextResponse.json({ success: true, data: JSON.parse(JSON.stringify(banner)) });
    } catch (e) {
        return NextResponse.json({ success: false, error: e.message }, { status: 500 });
    }
}

export async function PUT(req) {
    try {
        const body = await req.json();
        await dbConnect();
        const banner = await CtaBanner.findOneAndUpdate(
            {}, { $set: body }, { new: true, upsert: true }
        );
        revalidatePath("/");
        return NextResponse.json({ success: true, data: JSON.parse(JSON.stringify(banner)) });
    } catch (e) {
        return NextResponse.json({ success: false, error: e.message }, { status: 500 });
    }
}
