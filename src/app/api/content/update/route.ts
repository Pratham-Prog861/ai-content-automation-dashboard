import type { NextRequest } from 'next/server';
import { NextResponse } from 'next/server';
import { verifyToken } from '@/lib/auth';
import dbConnect from '@/lib/mongodb';
import Content from '@/models/Content';

export async function PUT(req: NextRequest) {
  try {
    const auth = verifyToken(req);

    if (!auth) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    await dbConnect();

    const { id, title, content, imageURL } = await req.json();

    if (!id) {
      return NextResponse.json(
        { error: 'Content ID is required' },
        { status: 400 }
      );
    }

    const existingContent = await Content.findOne({
      _id: id,
      userId: auth.userId,
    });

    if (!existingContent) {
      return NextResponse.json(
        { error: 'Content not found' },
        { status: 404 }
      );
    }

    if (title) existingContent.title = title;
    if (content) existingContent.content = content;
    if (imageURL) existingContent.imageURL = imageURL;

    await existingContent.save();

    return NextResponse.json({
      content: existingContent,
    });
  } catch (error) {
    console.error('Content update error:', error);
    return NextResponse.json(
      { error: 'Failed to update content' },
      { status: 500 }
    );
  }
}
