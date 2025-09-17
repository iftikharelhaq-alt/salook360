
'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ChevronLeft, Send, User } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Input } from '@/components/ui/input';
import Logo from '@/components/logo';
import { Skeleton } from '@/components/ui/skeleton';
import { cn } from '@/lib/utils';
import type { Message } from '@/lib/types';
import { model } from '@/lib/firebase';
import { useToast } from '@/hooks/use-toast';

const initialMessages: Message[] = [
    {
        role: 'model',
        content: "Assalamu alaikum! I am SALOOK360 AI, your personal life coach. How can I help you on your journey of faith, fitness, and focus today?",
    }
];

export default function AiChatPage() {
    const { toast } = useToast();
    const [messages, setMessages] = useState<Message[]>(initialMessages);
    const [input, setInput] = useState('');
    const [isPending, setIsPending] = useState(false);
    const scrollAreaRef = useRef<HTMLDivElement>(null);
    
    // Maintain a chat history for the model
    const chat = useRef(model.startChat({
        history: initialMessages.map(m => ({
            role: m.role,
            parts: [{ text: m.content }]
        }))
    })).current;

    useEffect(() => {
        if (scrollAreaRef.current) {
            scrollAreaRef.current.scrollTo({
                top: scrollAreaRef.current.scrollHeight,
                behavior: 'smooth',
            });
        }
    }, [messages, isPending]);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const currentMessage = input.trim();
        if (!currentMessage || isPending) return;

        const userMessage: Message = { role: 'user', content: currentMessage };
        setMessages(prev => [...prev, userMessage]);
        setInput('');
        setIsPending(true);

        try {
            const result = await chat.sendMessage(currentMessage);
            const modelResponse = result.response.text();
            setMessages(prev => [...prev, { role: 'model', content: modelResponse }]);
        } catch (error) {
            console.error("Error sending message:", error);
            toast({
                variant: "destructive",
                title: "Error",
                description: "Could not get a response from the AI. Please check your Firebase configuration and try again.",
            });
             // Remove the user message if the API call fails to allow retry
            setMessages(prev => prev.slice(0, -1));
        } finally {
            setIsPending(false);
        }
    };

    return (
        <div className="bg-background flex flex-col h-full">
            <header className="sticky top-0 bg-background/80 backdrop-blur-sm z-10 p-4 border-b flex items-center gap-4">
                <Button asChild variant="ghost" size="icon">
                    <Link href="/">
                        <ChevronLeft className="h-6 w-6" />
                    </Link>
                </Button>
                <div className="flex items-center gap-2">
                    <Logo />
                    <h1 className="text-xl font-headline font-bold text-primary">
                        SALOOK360 AI
                    </h1>
                </div>
            </header>

            <ScrollArea className="flex-1" ref={scrollAreaRef as any}>
                <div className="p-4 md:p-6 space-y-6">
                    {messages.map((message, index) => (
                        <div key={index} className={cn("flex items-start gap-3", message.role === 'user' && "justify-end")}>
                            {message.role === 'model' && (
                                <Avatar className="w-8 h-8 border-2 border-primary">
                                    <div className="bg-primary p-1.5">
                                        <Logo />
                                    </div>
                                </Avatar>
                            )}
                            <div className={cn(
                                "max-w-[80%] rounded-xl p-3 text-base",
                                message.role === 'user'
                                    ? "bg-primary text-primary-foreground rounded-br-none"
                                    : "bg-muted text-foreground rounded-bl-none"
                            )}>
                                <p>{message.content}</p>
                            </div>
                             {message.role === 'user' && (
                                <Avatar className="w-8 h-8">
                                    <AvatarFallback><User /></AvatarFallback>
                                </Avatar>
                            )}
                        </div>
                    ))}
                    {isPending && (
                         <div className="flex items-start gap-3">
                            <Avatar className="w-8 h-8 border-2 border-primary">
                                <div className="bg-primary p-1.5">
                                    <Logo />
                                </div>
                            </Avatar>
                            <div className="bg-muted text-foreground rounded-xl p-3 space-y-2">
                                <Skeleton className="h-4 w-48" />
                                <Skeleton className="h-4 w-32" />
                            </div>
                        </div>
                    )}
                </div>
            </ScrollArea>

            <div className="p-4 border-t bg-background">
                <form
                    onSubmit={handleSubmit}
                    className="flex items-center gap-2"
                >
                    <Input
                        name="message"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="Ask for advice..."
                        className="flex-1 bg-input"
                        disabled={isPending}
                        autoComplete="off"
                    />
                    <Button type="submit" size="icon" disabled={isPending || !input.trim()}>
                        <Send className="h-5 w-5" />
                    </Button>
                </form>
            </div>
        </div>
    );
}
