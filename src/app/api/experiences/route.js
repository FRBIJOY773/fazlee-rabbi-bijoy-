import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import { Experience } from '@/lib/models';
import { mockExperiences } from '@/lib/mockData';

// GET all experiences
export async function GET() {
  try {
    const db = await connectDB();
    if (!db) {
      return NextResponse.json({ success: true, data: mockExperiences });
    }
    const experiences = await Experience.find({}).sort({ order: 1, createdAt: -1 });
    return NextResponse.json({ success: true, data: experiences });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

// POST create experience
export async function POST(request) {
  try {
    const body = await request.json();
    const db = await connectDB();
    if (!db) {
      const newExp = { _id: Date.now().toString(), ...body };
      return NextResponse.json({ success: true, data: newExp }, { status: 201 });
    }
    const experience = await Experience.create(body);
    return NextResponse.json({ success: true, data: experience }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 400 });
  }
}
