import { NextRequest, NextResponse } from 'next/server';
import { sendMessage } from '@/lib/claude';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { messages } = body;

    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json(
        { error: 'Invalid request: messages array required' },
        { status: 400 }
      );
    }

    // Check API key
    if (!process.env.ANTHROPIC_API_KEY) {
      return NextResponse.json(
        { error: 'API key not configured' },
        { status: 500 }
      );
    }

    // Rate limiting (simple in-memory check - 50 messages per session)
    if (messages.length > 50) {
      return NextResponse.json(
        { error: 'Message limit reached for this session' },
        { status: 429 }
      );
    }

    // Send to Claude API
    const result = await sendMessage(messages);

    if (!result.success) {
      return NextResponse.json(
        { error: result.error || 'Failed to get response' },
        { status: 500 }
      );
    }

    return NextResponse.json({
      message: result.message,
      success: true,
    });

  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
