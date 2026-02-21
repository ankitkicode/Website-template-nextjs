import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Page from '@/models/Page';
import { revalidatePath } from 'next/cache';

export async function GET(req) {
    try {
        await dbConnect();
        const { searchParams } = new URL(req.url);
        const slug = searchParams.get('slug');

        if (slug) {
            const page = await Page.findOne({ slug });
            if (!page) return NextResponse.json({ success: false, message: "Page not found" }, { status: 404 });
            return NextResponse.json({ success: true, data: page });
        }

        const pages = await Page.find();
        return NextResponse.json({ success: true, data: pages });
    } catch (error) {
        return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    }
}

export async function POST(req) {
    try {
        const body = await req.json();
        await dbConnect();

        const newPage = await Page.create(body);
        return NextResponse.json({ success: true, data: newPage }, { status: 201 });
    } catch (error) {
        return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    }
}

export async function PUT(req) {
    try {
        const body = await req.json();
        await dbConnect();

        const { slug, ...updateData } = body;
        if (!slug) return NextResponse.json({ success: false, message: "Slug is required for updating" }, { status: 400 });

        const updatedPage = await Page.findOneAndUpdate({ slug }, updateData, { new: true, upsert: true });

        // Instantly clear the Next.js cache so changes show up live on the site
        if (slug === 'home') {
            revalidatePath('/');
        } else {
            revalidatePath(`/${slug}`);
        }

        return NextResponse.json({ success: true, data: updatedPage });
    } catch (error) {
        return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    }
}
