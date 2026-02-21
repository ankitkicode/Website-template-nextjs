import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Service from '@/models/Service';
import { revalidatePath } from 'next/cache';

export async function DELETE(req, { params }) {
    try {
        await dbConnect();
        const { id } = await params;
        await Service.findByIdAndDelete(id);

        // Reflect removal on the public homepage immediately
        revalidatePath('/');

        return NextResponse.json({ success: true });
    } catch (error) {
        return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    }
}

export async function PUT(req, { params }) {
    try {
        await dbConnect();
        const { id } = await params;
        const body = await req.json();

        const updated = await Service.findByIdAndUpdate(id, body, { new: true });

        revalidatePath('/');

        return NextResponse.json({ success: true, data: updated });
    } catch (error) {
        return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    }
}
