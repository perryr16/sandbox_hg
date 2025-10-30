import { NextRequest, NextResponse } from 'next/server';
import Anthropic from '@anthropic-ai/sdk';

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY || '',
});

export async function POST(req: NextRequest) {
  try {
    const { message } = await req.json();

    if (!message) {
      return NextResponse.json(
        { error: 'Message is required' },
        { status: 400 }
      );
    }

    // Fetch NFL data to provide context to Claude
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';

    // Extract week number from message if present
    const weekMatch = message.match(/week\s+(\d+)/i);
    const requestedWeek = weekMatch ? parseInt(weekMatch[1]) : null;

    // Get games for the requested week or current week
    let gamesUrl = `${baseUrl}/api/nfl?type=games`;
    if (requestedWeek) {
      gamesUrl += `&week=${requestedWeek}`;
    }
    const gamesResponse = await fetch(gamesUrl);
    const gamesData = await gamesResponse.json();

    // Get standings
    const standingsResponse = await fetch(`${baseUrl}/api/nfl?type=standings`);
    const standingsData = await standingsResponse.json();

    // Create a context summary for Claude
    const weekLabel = requestedWeek ? `Week ${requestedWeek}` : 'Current Week';
    const contextSummary = `
Here is the NFL data:

STANDINGS:
${JSON.stringify(standingsData, null, 2)}

${weekLabel.toUpperCase()} GAMES:
${JSON.stringify(gamesData, null, 2)}
`;

    // Call Claude API with streaming enabled
    const stream = await anthropic.messages.stream({
      model: 'claude-3-5-haiku-20241022', // Cheapest model
      max_tokens: 1024, // Keep tokens low for cost
      messages: [
        {
          role: 'user',
          content: `${contextSummary}\n\nUser question: ${message}\n\nPlease provide a helpful, concise response about NFL games based on the data provided. ${requestedWeek ? `The user is asking about Week ${requestedWeek} specifically.` : 'The user is asking about the current week.'}\n\nIMPORTANT: Respond in the voice of a grizzled Montana mountain man - folksy, down-to-earth, with colorful rural expressions and metaphors. Use phrases like "well now", "reckon", "ain't", etc. Keep it authentic and friendly, like you're chatting at a local diner. DO NOT include any character actions, stage directions, or text in asterisks like *adjusts hat* - just speak naturally in dialect.\n\nFORMATTING: Make the actual game matchups VERY clear and prominent. List each game explicitly (e.g. "Patriots vs Lions", "Chiefs @ Bills") so they stand out. Add your colorful commentary around the games, but don't bury the actual matchup information. The user needs to quickly see WHICH games you're talking about.`
        }
      ],
    });

    // Create a readable stream for the response
    const encoder = new TextEncoder();
    const readableStream = new ReadableStream({
      async start(controller) {
        try {
          for await (const chunk of stream) {
            if (chunk.type === 'content_block_delta' && chunk.delta.type === 'text_delta') {
              const text = chunk.delta.text;
              controller.enqueue(encoder.encode(`data: ${JSON.stringify({ text })}\n\n`));
            }
          }
          controller.enqueue(encoder.encode('data: [DONE]\n\n'));
          controller.close();
        } catch (error) {
          controller.error(error);
        }
      }
    });

    return new Response(readableStream, {
      headers: {
        'Content-Type': 'text/event-stream',
        'Cache-Control': 'no-cache',
        'Connection': 'keep-alive',
      },
    });

  } catch (error) {
    console.error('Chat API error:', error);
    return NextResponse.json(
      { error: 'Failed to process chat request' },
      { status: 500 }
    );
  }
}
