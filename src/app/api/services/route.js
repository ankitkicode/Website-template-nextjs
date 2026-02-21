import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Service from '@/models/Service';
import { revalidatePath } from 'next/cache';

export async function GET() {
    try {
        await dbConnect();
        const services = await Service.find().sort({ order: 1, createdAt: -1 });
        return NextResponse.json({ success: true, data: services });
    } catch (error) {
        return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    }
}

export async function POST(req) {
    try {
        const body = await req.json();
        await dbConnect();

        const newService = await Service.create(body);

        // Instantly update the public homepage to reflect the new service
        revalidatePath('/');

        return NextResponse.json({ success: true, data: newService }, { status: 201 });
    } catch (error) {
        return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    }
}
