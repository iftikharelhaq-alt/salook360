
'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ChevronLeft, Users, Award, Share2, Edit } from 'lucide-react';
import Link from 'next/link';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useTranslation } from '@/hooks/use-translation';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

export default function ReferralsPage() {
  const { t } = useTranslation();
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
                        <CardHeader className="items-center text-center">
                            <div className='p-4 bg-primary/10 rounded-full mb-2'>
                                <Users className="h-10 w-10 text-primary"/>
                            </div>
                            <CardTitle className="font-headline">Share the Barakah</CardTitle>
                            <CardDescription>Invite your friends to join SALOOK360. For every friend that signs up, you both get rewarded in your journey towards growth.</CardDescription>
                        </CardHeader>
                        <CardContent className="text-center">
                            <p className="text-sm text-muted-foreground mb-4">Your unique referral link:</p>
                            <div className="p-2 bg-muted rounded-lg flex items-center justify-between">
                                <p className="text-sm font-mono text-muted-foreground truncate">salook360.com/join/u5-ref</p>
                                <Button size="sm" variant="secondary">Copy</Button>
                            </div>
                        </CardContent>
                        <CardContent>
                            <Button className="w-full">
                                <Share2 className="mr-2 h-4 w-4"/>
                                Share Your Link
                            </Button>
                        </CardContent>
                    </Card>
                </TabsContent>
                <TabsContent value="ambassador">
                     <Card>
                        <CardHeader className="items-center text-center">
                             <div className='p-4 bg-accent/10 rounded-full mb-2'>
                                <Award className="h-10 w-10 text-accent"/>
                            </div>
                            <CardTitle className="font-headline">Become an Ambassador</CardTitle>
                            <CardDescription>Are you a creator, influencer, or community leader? Join our Ambassador Program to spread mindful growth and earn special rewards.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4 text-left">
                            <h3 className='font-semibold text-lg'>Program Benefits:</h3>
                            <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                                <li>Exclusive access to new features.</li>
                                <li>Special badge on your profile.</li>
                                <li>Commission on premium subscriptions you refer.</li>
                                <li>Direct collaboration with the SALOOK360 team.</li>
                            </ul>
                        </CardContent>
                         <CardContent>
                            <Button variant="outline" className="w-full">
                                <Edit className="mr-2 h-4 w-4"/>
                                Apply Now
                            </Button>
                        </CardContent>
                    </Card>
                </TabsContent>
            </Tabs>
        </div>
      </ScrollArea>
    </div>
  );
}
