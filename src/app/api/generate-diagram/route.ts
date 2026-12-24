import { NextRequest, NextResponse } from 'next/server';
import { generateDiagramImage } from '@/ai/flows/generate-diagram-image';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { description, aspectRatio } = body;

    if (!description) {
      return NextResponse.json({ error: 'Description is required' }, { status: 400 });
    }

    const result = await generateDiagramImage({ description, aspectRatio });
    return NextResponse.json(result);
  } catch (error: any) {
    console.error('[API] Diagram generation error:', error);
    return NextResponse.json(
      { error: error?.message || 'Failed to generate diagram' },
      { status: 500 }
    );
  }
}
