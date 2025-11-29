import type { NextRequest } from 'next/server';
import { NextResponse } from 'next/server';
import { verifyToken } from '@/lib/auth';
import dbConnect from '@/lib/mongodb';
import Schedule from '@/models/Schedule';

export async function GET(req: NextRequest) {
  try {
    const auth = verifyToken(req);

    if (!auth) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    await dbConnect();

    const schedules = await Schedule.find({ userId: auth.userId })
      .populate('generatedContentId')
      .sort({ publishDate: 1 });

    return NextResponse.json({
      schedules,
    });
  } catch (error) {
    console.error('Schedule list error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch schedules' },
      { status: 500 }
    );
  }
}
