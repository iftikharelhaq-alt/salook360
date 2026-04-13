"use client";

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { ChevronLeft, Gift, Users, Award, Share2, Edit, Send } from 'lucide-react';
import Link from 'next/link';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useTranslation } from '@/hooks/use-translation';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useRequireAuth } from "@/hooks/useRequireAuth";


export default function SadaqaJariyahPage() {
  const { user, loading } = useRequireAuth();
  const { t } = useTranslation();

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

  return (
    <div className="bg-background flex flex-col h-full">
       <header className="sticky top-0 bg-background/80 backdrop-blur-sm z-10 p-4 border-b flex items-center gap-4">
        <Button asChild variant="ghost" size="icon">
            <Link href="/">
                <ChevronLeft className="h-6 w-6" />
            </Link>
        </Button>
        <h1 className="text-xl font-headline font-bold text-primary text-center flex-1">
            {t('sadaqaJariyah')}
        </h1>
         <Button variant="ghost" size="icon" className="opacity-0 cursor-default">
            <ChevronLeft className="h-6 w-6" />
        </Button>
      </header>
      <ScrollArea className="flex-1">
        <div className="p-4 md:p-6">
            <Tabs defaultValue="refer" className="w-full">
                <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="refer">
                        <Users className="mr-2" /> Refer Friends
                    </TabsTrigger>
                    <TabsTrigger value="ambassador">
                        <Award className="mr-2" /> Ambassador Program
                    </TabsTrigger>
                </TabsList>
                <TabsContent value="refer">
                    <Card>
                        <CardHeader>
                            <CardTitle>Share the Barakah</CardTitle>
                            <CardDescription>Invite friends to join SALOOK360 and earn rewards for every person who starts their journey.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <p className="text-muted-foreground text-center py-4 font-semibold">Our referral program is coming soon!</p>
                        </CardContent>
                        <CardFooter>
                            <Button className="w-full" disabled>
                                <Share2 className="mr-2 h-4 w-4" /> Get Your Invite Link
                            </Button>
                        </CardFooter>
                    </Card>
                </TabsContent>
                <TabsContent value="ambassador">
                    <Card>
                        <CardHeader>
                            <CardTitle>Become a SALOOK360 Ambassador</CardTitle>
                            <CardDescription>For creators, influencers, and community leaders. Partner with us to spread mindful growth and make a lasting impact.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <p className="text-muted-foreground text-center py-4 font-semibold">The Ambassador Program is launching soon!</p>
                        </CardContent>
                         <CardFooter>
                            <Button className="w-full" disabled>
                                <Edit className="mr-2 h-4 w-4" /> Apply Now
                            </Button>
                        </CardFooter>
                    </Card>
                </TabsContent>
            </Tabs>
        </div>
      </ScrollArea>
    </div>
  );
}
