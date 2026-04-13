"use client";

import { useState, useEffect, useRef, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ChevronLeft } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { mockUsers } from '@/lib/mock-data';
import type { Message } from '@/lib/types';
import { MessageList } from '@/components/chat/message-list';
import { ChatInput } from '@/components/chat/chat-input';
import { getChatId } from '@/lib/utils';
import { useRequireAuth } from "@/hooks/useRequireAuth";

// Note: In a real app, you would get the current user from an auth context
const currentUserId = 'u5';

function ChatPageContents({ params }: { params: { chatId: string } }) {
  const { user, loading } = useRequireAuth();
  const searchParams = useSearchParams();
  const buddyId = searchParams.get('buddyId');

  const [messages, setMessages] = useState<Message[]>([]);
  const buddy = mockUsers.find(u => u.id === buddyId);

  // This is a mock of real-time functionality
  useEffect(() => {
    // In a real app, you would set up a Firestore listener here.
    // For now, we'll just set an empty array.
    setMessages([]);
  }, [params.chatId]);

  const handleSendMessage = (encryptedText: string) => {
    // This is a mock function.
    // In a real app, you'd add the encrypted message to Firestore.
    const newMessage: Message = {
        id: `msg-${Date.now()}`,
        senderId: currentUserId,
        recipientId: buddyId!,
        encryptedText: encryptedText,
        timestamp: new Date(),
        status: 'sent',
    };
    console.log("Sending mocked message to Firestore:", newMessage);
    setMessages(prev => [...prev, newMessage]);
  };

  if (loading) return (
    <div style={{ 
      display: "flex", 
      alignItems: "center", 
      justifyContent: "center", 
      height: "100vh" 
    }}>
      <p>Loading...</p>
    </div>
  );
  
  if (!buddy) {
    return <div className="p-4 text-center">Buddy not found.</div>;
  }
  
  // Ensure chatId is consistent
  const expectedChatId = getChatId(currentUserId, buddy.id);
  if (params.chatId !== expectedChatId) {
      // Or redirect to the correct one
      return <div className="p-4 text-center">Invalid chat session.</div>;
  }

  return (
    <div className="bg-background flex flex-col h-full">
      <header className="sticky top-0 bg-background/80 backdrop-blur-sm z-10 p-2 border-b flex items-center gap-2">
        <Button asChild variant="ghost" size="icon">
          <Link href="/">
            <ChevronLeft className="h-6 w-6" />
          </Link>
        </Button>
        <Avatar>
            <AvatarImage src={buddy.avatarUrl} />
            <AvatarFallback>{buddy.name.charAt(0)}</AvatarFallback>
        </Avatar>
        <h1 className="text-lg font-bold text-primary">
          {buddy.name}
        </h1>
      </header>
      
      <MessageList messages={messages} buddyId={buddyId!} currentUserId={currentUserId} />
      
      <ChatInput chatId={params.chatId} senderId={currentUserId} recipientId={buddyId!} onSendMessage={handleSendMessage} />
    </div>
  );
}

export default function ChatPage({ params }: { params: { chatId: string } }) {
    return (
        <Suspense fallback={<div className="p-4 text-center">Loading...</div>}>
            <ChatPageContents params={params} />
        </Suspense>
    )
}
