

import { mockFeed, challengeCategories } from "@/lib/mock-data";
import { PostCard } from "./post-card";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Textarea } from "../ui/textarea";
import { Button } from "../ui/button";
import { Send, Users, Shield, Trophy } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Link from "next/link";

export function SocialHubView({ header }: { header: React.ReactNode }) {
  return (
    <div className="bg-background flex-1 flex flex-col">
      {header}
      <div className="flex-1 overflow-y-auto">
        <Tabs defaultValue="feed" className="w-full flex flex-col h-full">
            <TabsList className="grid w-full grid-cols-3 sticky top-0 bg-background z-10 rounded-none">
                <TabsTrigger value="feed">
                    <Users className="mr-2" /> Feed
                </TabsTrigger>
                <TabsTrigger value="buddy">
                    <Shield className="mr-2" /> Buddy
                </TabsTrigger>
                <TabsTrigger value="challenges">
                    <Trophy className="mr-2" /> Challenges
                </TabsTrigger>
            </TabsList>
            <TabsContent value="feed" className="flex-1">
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
            </TabsContent>
            <TabsContent value="buddy" className="flex-1">
                 <div className="p-4 md:p-6 text-center">
                    <h2 className="text-lg font-semibold">Accountability Buddy</h2>
                    <p className="text-muted-foreground mt-2">Coming soon! Pair up with a buddy to stay motivated.</p>
                </div>
            </TabsContent>
            <TabsContent value="challenges" className="flex-1">
                 <div className="p-4 md:p-6 space-y-4">
                    <h2 className="text-2xl font-headline text-primary text-center mb-4">Join a Challenge</h2>
                    {challengeCategories.map((category) => {
                       const Icon = category.icon;
                       return (
                        <Link href={category.href} key={category.title}>
                            <Card className="hover:border-primary transition-colors">
                                <CardHeader className="flex flex-row items-center gap-4">
                                    <Icon className="h-8 w-8 text-primary"/>
                                    <div>
                                        <CardTitle className="font-headline text-xl">{category.title}</CardTitle>
                                        <CardDescription>{category.description}</CardDescription>
                                    </div>
                                </CardHeader>
                            </Card>
                        </Link>
                       )
                    })}
                </div>
            </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
