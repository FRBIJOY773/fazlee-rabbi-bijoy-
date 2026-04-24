import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import { Project } from '@/lib/models';
import { mockProjects } from '@/lib/mockData';

export async function GET() {
  try {
    const db = await connectDB();
    if (!db) return NextResponse.json({ success: true, data: mockProjects });
    const projects = await Project.find({}).sort({ order: 1, createdAt: -1 });
    return NextResponse.json({ success: true, data: projects });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const db = await connectDB();
    if (!db) {
      return NextResponse.json({ success: true, data: { _id: Date.now().toString(), ...body } }, { status: 201 });
    }
    const project = await Project.create(body);
    return NextResponse.json({ success: true, data: project }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 400 });
  }
}
