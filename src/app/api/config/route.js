import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import SiteConfig from '@/models/SiteConfig';
import { siteConfig as fallbackConfig } from '@/config/site';
import { revalidatePath } from 'next/cache';

export async function GET() {
    try {
        await dbConnect();
        let config = await SiteConfig.findOne();

        // If no config found in DB, seed with the fallback config
        if (!config) {
            config = await SiteConfig.create(fallbackConfig);
        }

        return NextResponse.json({ success: true, data: config });
    } catch (error) {
        return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    }
}

export async function PUT(req) {
    try {
        const body = await req.json();
        await dbConnect();

        // Use $set so we only update the fields sent — prevents navLinks ObjectId casting issues
        const config = await SiteConfig.findOneAndUpdate(
            {},
            { $set: body },
            { new: true, upsert: true }
        );

        // Clear entire site cache for global layout changes
        revalidatePath('/', 'layout');
        revalidatePath('/'); // also revalidate homepage content

        return NextResponse.json({ success: true, data: config });
    } catch (error) {
        console.error('[Config PUT Error]', error.message);
        return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    }
}
