import { NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import Brand from "@/models/Brand";
import { revalidatePath } from "next/cache";

export async function GET() {
    try {
        await dbConnect();
        const data = await Brand.find({ isActive: true }).sort({ order: 1 }).lean();
        return NextResponse.json({ success: true, data: JSON.parse(JSON.stringify(data)) });
    } catch (e) {
        return NextResponse.json({ success: false, error: e.message }, { status: 500 });
    }
}

export async function POST(req) {
    try {
        const body = await req.json();
        await dbConnect();
        const item = await Brand.create(body);
        revalidatePath("/");
        return NextResponse.json({ success: true, data: JSON.parse(JSON.stringify(item)) }, { status: 201 });
    } catch (e) {
        return NextResponse.json({ success: false, error: e.message }, { status: 500 });
    }
}
