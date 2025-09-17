
'use client';

import { useState, useRef, useEffect, useActionState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ChevronLeft, Send, User } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Input } from '@/components/ui/input';
import Logo from '@/components/logo';
import { getChatResponse } from '@/lib/actions';
import { Skeleton } from '@/components/ui/skeleton';
import { cn } from '@/lib/utils';
import type { Message } from '@/lib/types';


const initialMessages: Message[] = [
    {
        role: 'model',
        content: [{ text: "Assalamu alaikum! I am SALOOK360 AI, your personal life coach. How can I help you on your journey of faith, fitness, and focus today?" }],
    }
];

const initialState = {
  error: null,
  response: null,
};

export default function AiChatPage() {
    const [messages, setMessages] = useState<Message[]>(initialMessages);
    const [input, setInput] = useState('');
    const [state, formAction, isPending] = useActionState(getChatResponse, initialState);
    const scrollAreaRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (state.response) {
            setMessages(prev => [...prev, { role: 'model', content: [{ text: state.response as string }] }]);
        }
        if (state.error) {
            setMessages(prev => [...prev, { role: 'model', content: [{ text: "I'm sorry, I encountered an error. Please try again." }] }]);
        }
    }, [state]);

    useEffect(() => {
        if (scrollAreaRef.current) {
            scrollAreaRef.current.scrollTo({
                top: scrollAreaRef.current.scrollHeight,
                behavior: 'smooth',
            });
        }
    }, [messages, isPending]);

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const currentMessage = input;
        if (!currentMessage.trim() || isPending) return;

        const userMessage: Message = { role: 'user', content: [{ text: currentMessage }] };
        const newMessages = [...messages, userMessage];
        setMessages(newMessages);
        
        // Filter out the initial greeting and map to the format expected by the action
        const history = newMessages
            .filter(m => m.content[0].text !== initialMessages[0].content[0].text)
            .map(m => ({
                role: m.role,
                content: m.content[0].text,
            }));

        const formData = new FormData();
        formData.append('message', currentMessage);
        formData.append('history', JSON.stringify(history));

        formAction(formData);
        
        setInput('');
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
                                <p>{message.content[0].text}</p>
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
