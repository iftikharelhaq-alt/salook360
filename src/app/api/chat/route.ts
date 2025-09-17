// src/app/api/chat/route.ts (App Router style)
import { NextResponse } from "next/server";
import { chat } from "@/lib/actions";

export async function POST(req: Request) {
  try {
    const { message } = await req.json();

    if (!message) {
        return NextResponse.json({ reply: "Message is required." }, { status: 400 });
    }

    // The chat flow expects an array of messages.
    // For a simple API like this, we can construct the history on the server.
    const reply = await chat({
        messages: [{ role: 'user', content: message }]
    });

    return NextResponse.json({ reply });
  } catch (err: any) {
    console.error("Chat error:", err);
    return NextResponse.json({ reply: "⚠️ Error reaching AI. Try again later." }, { status: 500 });
  }
}
