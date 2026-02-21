import { NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import { TestimonialSectionConfig } from "@/models/Testimonial";
import { revalidatePath } from "next/cache";

export async function GET() {
    try {
        await dbConnect();
        let config = await TestimonialSectionConfig.findOne().lean();
        if (!config) config = await TestimonialSectionConfig.create({});
        return NextResponse.json({ success: true, data: JSON.parse(JSON.stringify(config)) });
    } catch (e) {
        return NextResponse.json({ success: false, error: e.message }, { status: 500 });
    }
}

export async function PUT(req) {
    try {
        const body = await req.json();
        await dbConnect();
        const config = await TestimonialSectionConfig.findOneAndUpdate(
            {}, { $set: body }, { new: true, upsert: true }
        );
        revalidatePath("/");
        return NextResponse.json({ success: true, data: JSON.parse(JSON.stringify(config)) });
    } catch (e) {
        return NextResponse.json({ success: false, error: e.message }, { status: 500 });
    }
}
