import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { verifyToken } from "@/lib/auth";
import OpenAI from "openai";

const client = new OpenAI({
  baseURL: "https://api.tokenfactory.nebius.com/v1/",
  apiKey: process.env.NEBIUS_API_KEY || "",
});

export async function POST(req: NextRequest) {
  try {
    const auth = verifyToken(req);

    if (!auth) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { prompt } = await req.json();

    if (!prompt) {
      return NextResponse.json(
        { error: "Prompt is required" },
        { status: 400 }
      );
    }

    try {
      // Generate actual image using Nebius AI (Flux Schnell model)
      const response = await client.images.generate({
        model: "black-forest-labs/flux-schnell",
        prompt: prompt,
      });

      // Get the generated image URL
      const imageURL = response.data?.[0]?.url;

      if (!imageURL) {
        throw new Error("No image URL returned from API");
      }

      return NextResponse.json({
        imageURL,
        prompt,
        message: "Image generated successfully",
        model: "black-forest-labs/flux-schnell",
      });
    } catch (apiError) {
      console.error("Nebius API error:", apiError);

      // Fallback to placeholder if API fails
      const imageURL = `https://via.placeholder.com/512x512/8B5CF6/FFFFFF?text=${encodeURIComponent(
        prompt.slice(0, 50)
      )}`;

      return NextResponse.json({
        imageURL,
        prompt,
        message: "Using placeholder image (API unavailable)",
        model: "placeholder",
        error: apiError instanceof Error ? apiError.message : "Unknown error",
      });
    }
  } catch (error) {
    console.error("Image generation error:", error);
    return NextResponse.json(
      { error: "Failed to generate image. Please try again." },
      { status: 500 }
    );
  }
}
