
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { useToast } from '@/hooks/use-toast';
import { Share2, Plus, Minus, CheckCircle, Award } from 'lucide-react';
import type { Challenge } from '@/lib/types';

export function ChallengeCard({ challenge }: { challenge: Challenge }) {
  const [joined, setJoined] = useState(false);
  const [progress, setProgress] = useState(0);
  const { toast } = useToast();

  const isCompleted = progress >= challenge.goal;

  const handleJoin = () => {
    setJoined(true);
    toast({
      title: 'Challenge Joined!',
      description: `You've started the "${challenge.title}" challenge.`,
    });
  };

  const handleProgress = (amount: number) => {
    setProgress(prev => {
      const newProgress = Math.max(0, Math.min(challenge.goal, prev + amount));
      if(newProgress >= challenge.goal && prev < challenge.goal) {
        toast({
            title: 'Challenge Completed!',
            description: `Congratulations! You've completed "${challenge.title}".`,
        });
      }
      return newProgress;
    });
  };
  
  const handleShare = () => {
      toast({
          title: 'Shared to Feed!',
          description: `You've shared your completion of "${challenge.title}".`
      });
  }

  const progressPercentage = (progress / challenge.goal) * 100;
  const Icon = challenge.icon;

  return (
    <Card className={isCompleted ? 'border-accent' : ''}>
      <CardHeader className="flex flex-row items-start gap-4">
        <div className="p-3 bg-primary/10 rounded-lg">
            <Icon className="h-6 w-6 text-primary" />
        </div>
        <div>
          <CardTitle className="font-headline text-lg">{challenge.title}</CardTitle>
          <CardDescription>{challenge.description}</CardDescription>
        </div>
      </CardHeader>
      
      {joined && (
        <>
            <CardContent>
                <div className="space-y-2">
                    <div className="flex justify-between items-center text-sm font-medium">
                        <span className="text-muted-foreground">Progress</span>
                        <span>{progress} / {challenge.goal} {challenge.unit}</span>
                    </div>
                    <Progress value={progressPercentage} className="h-3" />
                </div>
            </CardContent>
            <CardFooter className="flex gap-2">
                {!isCompleted ? (
                    <>
                        <Button variant="outline" size="icon" onClick={() => handleProgress(-1)} disabled={progress === 0}>
                            <Minus className="h-4 w-4" />
                        </Button>
                        <Button variant="outline" className="flex-1" onClick={() => handleProgress(1)}>
                            <Plus className="mr-2 h-4 w-4" /> Add Progress
                        </Button>
                    </>
                ) : (
                    <>
                        <div className="flex items-center gap-2 text-accent font-semibold p-2 bg-accent/10 rounded-md w-full">
                            <Award className="h-5 w-5" />
                            <span>Challenge Complete!</span>
                        </div>
                         <Button onClick={handleShare} size="icon" variant="ghost">
                            <Share2 className="h-5 w-5"/>
                        </Button>
                    </>
                )}
            </CardFooter>
        </>
      )}

      {!joined && (
        <CardFooter>
          <Button onClick={handleJoin} className="w-full">
            <CheckCircle className="mr-2 h-4 w-4" /> Join Challenge
          </Button>
        </CardFooter>
      )}
    </Card>
  );
}
