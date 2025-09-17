
"use client";

import React, { useState, useEffect } from "react";
import { chat } from "@/lib/actions";
import type { Message } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import Logo from "@/components/logo";
import { ChevronLeft, Send } from "lucide-react";
import Link from "next/link";
import { Skeleton } from "@/components/ui/skeleton";

export default function AIChatPage() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);
  const scrollAreaRef = React.useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollAreaRef.current) {
        scrollAreaRef.current.scrollTo({
            top: scrollAreaRef.current.scrollHeight,
            behavior: "smooth"
        });
    }
  }, [messages]);

  async function sendMessage() {
    if (!input.trim()) return;

    const newMessages: Message[] = [...messages, { role: "user", content: input }];
    setMessages(newMessages);
    setLoading(true);
    setInput("");

    try {
      const reply = await chat({ messages: newMessages });
      const aiMsg = { role: "model", content: reply };
      setMessages((m) => [...m, aiMsg]);
    } catch (err) {
      console.error(err);
      setMessages((m) => [
        ...m,
        { role: "model", content: "⚠️ Sorry, I had trouble answering. Try again later." },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="bg-background flex flex-col h-full">
      <header className="sticky top-0 bg-background/80 backdrop-blur-sm z-10 p-4 border-b flex items-center gap-4">
        <Button asChild variant="ghost" size="icon">
          <Link href="/">
            <ChevronLeft className="h-6 w-6" />
          </Link>
        </Button>
        <div className="flex items-center gap-3">
          <Logo />
          <div>
            <h1 className="text-lg font-headline font-bold text-primary">
              SALOOK360 AI
            </h1>
            <p className="text-xs text-muted-foreground flex items-center gap-1.5">
                <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                </span>
                Online
            </p>
          </div>
        </div>
      </header>
      <ScrollArea className="flex-1" ref={scrollAreaRef}>
        <div className="p-4 space-y-4">
          {messages.map((m, i) => (
            <div
              key={i}
              className={`flex items-end gap-2 ${
                m.role === "user" ? "justify-end" : "justify-start"
              }`}
            >
              {m.role === "model" && (
                <Avatar className="h-8 w-8">
                    <div className="h-full w-full bg-primary flex items-center justify-center p-1.5">
                        <Logo />
                    </div>
                </Avatar>
              )}
              <div
                className={`max-w-xs md:max-w-md rounded-xl px-4 py-3 text-base ${
                  m.role === "user"
                    ? "bg-primary text-primary-foreground rounded-br-none"
                    : "bg-card border rounded-bl-none"
                }`}
              >
                {m.content}
              </div>
            </div>
          ))}
          {loading && (
             <div className="flex items-end gap-2 justify-start">
                <Avatar className="h-8 w-8">
                     <div className="h-full w-full bg-primary flex items-center justify-center p-1.5">
                        <Logo />
                    </div>
                </Avatar>
                <div className="max-w-xs md:max-w-md rounded-xl px-4 py-3 bg-card border rounded-bl-none space-y-2">
                    <Skeleton className="h-4 w-20" />
                </div>
            </div>
          )}
        </div>
      </ScrollArea>
      <div className="p-4 bg-card border-t">
        <div className="flex items-center gap-2">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
            placeholder="Ask SALOOK360..."
            className="flex-1 text-base md:text-sm"
            disabled={loading}
          />
          <Button onClick={sendMessage} disabled={loading || !input.trim()} size="icon">
            <Send className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </div>
  );
}
