import type { NextRequest } from 'next/server';
import { NextResponse } from 'next/server';
import { verifyToken } from '@/lib/auth';
import dbConnect from '@/lib/mongodb';
import Schedule from '@/models/Schedule';

export async function POST(req: NextRequest) {
  try {
    const auth = verifyToken(req);

    if (!auth) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    await dbConnect();

    const { title, generatedContentId, publishDate } = await req.json();

    if (!title || !generatedContentId || !publishDate) {
      return NextResponse.json(
        { error: 'All fields are required' },
        { status: 400 }
      );
    }

    const schedule = await Schedule.create({
      userId: auth.userId,
      title,
      generatedContentId,
      publishDate: new Date(publishDate),
      status: 'pending',
    });

    return NextResponse.json({
      schedule,
    }, { status: 201 });
  } catch (error) {
    console.error('Schedule creation error:', error);
    return NextResponse.json(
      { error: 'Failed to create schedule' },
      { status: 500 }
    );
  }
}
