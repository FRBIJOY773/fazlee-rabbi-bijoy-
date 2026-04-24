import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import { Experience } from '@/lib/models';
import { mockExperiences } from '@/lib/mockData';

export async function GET(request, { params }) {
  try {
    const db = await connectDB();
    if (!db) {
      const exp = mockExperiences.find(e => e._id === params.id);
      if (!exp) return NextResponse.json({ success: false, error: 'Not found' }, { status: 404 });
      return NextResponse.json({ success: true, data: exp });
    }
    const experience = await Experience.findById(params.id);
    if (!experience) return NextResponse.json({ success: false, error: 'Not found' }, { status: 404 });
    return NextResponse.json({ success: true, data: experience });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function PUT(request, { params }) {
  try {
    const body = await request.json();
    const db = await connectDB();
    if (!db) {
      return NextResponse.json({ success: true, data: { _id: params.id, ...body } });
    }
    const experience = await Experience.findByIdAndUpdate(params.id, body, { new: true, runValidators: true });
    if (!experience) return NextResponse.json({ success: false, error: 'Not found' }, { status: 404 });
    return NextResponse.json({ success: true, data: experience });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 400 });
  }
}

export async function DELETE(request, { params }) {
  try {
    const db = await connectDB();
    if (!db) {
      return NextResponse.json({ success: true, message: 'Deleted (mock mode)' });
    }
    const experience = await Experience.findByIdAndDelete(params.id);
    if (!experience) return NextResponse.json({ success: false, error: 'Not found' }, { status: 404 });
    return NextResponse.json({ success: true, message: 'Experience deleted successfully' });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
