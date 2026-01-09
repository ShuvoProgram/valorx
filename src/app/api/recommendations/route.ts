import { NextRequest, NextResponse } from 'next/server';
import { GoogleGenAI, Type } from "@google/genai";

// Initialize AI with API key (server-side only)
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });

export async function POST(request: NextRequest) {
  try {
    const { preferences } = await request.json();
    
    if (!preferences || typeof preferences !== 'string') {
      return NextResponse.json(
        { error: 'Invalid preferences' },
        { status: 400 }
      );
    }

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Suggest 3 fictional tactical shooter game titles and a one-sentence hook based on these preferences: ${preferences}. Format as JSON.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              reason: { type: Type.STRING }
            },
            required: ["title", "reason"]
          }
        }
      }
    });
    
    const text = response.text || '[]';
    const recommendations = JSON.parse(text);
    
    return NextResponse.json({ recommendations });
  } catch (error) {
    console.error("Gemini Error:", error);
    return NextResponse.json(
      { error: 'Failed to get recommendations', recommendations: [] },
      { status: 500 }
    );
  }
}
