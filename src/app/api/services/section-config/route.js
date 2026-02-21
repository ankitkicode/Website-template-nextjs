import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import { ServiceSectionConfig } from '@/models/Service';
import { revalidatePath } from 'next/cache';

// GET — return current section config
export async function GET() {
    try {
        await dbConnect();
        let config = await ServiceSectionConfig.findOne().lean();
        if (!config) {
            config = await ServiceSectionConfig.create({});
        }
        return NextResponse.json({ success: true, data: JSON.parse(JSON.stringify(config)) });
    } catch (error) {
        return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    }
}

// PUT — update section config
export async function PUT(req) {
    try {
        const body = await req.json();
        await dbConnect();

        const config = await ServiceSectionConfig.findOneAndUpdate(
            {},
            { $set: { variant: body.variant, title: body.title, subtitle: body.subtitle } },
            { new: true, upsert: true }
        );

        revalidatePath('/');

        return NextResponse.json({ success: true, data: JSON.parse(JSON.stringify(config)) });
    } catch (error) {
        console.error('[ServiceSectionConfig PUT]', error.message);
        return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    }
}
