import { NextResponse } from 'next/server';
import { SYSTEM_PROMPT } from '@/data/resume';

export async function POST(req: Request) {
  try {
    const { message } = await req.json();
    const apiKey = process.env.DEEPSEEK_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        { reply: "Error: DEEPSEEK_API_KEY is not set in the server environment." },
        { status: 500 }
      );
    }

    const response = await fetch("https://api.deepseek.com/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: "deepseek-chat",
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          { role: "user", content: message }
        ],
        stream: false
      })
    });

    if (!response.ok) {
      const errorData = await response.json();
      return NextResponse.json(
        { reply: `System Error: ${errorData.error?.message || response.statusText}` },
        { status: response.status }
      );
    }

    const data = await response.json();
    const reply = data.choices[0].message.content;

    return NextResponse.json({ reply });

  } catch (error) {
    console.error("API Error:", error);
    return NextResponse.json(
      { reply: "System Malfunction: Internal Server Error." },
      { status: 500 }
    );
  }
}
