
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Share2, Plus, Minus, CheckCircle, Award } from 'lucide-react';
import type { Challenge } from '@/lib/types';
import { handleAddProgress, handleJoin, handleShare, handleSubtractProgress } from '@/lib/challenge-actions';
import { challengeIcons } from '@/lib/mock-data';
import { useTranslation } from '@/hooks/use-translation';


export function ChallengeCard({ challenge }: { challenge: Challenge }) {
  const { t } = useTranslation();
  const [progress, setProgress] = useState(0);
  const [joined, setJoined] = useState(false);

  const progressPercentage = (progress / challenge.goal) * 100;
  const Icon = challengeIcons[challenge.icon];
  const isCompleted = progress >= challenge.goal;

  const onJoin = async () => {
    await handleJoin();
    setJoined(true);
  }

  const onAddProgress = async () => {
    await handleAddProgress();
    setProgress(p => Math.min(p + 1, challenge.goal));
  }

  const onSubtractProgress = async () => {
    await handleSubtractProgress();
    setProgress(p => Math.max(p - 1, 0));
  }


  if (!Icon) {
    return null;
  }

  return (
    <Card className={isCompleted ? 'border-accent' : ''}>
      <CardHeader className="flex flex-row items-start gap-4">
        <div className="p-3 bg-primary/10 rounded-lg">
            <Icon className="h-6 w-6 text-primary" />
        </div>
        <div>
          <CardTitle className="font-headline text-lg">{t(challenge.titleKey)}</CardTitle>
          <CardDescription>{t(challenge.descriptionKey)}</CardDescription>
        </div>
      </CardHeader>

      {joined && (
        <>
            <CardContent>
                <div className="space-y-2">
                    <div className="flex justify-between items-center text-sm font-medium">
                        <span className="text-muted-foreground">{t('progress')}</span>
                        <span>{progress} / {challenge.goal} {challenge.unit}</span>
                    </div>
                    <Progress value={progressPercentage} className="h-3" />
                </div>
            </CardContent>
            <CardFooter className="flex gap-2">
                {!isCompleted ? (
                    <>
                        <form action={onSubtractProgress}>
                          <Button variant="outline" size="icon" disabled={progress === 0}>
                              <Minus className="h-4 w-4" />
                          </Button>
                        </form>
                        <form action={onAddProgress} className="flex-1">
                          <Button variant="outline" className="w-full">
                              <Plus className="mr-2 h-4 w-4" /> {t('addProgress')}
                          </Button>
                        </form>
                    </>
                ) : (
                    <div className="w-full flex items-center gap-2">
                        <div className="flex items-center gap-2 text-accent font-semibold p-2 bg-accent/10 rounded-md w-full">
                            <Award className="h-5 w-5" />
                            <span>{t('challengeComplete')}</span>
                        </div>
                        <form action={handleShare}>
                          <Button size="icon" variant="ghost">
                              <Share2 className="h-5 w-5"/>
                          </Button>
                        </form>
                    </div>
                )}
            </CardFooter>
        </>
      )}

      {!joined && (
        <CardFooter>
          <form action={onJoin} className="w-full">
            <Button className="w-full">
                <CheckCircle className="mr-2 h-4 w-4" /> {t('joinChallenge')}
            </Button>
          </form>
        </CardFooter>
      )}
    </Card>
  );
}
