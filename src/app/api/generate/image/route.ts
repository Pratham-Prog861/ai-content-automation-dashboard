import type { NextRequest } from 'next/server';
import { NextResponse } from 'next/server';
import { verifyToken } from '@/lib/auth';
import { GoogleGenerativeAI } from '@google/generative-ai';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');

export async function POST(req: NextRequest) {
  try {
    const auth = verifyToken(req);

    if (!auth) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const { prompt } = await req.json();

    if (!prompt) {
      return NextResponse.json(
        { error: 'Prompt is required' },
        { status: 400 }
      );
    }

    try {
      // Use Gemini 2.5 Flash to enhance the image prompt
      const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });
      
      const enhancedPrompt = `Create a brief, detailed description for an AI image generator based on: "${prompt}". Include style, colors, and composition in 2-3 sentences.`;
      
      const result = await model.generateContent(enhancedPrompt);
      const imageDescription = result.response.text();

      // Using placeholder - in production, use this with DALL-E or Stable Diffusion
      const imageURL = `https://via.placeholder.com/512x512/8B5CF6/FFFFFF?text=${encodeURIComponent(prompt.slice(0, 50))}`;

      return NextResponse.json({
        imageURL,
        prompt,
        enhancedPrompt: imageDescription,
        message: 'Image prompt enhanced by Gemini 2.5 Flash',
        model: 'gemini-2.5-flash'
      });
    } catch (geminiError) {
      console.error('Gemini API error:', geminiError);
      
      // Fallback to placeholder without enhancement
      const imageURL = `https://via.placeholder.com/512x512/8B5CF6/FFFFFF?text=${encodeURIComponent(prompt.slice(0, 50))}`;
      
      return NextResponse.json({
        imageURL,
        prompt,
        message: 'Using placeholder image (Gemini enhancement unavailable)',
        model: 'placeholder'
      });
    }
  } catch (error) {
    console.error('Image generation error:', error);
    return NextResponse.json(
      { error: 'Failed to generate image. Please try again.' },
      { status: 500 }
    );
  }
}
