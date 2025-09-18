
'use client';

import { useState, useEffect, useTransition } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { ChevronLeft, Lightbulb, RefreshCw, Book, Calendar, Edit } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import { getDiaryTip } from '@/lib/actions';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { useTranslation } from '@/hooks/use-translation';


function DiaryTip() {
  const [tip, setTip] = useState("");
  const [isPending, startTransition] = useTransition();
  const [isLoadingInitial, setIsLoadingInitial] = useState(true);
  const { language, t } = useTranslation();

  const fetchTip = () => {
    startTransition(async () => {
      const result = await getDiaryTip({ language });
      setTip(result.tip);
    });
  };

  useEffect(() => {
    startTransition(async () => {
      const result = await getDiaryTip({ language });
      setTip(result.tip);
      setIsLoadingInitial(false);
    });
  }, [language]);

  return (
    <Card className="bg-gradient-to-br from-accent/80 to-amber-600 text-accent-foreground border-none shadow-lg">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-xl font-headline flex items-center gap-2">
          <Lightbulb />
          {t('writersNudge')}
        </CardTitle>
        <Button 
            variant="ghost" 
            size="icon" 
            onClick={fetchTip} 
            disabled={isPending}
            className="text-primary-foreground hover:bg-white/20 hover:text-white"
        >
          <RefreshCw className={`h-4 w-4 ${isPending ? 'animate-spin' : ''}`} />
        </Button>
      </CardHeader>
      <CardContent>
        {isLoadingInitial ? (
          <div className="space-y-2">
            <Skeleton className="h-4 w-full bg-white/30" />
            <Skeleton className="h-4 w-3/4 bg-white/30" />
          </div>
        ) : (
          <p className="text-lg font-body">
            {tip || t('loadingInspiration')}
          </p>
        )}
      </CardContent>
    </Card>
  );
}


export default function DiaryPage() {
    const { t } = useTranslation();
    const { toast } = useToast();
    const [entry, setEntry] = useState('');

    const handleSave = () => {
        // In a real app, this would save to a database.
        toast({
            title: t('entrySaved'),
            description: t('entrySavedDesc'),
        });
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
          {t('dailyDiary')}
        </h1>
         <Button variant="ghost" size="icon" className="opacity-0 cursor-default">
            <ChevronLeft className="h-6 w-6" />
        </Button>
      </header>
      <ScrollArea className="flex-1">
        <div className="p-4 md:p-6 space-y-6">
          <DiaryTip />
          
          <Card>
            <CardHeader>
                <div className="flex items-center gap-2">
                    <Edit className="h-6 w-6 text-primary" />
                    <CardTitle className="font-headline text-2xl">{t('todaysEntry')}</CardTitle>
                </div>
                <CardDescription>{t('todaysEntryDesc')}</CardDescription>
            </CardHeader>
            <CardContent>
                <Textarea 
                    placeholder={t('startWritingPlaceholder')}
                    rows={8}
                    value={entry}
                    onChange={(e) => setEntry(e.target.value)}
                />
            </CardContent>
            <CardContent>
                 <Button className="w-full" onClick={handleSave} disabled={!entry}>{t('saveEntry')}</Button>
            </CardContent>
          </Card>

           <Card>
            <CardHeader>
                <div className="flex items-center gap-2">
                    <Calendar className="h-6 w-6 text-primary" />
                    <CardTitle className="font-headline text-2xl">{t('journalArchive')}</CardTitle>
                </div>
                <CardDescription>{t('journalArchiveDesc')}</CardDescription>
            </CardHeader>
            <CardContent>
               <p className="text-muted-foreground text-center py-4">{t('journalArchiveComingSoon')}</p>
            </CardContent>
          </Card>

        </div>
      </ScrollArea>
    </div>
  );
}
