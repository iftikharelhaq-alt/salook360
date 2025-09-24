
'use client';

import { mockFeed, challengeCategories, mockBuddyRequests, mockUsers, mockSharedRoutines } from "@/lib/mock-data";
import { PostCard } from "./post-card";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Textarea } from "../ui/textarea";
import { Button } from "../ui/button";
import { Send, Users, Shield, Trophy, PlusCircle, UserCheck, UserPlus, Wand2, Mail, MessageSquare } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Link from "next/link";
import { CreateChallengeDialog } from "../challenges/create-challenge-dialog";
import { BuddyRequests } from "./buddy-requests";
import { MyBuddies, SentProposals, PendingProposals, ChatListView } from "./my-buddy";
import { useTranslation } from "@/hooks/use-translation";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "../ui/sheet";
import { Badge } from "../ui/badge";
import { ProposeRoutineDialog } from "./propose-routine-dialog";
import { useState } from "react";

const currentUserId = 'u5';

export function SocialHubView({ header }: { header: React.ReactNode }) {
  const { t } = useTranslation();
  const [isProposeOpen, setProposeOpen] = useState(false);
  const currentUser = mockUsers.find(u => u.id === currentUserId);
  const pendingRequestsCount = mockBuddyRequests.filter(r => r.status === 'pending').length;
  const pendingProposalsCount = mockSharedRoutines.filter(r => r.proposeeId === currentUserId && r.status === 'pending').length;

  const handleRoutineProposed = () => {
    // In a real app, this would re-fetch data. For now, we just close the dialog.
    setProposeOpen(false);
  }

  return (
    <div className="bg-background flex-1 flex flex-col">
      {header}
      <div className="flex-1 overflow-y-auto">
        <Tabs defaultValue="buddy" className="w-full flex flex-col h-full">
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
                    <Card>
                        <CardHeader>
                            <CardTitle className="font-headline text-lg">{t('manageConnections')}</CardTitle>
                        </CardHeader>
                        <CardContent className="flex justify-around items-center">
                            <Sheet>
                                <SheetTrigger asChild>
                                    <Button variant="outline" size="icon" className="rounded-full h-16 w-16 border-2 border-accent hover:bg-accent/10">
                                        <UserCheck className="h-8 w-8 text-primary"/>
                                    </Button>
                                </SheetTrigger>
                                <SheetContent>
                                    <SheetHeader>
                                        <SheetTitle className="font-headline text-primary text-2xl">{t('myBuddies')}</SheetTitle>
                                    </SheetHeader>
                                    <MyBuddies buddies={currentUser?.buddies} />
                                </SheetContent>
                            </Sheet>
                            <Sheet>
                                <SheetTrigger asChild>
                                    <div className="relative">
                                        <Button variant="outline" size="icon" className="rounded-full h-16 w-16 border-2 border-accent hover:bg-accent/10">
                                            <UserPlus className="h-8 w-8 text-primary"/>
                                        </Button>
                                        {pendingRequestsCount > 0 && (
                                            <Badge className="absolute -top-1 -right-1 px-1.5 py-0.5 h-auto bg-accent text-accent-foreground">{pendingRequestsCount}</Badge>
                                        )}
                                    </div>
                                </SheetTrigger>
                                <SheetContent>
                                    <SheetHeader>
                                        <SheetTitle className="font-headline text-primary text-2xl">{t('buddyRequests')}</SheetTitle>
                                    </SheetHeader>
                                    <BuddyRequests requests={mockBuddyRequests} />
                                </SheetContent>
                            </Sheet>
                             <Sheet>
                                <SheetTrigger asChild>
                                     <div className="relative">
                                        <Button variant="outline" size="icon" className="rounded-full h-16 w-16 border-2 border-accent hover:bg-accent/10">
                                            <MessageSquare className="h-8 w-8 text-primary"/>
                                        </Button>
                                        {/* {pendingProposalsCount > 0 && (
                                            <Badge className="absolute -top-1 -right-1 px-1.5 py-0.5 h-auto">{pendingProposalsCount}</Badge>
                                        )} */}
                                    </div>
                                </SheetTrigger>
                                <SheetContent>
                                    <SheetHeader>
                                        <SheetTitle className="font-headline text-primary text-2xl">{t('messages')}</SheetTitle>
                                    </SheetHeader>
                                    <ChatListView buddies={currentUser?.buddies} />
                                </SheetContent>
                            </Sheet>
                        </CardContent>
                    </Card>

                    <ProposeRoutineDialog 
                        open={isProposeOpen}
                        onOpenChange={setProposeOpen}
                        onRoutineProposed={handleRoutineProposed}
                        buddies={currentUser?.buddies || []}
                    >
                         <Button variant="outline" className="w-full border-dashed border-2 text-lg py-8 flex-col h-auto">
                            <Wand2 className="h-8 w-8 mb-2 text-accent" />
                            <span className="font-headline">{t('proposeRoutineToBuddy')}</span>
                        </Button>
                    </ProposeRoutineDialog>

                    <Sheet>
                        <SheetTrigger asChild>
                            <Button variant="outline" className="w-full">
                                <Send className="mr-2" />
                                {t('sentProposals')}
                            </Button>
                        </SheetTrigger>
                        <SheetContent>
                            <SheetHeader>
                                <SheetTitle className="font-headline text-primary text-2xl">{t('sentProposals')}</SheetTitle>
                            </SheetHeader>
                            <SentProposals />
                        </SheetContent>
                    </Sheet>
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
