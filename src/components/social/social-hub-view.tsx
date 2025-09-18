

'use client';

import { mockFeed, challengeCategories, mockBuddyRequests, mockUsers } from "@/lib/mock-data";
import { PostCard } from "./post-card";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Textarea } from "../ui/textarea";
import { Button } from "../ui/button";
import { Send, Users, Shield, Trophy, PlusCircle } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Link from "next/link";
import { CreateChallengeDialog } from "../challenges/create-challenge-dialog";
import { BuddyRequests } from "./buddy-requests";
import { MyBuddies } from "./my-buddy";
import { useTranslation } from "@/hooks/use-translation";

const currentUserId = 'u5';

export function SocialHubView({ header }: { header: React.ReactNode }) {
  const { t } = useTranslation();
  const currentUser = mockUsers.find(u => u.id === currentUserId);

  return (
    <div className="bg-background flex-1 flex flex-col">
      {header}
      <div className="flex-1 overflow-y-auto">
        <Tabs defaultValue="feed" className="w-full flex flex-col h-full">
            <TabsList className="grid w-full grid-cols-3 sticky top-0 bg-background z-10 rounded-none">
                <TabsTrigger value="feed">
                    <Users className="mr-2" /> {t('feed')}
                </TabsTrigger>
                <TabsTrigger value="buddy">
                    <Shield className="mr-2" /> {t('buddy')}
                </TabsTrigger>
                <TabsTrigger value="challenges">
                    <Trophy className="mr-2" /> {t('challenges')}
                </TabsTrigger>
            </TabsList>
            <TabsContent value="feed" className="flex-1">
                <div className="p-4 md:p-6 space-y-6">
                    <Card>
                        <CardContent className="p-4">
                            <div className="flex gap-4">
                                <Textarea placeholder={t('shareYourThoughts')} className="flex-1 bg-input border-0 focus-visible:ring-accent" />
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
            <TabsContent value="buddy" className="flex-1 bg-muted/20">
                 <div className="p-4 md:p-6 space-y-6">
                    <MyBuddies buddies={currentUser?.buddies} />
                    <BuddyRequests requests={mockBuddyRequests} />
                </div>
            </TabsContent>
            <TabsContent value="challenges" className="flex-1">
                 <div className="p-4 md:p-6 space-y-6">
                    <CreateChallengeDialog>
                        <Button variant="default" className="w-full">
                            <PlusCircle className="mr-2 h-4 w-4" />
                            {t('createAChallenge')}
                        </Button>
                    </CreateChallengeDialog>

                    <div>
                        <h2 className="text-2xl font-headline text-primary text-center my-4">{t('joinAChallenge')}</h2>
                        <div className="space-y-4">
                        {challengeCategories.map((category) => {
                           const Icon = category.icon;
                           return (
                            <Link href={category.href} key={category.title}>
                                <Card className="hover:border-primary transition-colors">
                                    <CardHeader className="flex flex-row items-center gap-4">
                                        <Icon className="h-8 w-8 text-primary"/>
                                        <div>
                                            <CardTitle className="font-headline text-xl">{t(category.title.toLowerCase().replace(' ', ''))}</CardTitle>
                                            <CardDescription>{t(category.title.toLowerCase().replace(' ', '') + 'Desc')}</CardDescription>
                                        </div>
                                    </CardHeader>
                                </Card>
                            </Link>
                           )
                        })}
                        </div>
                    </div>
                </div>
            </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
