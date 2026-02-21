import { NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import Stat from "@/models/Stat";
import { revalidatePath } from "next/cache";

export async function PUT(req, { params }) {
    try {
        const { id } = await params;
        const body = await req.json();
        await dbConnect();
        const stat = await Stat.findByIdAndUpdate(id, body, { new: true });
        revalidatePath("/");
        return NextResponse.json({ success: true, data: JSON.parse(JSON.stringify(stat)) });
    } catch (error) {
        return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    }
}

export async function DELETE(req, { params }) {
    try {
        const { id } = await params;
        await dbConnect();
        await Stat.findByIdAndDelete(id);
        revalidatePath("/");
        return NextResponse.json({ success: true });
    } catch (error) {
        return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    }
}
