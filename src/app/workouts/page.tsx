
'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ChevronLeft, Wind, Home, Dumbbell } from 'lucide-react';
import Link from 'next/link';
import { useTranslation } from '@/hooks/use-translation';

export default function WorkoutsPage() {
  const { t } = useTranslation();
  return (
    <div className="bg-background flex-1 flex flex-col">
       <header className="sticky top-0 bg-background/80 backdrop-blur-sm z-10 p-4 border-b flex items-center gap-4">
        <Button asChild variant="ghost" size="icon">
            <Link href="/">
                <ChevronLeft className="h-6 w-6" />
            </Link>
        </Button>
        <h1 className="text-xl font-headline font-bold text-primary text-center">
            {t('workouts')}
        </h1>
      </header>
      <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6">
        <Card>
            <CardHeader>
                 <div className="flex items-center gap-4">
                    <Home className="h-6 w-6 text-primary" />
                    <CardTitle className="font-headline text-2xl">{t('lightWorkouts')}</CardTitle>
                </div>
                <CardDescription>
                    {t('lightWorkoutsDesc')}
                </CardDescription>
            </CardHeader>
            <CardContent>
                <p className="text-muted-foreground">{t('lightWorkoutsComingSoon')}</p>
            </CardContent>
        </Card>
        <Card>
            <CardHeader>
                <div className="flex items-center gap-4">
                    <Wind className="h-6 w-6 text-primary" />
                    <CardTitle className="font-headline text-2xl">{t('natureWorkouts')}</CardTitle>
                </div>
                <CardDescription>
                    {t('natureWorkoutsDesc')}
                </CardDescription>
            </CardHeader>
            <CardContent>
                <p className="text-muted-foreground">{t('natureWorkoutsComingSoon')}</p>
            </CardContent>
        </Card>
         <Card>
            <CardHeader>
                 <div className="flex items-center gap-4">
                    <Dumbbell className="h-6 w-6 text-primary" />
                    <CardTitle className="font-headline text-2xl">{t('gymCoach')}</CardTitle>
                </div>
                <CardDescription>
                    {t('gymCoachDesc')}
                </CardDescription>
            </CardHeader>
            <CardContent>
                <p className="text-muted-foreground">{t('gymCoachComingSoon')}</p>
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
