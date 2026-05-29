import { anthropic } from '@ai-sdk/anthropic';
import { convertToModelMessages, streamText, UIMessage } from 'ai';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    console.log('[chat] request body keys:', Object.keys(body));
    console.log('[chat] messages count:', body.messages?.length);

    const messages: UIMessage[] = body.messages ?? [];
    const modelMessages = await convertToModelMessages(messages);
    console.log('[chat] model messages:', JSON.stringify(modelMessages, null, 2));

    const result = streamText({
      model: anthropic('claude-sonnet-4-5'),
      system: `You are a helpful HR assistant for Castler. You help with HR-related queries and provide professional guidance on human resources matters.`,
      messages: modelMessages,
    });

    return result.toUIMessageStreamResponse();
  } catch (err) {
    console.error('[chat] error:', err);
    return new Response(JSON.stringify({ error: String(err) }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}
