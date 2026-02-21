import { NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import Faq from "@/models/Faq";
import { revalidatePath } from "next/cache";

export async function PUT(req, { params }) {
    try {
        const { id } = await params;
        const body = await req.json();
        await dbConnect();
        const item = await Faq.findByIdAndUpdate(id, body, { new: true });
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
        await Faq.findByIdAndDelete(id);
        revalidatePath("/");
        return NextResponse.json({ success: true });
    } catch (e) {
        return NextResponse.json({ success: false, error: e.message }, { status: 500 });
    }
}
