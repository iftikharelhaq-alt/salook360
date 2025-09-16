
"use client";

import { useState } from 'react';
import type { Post } from "@/lib/types";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Heart, ThumbsUp, Bookmark } from "lucide-react";
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';

export function PostCard({ post }: { post: Post }) {
  const { toast } = useToast();
  const [isLiked, setIsLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(post.likes);
  const [isBookmarked, setIsBookmarked] = useState(false);

  const handleLike = () => {
    if (isLiked) {
      setLikeCount(prev => prev - 1);
    } else {
      setLikeCount(prev => prev + 1);
    }
    setIsLiked(prev => !prev);
  }
  
  const handleSupport = () => {
    toast({
      title: "Support Shown!",
      description: `You've shown your support for ${post.user.name}.`,
    });
  }

  const handleSaveToJournal = () => {
    setIsBookmarked(!isBookmarked);
    if (!isBookmarked) {
        toast({
            title: "Saved to Journal",
            description: "This post has been saved to your daily diary for reflection.",
        });
    } else {
         toast({
            title: "Removed from Journal",
            description: "This post has been removed from your diary.",
        });
    }
  }

  return (
    <Card className="overflow-hidden">
      <CardHeader className="flex-row items-center gap-3 space-y-0 p-4 bg-card">
        <Avatar className="w-12 h-12">
          <AvatarImage src={post.user.avatarUrl} alt={post.user.name} />
          <AvatarFallback>{post.user.name.charAt(0)}</AvatarFallback>
        </Avatar>
        <div className="flex flex-col">
            <span className="font-semibold text-base">{post.user.name}</span>
            <span className="text-xs text-muted-foreground">{post.timestamp}</span>
        </div>
      </CardHeader>
      <CardContent className="p-4">
        <p className="text-base">{post.content}</p>
      </CardContent>
      <CardFooter className="p-2 bg-card border-t grid grid-cols-3 gap-1">
        <Button variant="ghost" size="sm" onClick={handleLike} className="flex-1 flex items-center gap-2 text-muted-foreground hover:text-destructive">
          <Heart className={cn("h-5 w-5", isLiked && "fill-destructive text-destructive")} />
          <span>{likeCount}</span>
        </Button>
        <Button variant="ghost" size="sm" onClick={handleSupport} className="flex-1 flex items-center gap-2 text-muted-foreground hover:text-primary">
          <ThumbsUp className="h-5 w-5" />
          <span>Support</span>
        </Button>
        <Button variant="ghost" size="sm" onClick={handleSaveToJournal} className="flex-1 flex items-center gap-2 text-muted-foreground hover:text-accent">
          <Bookmark className={cn("h-5 w-5", isBookmarked && "fill-accent text-accent")} />
          <span>{isBookmarked ? 'Saved' : 'Save'}</span>
        </Button>
      </CardFooter>
    </Card>
  );
}
