// app/api/newsletter/route.ts
import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  const { frequency } = await req.json();

  // Example payload to Make.com webhook
  const makeResponse = await fetch('https://hook.us1.make.com/your-webhook-id', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ frequency })
  });

  const result = await makeResponse.json();

  // result.preview could be AI-generated digest returned from Make.com
  return NextResponse.json({ preview: result.preview || 'No preview available.' });
}
