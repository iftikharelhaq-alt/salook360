
'use client';

import { format } from 'date-fns';
import { cn } from '@/lib/utils';
import type { Message } from '@/lib/types';
import { Check, CheckCheck } from 'lucide-react';

interface MessageBubbleProps {
  message: Message & { text: string };
  isMe: boolean;
}

export function MessageBubble({ message, isMe }: MessageBubbleProps) {
  const alignment = isMe ? 'justify-end' : 'justify-start';
  const bubbleColor = isMe
    ? 'bg-primary text-primary-foreground'
    : 'bg-muted text-muted-foreground';
  
  const statusIcon = () => {
      if (!isMe) return null;
      switch(message.status) {
          case 'delivered': return <CheckCheck className="h-4 w-4" />;
          case 'sent': return <Check className="h-4 w-4" />;
          default: return null;
      }
  }

  return (
    <div className={cn('flex', alignment)}>
      <div className={cn('max-w-xs md:max-w-md lg:max-w-lg px-4 py-2 rounded-2xl', bubbleColor)}>
        <p className="text-base whitespace-pre-wrap">{message.text}</p>
        <div className="flex items-center justify-end gap-1 mt-1">
            <span className={cn("text-xs opacity-70", isMe ? 'text-primary-foreground/70' : 'text-muted-foreground/70' )}>
                {format(new Date(message.timestamp), 'p')}
            </span>
            {statusIcon()}
        </div>
      </div>
    </div>
  );
}
