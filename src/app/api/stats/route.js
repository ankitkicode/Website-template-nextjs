import { NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import Stat from "@/models/Stat";
import { revalidatePath } from "next/cache";

export async function GET() {
    try {
        await dbConnect();
        const stats = await Stat.find({ isActive: true }).sort({ order: 1 }).lean();
        return NextResponse.json({ success: true, data: JSON.parse(JSON.stringify(stats)) });
    } catch (error) {
        return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    }
}

export async function POST(req) {
    try {
        const body = await req.json();
        await dbConnect();
        const stat = await Stat.create(body);
        revalidatePath("/");
        return NextResponse.json({ success: true, data: JSON.parse(JSON.stringify(stat)) }, { status: 201 });
    } catch (error) {
        return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    }
}
