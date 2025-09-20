
'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ChevronLeft, BookHeart, CalendarDays, UtensilsCrossed } from 'lucide-react';
import Link from 'next/link';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useTranslation } from '@/hooks/use-translation';

export default function DietPage() {
  const { t } = useTranslation();
  return (
    <div className="bg-background flex flex-col h-full">
       <header className="sticky top-0 bg-background/80 backdrop-blur-sm z-10 p-4 border-b flex items-center gap-4">
        <Button asChild variant="ghost" size="icon">
            <Link href="/">
                <ChevronLeft className="h-6 w-6" />
            </Link>
        </Button>
        <h1 className="text-xl font-headline font-bold text-primary text-center">
            {t('healthyDiet')}
        </h1>
      </header>
      <ScrollArea className="flex-1">
        <div className="p-4 md:p-6 space-y-6">
            <Card>
                <CardHeader>
                    <div className="flex items-center gap-4">
                        <BookHeart className="h-6 w-6 text-primary" />
                        <CardTitle className="font-headline text-2xl">{t('sunnahInspiredDiet')}</CardTitle>
                    </div>
                    <CardDescription>
                        {t('sunnahInspiredDietDesc')}
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground">{t('sunnahDietComingSoon')}</p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <div className="flex items-center gap-4">
                        <CalendarDays className="h-6 w-6 text-primary" />
                        <CardTitle className="font-headline text-2xl">{t('mealPlans')}</CardTitle>
                    </div>
                    <CardDescription>
                        {t('mealPlansDesc')}
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground">{t('mealPlansComingSoon')}</p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <div className="flex items-center gap-4">
                        <UtensilsCrossed className="h-6 w-6 text-primary" />
                        <CardTitle className="font-headline text-2xl">{t('recipeFinder')}</CardTitle>
                    </div>
                    <CardDescription>
                        {t('recipeFinderDesc')}
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground">{t('recipeFinderComingSoon')}</p>
                </CardContent>
            </Card>
        </div>
      </ScrollArea>
    </div>
  );
}
