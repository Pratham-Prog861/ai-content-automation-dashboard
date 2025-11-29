import type { NextRequest } from 'next/server';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'fallback-secret';

export interface AuthenticatedRequest extends NextRequest {
  userId?: string;
  userRole?: string;
}

export function verifyToken(req: NextRequest): { userId: string; userRole: string } | null {
  try {
    const authHeader = req.headers.get('authorization');

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return null;
    }

    const token = authHeader.substring(7);
    const decoded = jwt.verify(token, JWT_SECRET) as {
      userId: string;
      role: string;
    };

    return { userId: decoded.userId, userRole: decoded.role };
  } catch (error) {
    return null;
  }
}
