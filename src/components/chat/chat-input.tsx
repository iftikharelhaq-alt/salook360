
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Send } from 'lucide-react';
import { encrypt } from '@/lib/crypto';

interface ChatInputProps {
  chatId: string;
  senderId: string;
  recipientId: string;
  onSendMessage: (encryptedText: string) => void;
}

export function ChatInput({ chatId, onSendMessage }: ChatInputProps) {
  const [text, setText] = useState('');
  const [isSending, setIsSending] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;

    setIsSending(true);
    try {
        const encryptedText = await encrypt(text, chatId);
        onSendMessage(encryptedText);
        setText('');
    } catch (error) {
        console.error("Encryption failed", error);
        // Optionally show a toast to the user
    } finally {
        setIsSending(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="sticky bottom-0 bg-background p-2 border-t flex items-center gap-2">
      <Input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type a message..."
        className="flex-1 bg-input"
        disabled={isSending}
      />
      <Button type="submit" size="icon" disabled={!text.trim() || isSending}>
        <Send className="h-5 w-5" />
      </Button>
    </form>
  );
}
