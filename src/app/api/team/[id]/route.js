import { NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import TeamMember from "@/models/Team";
import { revalidatePath } from "next/cache";

export async function PUT(req, { params }) {
    try {
        const { id } = await params;
        const body = await req.json();
        await dbConnect();
        const item = await TeamMember.findByIdAndUpdate(id, body, { new: true });
        revalidatePath("/");
        return NextResponse.json({ success: true, data: JSON.parse(JSON.stringify(item)) });
    } catch (e) {
        return NextResponse.json({ success: false, error: e.message }, { status: 500 });
    }
}

export async function DELETE(req, { params }) {
    try {
        const { id } = await params;
        await dbConnect();
        await TeamMember.findByIdAndDelete(id);
        revalidatePath("/");
        return NextResponse.json({ success: true });
    } catch (e) {
        return NextResponse.json({ success: false, error: e.message }, { status: 500 });
    }
}
