import type { NextRequest } from 'next/server';
import { NextResponse } from 'next/server';
import { verifyToken } from '@/lib/auth';
import dbConnect from '@/lib/mongodb';
import Content from '@/models/Content';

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

    const { searchParams } = new URL(req.url);
    const type = searchParams.get('type');

    const query: any = { userId: auth.userId };
    if (type) {
      query.type = type;
    }

    const contents = await Content.find(query).sort({ createdAt: -1 });

    return NextResponse.json({
      contents,
    });
  } catch (error) {
    console.error('Content list error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch contents' },
      { status: 500 }
    );
  }
}
