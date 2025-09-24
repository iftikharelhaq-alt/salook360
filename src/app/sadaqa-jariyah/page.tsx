
'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ChevronLeft, Gift, Users, Award, Share2, Edit, Send } from 'lucide-react';
import Link from 'next/link';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useTranslation } from '@/hooks/use-translation';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';


export default function ReferralsPage() {
  const { t } = useTranslation();
  const { toast } = useToast();

  const handleNotify = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "You're on the list!",
      description: "We'll notify you as soon as the Sadaqa Jariyah program launches.",
    });
    (e.target as HTMLFormElement).reset();
  }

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
        <div className="p-4 md:p-6 flex items-center justify-center min-h-[calc(100vh-150px)]">
           <Card className="w-full max-w-md text-center">
                <CardHeader className="items-center">
                    <div className='p-4 bg-accent/10 rounded-full mb-2'>
                        <Gift className="h-12 w-12 text-accent"/>
                    </div>
                    <CardTitle className="font-headline text-2xl">The Ripple Effect of Goodness is Coming</CardTitle>
                    <CardDescription>
                        Soon, you'll be able to invite friends to share in the barakah of mindful growth, and dedicated community leaders can apply to become beacons of change. Every share, a continuous reward.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <p className="font-semibold mb-4">Be the first to know.</p>
                    <form onSubmit={handleNotify} className="flex items-center gap-2">
                        <Input type="email" placeholder="Your email address" required />
                        <Button type="submit" size="icon">
                            <Send className="h-4 w-4" />
                        </Button>
                    </form>
                </CardContent>
            </Card>
        </div>
      </ScrollArea>
    </div>
  );
}
