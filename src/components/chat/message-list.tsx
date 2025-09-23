
'use client';

import { useEffect, useRef, useState } from 'react';
import type { Message } from '@/lib/types';
import { MessageBubble } from './message-bubble';
import { getChatId } from '@/lib/utils';
import { decrypt } from '@/lib/crypto';
import { Skeleton } from '../ui/skeleton';

interface MessageListProps {
    messages: Message[];
    buddyId: string;
    currentUserId: string;
}

export function MessageList({ messages: initialMessages, buddyId, currentUserId }: MessageListProps) {
    const [decryptedMessages, setDecryptedMessages] = useState<Record<string, string>>({});
    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const decryptMessages = async () => {
            const chatId = getChatId(currentUserId, buddyId);
            const newDecrypted: Record<string, string> = {};
            for (const message of initialMessages) {
                if (!decryptedMessages[message.id]) {
                    try {
                        const decryptedText = await decrypt(message.encryptedText, chatId);
                        newDecrypted[message.id] = decryptedText;
                    } catch (e) {
                        console.error("Failed to decrypt message", message.id, e);
                        newDecrypted[message.id] = "[Failed to decrypt message]";
                    }
                }
            }
            setDecryptedMessages(prev => ({...prev, ...newDecrypted}));
        };

        if (initialMessages.length > 0) {
            decryptMessages();
        }
    }, [initialMessages, currentUserId, buddyId, decryptedMessages]);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [decryptedMessages]);

    return (
        <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4">
            {initialMessages.map(message => {
                const decryptedText = decryptedMessages[message.id];
                return decryptedText !== undefined ? (
                    <MessageBubble
                        key={message.id}
                        message={{...message, text: decryptedText }}
                        isMe={message.senderId === currentUserId}
                    />
                ) : (
                    <Skeleton key={message.id} className="h-10 w-48 rounded-lg" />
                );
            })}
        </div>
    );
}

