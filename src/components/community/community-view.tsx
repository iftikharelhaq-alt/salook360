
import { mockFeed } from "@/lib/mock-data";
import { PostCard } from "./post-card";
import { Card, CardContent } from "../ui/card";
import { Textarea } from "../ui/textarea";
import { Button } from "../ui/button";
import { Send } from "lucide-react";

export function CommunityView() {
  return (
    <div className="bg-background">
      <header className="sticky top-0 bg-background/80 backdrop-blur-sm z-10 p-4 border-b">
        <h1 className="text-2xl font-headline font-bold text-primary text-center">
            Community Feed
        </h1>
      </header>
      <div className="p-4 md:p-6 space-y-6">
        <Card>
            <CardContent className="p-4">
                <div className="flex gap-4">
                    <Textarea placeholder="Share your thoughts..." className="flex-1 bg-input border-0 focus-visible:ring-accent" />
                    <Button size="icon" className="h-auto aspect-square bg-primary hover:bg-primary/90">
                        <Send className="h-5 w-5"/>
                    </Button>
                </div>
            </CardContent>
        </Card>

        <div className="space-y-6">
            {mockFeed.map((post) => (
            <PostCard key={post.id} post={post} />
            ))}
        </div>
      </div>
    </div>
  );
}
