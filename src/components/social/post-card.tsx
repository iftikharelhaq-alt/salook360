
"use client";

import { useState } from 'react';
import type { Post } from "@/lib/types";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { ThumbsUp, Bookmark } from "lucide-react";
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';
import Link from 'next/link';
import { useTranslation } from '@/hooks/use-translation';

export function PostCard({ post }: { post: Post }) {
  const { toast } = useToast();
  const { t } = useTranslation();
  const [isBookmarked, setIsBookmarked] = useState(false);

  const handleSupport = () => {
    toast({
      title: t('supportShown'),
      description: t('supportShownDesc', { name: post.user.name }),
    });
  }

  const handleSaveToJournal = () => {
    setIsBookmarked(!isBookmarked);
    if (!isBookmarked) {
        toast({
            title: t('savedToJournal'),
            description: t('savedToJournalDesc'),
        });
    } else {
         toast({
            title: t('removedFromJournal'),
            description: t('removedFromJournalDesc'),
        });
    }
  }

  return (
    <Card className="overflow-hidden">
      <CardHeader className="flex-row items-center gap-3 space-y-0 p-4 bg-card">
        <Link href={`/profile/${post.user.id}`}>
            <Avatar className="w-12 h-12">
              <AvatarImage src={post.user.avatarUrl} alt={post.user.name} />
              <AvatarFallback>{post.user.name.charAt(0)}</AvatarFallback>
            </Avatar>
        </Link>
        <div className="flex flex-col">
            <Link href={`/profile/${post.user.id}`} className="font-semibold text-base hover:underline">{post.user.name}</Link>
            <span className="text-xs text-muted-foreground">{post.timestamp}</span>
        </div>
      </CardHeader>
      <CardContent className="p-4">
        <p className="text-base">{post.content}</p>
      </CardContent>
      <CardFooter className="p-2 bg-card border-t grid grid-cols-2 gap-1">
        <Button variant="ghost" size="sm" onClick={handleSupport} className="flex-1 flex items-center gap-2 text-muted-foreground hover:text-primary">
          <ThumbsUp className="h-5 w-5" />
          <span>{t('support')}</span>
        </Button>
        <Button variant="ghost" size="sm" onClick={handleSaveToJournal} className="flex-1 flex items-center gap-2 text-muted-foreground hover:text-accent">
          <Bookmark className={cn("h-5 w-5", isBookmarked && "fill-accent text-accent")} />
          <span>{isBookmarked ? t('saved') : t('save')}</span>
        </Button>
      </CardFooter>
    </Card>
  );
}
