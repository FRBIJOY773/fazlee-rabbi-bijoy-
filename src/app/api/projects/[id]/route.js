import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import { Project } from '@/lib/models';

export async function PUT(request, { params }) {
  try {
    const body = await request.json();
    const db = await connectDB();
    if (!db) return NextResponse.json({ success: true, data: { _id: params.id, ...body } });
    const project = await Project.findByIdAndUpdate(params.id, body, { new: true, runValidators: true });
    if (!project) return NextResponse.json({ success: false, error: 'Not found' }, { status: 404 });
    return NextResponse.json({ success: true, data: project });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 400 });
  }
}

export async function DELETE(request, { params }) {
  try {
    const db = await connectDB();
    if (!db) return NextResponse.json({ success: true, message: 'Deleted (mock mode)' });
    const project = await Project.findByIdAndDelete(params.id);
    if (!project) return NextResponse.json({ success: false, error: 'Not found' }, { status: 404 });
    return NextResponse.json({ success: true, message: 'Project deleted successfully' });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
