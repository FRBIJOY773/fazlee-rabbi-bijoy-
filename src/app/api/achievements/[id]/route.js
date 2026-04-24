import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import { Achievement } from '@/lib/models';
import { v2 as cloudinary } from 'cloudinary';

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export async function PUT(request, { params }) {
  try {
    const body = await request.json();
    const db = await connectDB();
    if (!db) return NextResponse.json({ success: true, data: { _id: params.id, ...body } });
    const achievement = await Achievement.findByIdAndUpdate(params.id, body, { new: true, runValidators: true });
    if (!achievement) return NextResponse.json({ success: false, error: 'Not found' }, { status: 404 });
    return NextResponse.json({ success: true, data: achievement });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 400 });
  }
}

export async function DELETE(request, { params }) {
  try {
    const db = await connectDB();
    if (!db) return NextResponse.json({ success: true, message: 'Deleted (mock mode)' });

    const achievement = await Achievement.findById(params.id);
    if (!achievement) return NextResponse.json({ success: false, error: 'Not found' }, { status: 404 });

    // Delete image from Cloudinary if exists
    if (achievement.cloudinaryPublicId) {
      await cloudinary.uploader.destroy(achievement.cloudinaryPublicId);
    }

    await Achievement.findByIdAndDelete(params.id);
    return NextResponse.json({ success: true, message: 'Achievement deleted successfully' });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
