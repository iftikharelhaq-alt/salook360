
// src/app/api/chat/route.ts (App Router style)
import { NextResponse } from "next/server";
import { chat } from "@/lib/actions";
import type { Message } from "@/lib/types";

export async function POST(req: Request) {
  try {
    const { messages }: { messages: Message[] } = await req.json();

    if (!messages || messages.length === 0) {
        return NextResponse.json({ reply: "Messages are required." }, { status: 400 });
    }

    const reply = await chat({ messages });

    return NextResponse.json({ reply });
  } catch (err: any) {
    console.error("Chat error:", err);
    return NextResponse.json({ reply: "⚠️ Error reaching AI. Try again later." }, { status: 500 });
  }
}
