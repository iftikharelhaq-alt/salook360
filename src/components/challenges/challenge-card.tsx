
'use server';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Share2, Plus, Minus, CheckCircle, Award } from 'lucide-react';
import type { Challenge } from '@/lib/types';
import { revalidatePath } from 'next/cache';

export async function ChallengeCard({ challenge }: { challenge: Challenge }) {

  const progress = 0;
  const joined = false;

  const handleShare = async () => {
    'use server';
    // In a real app, you would create a new post in the social feed here.
    revalidatePath('/challenges');
  }

  const progressPercentage = (progress / challenge.goal) * 100;
  const Icon = challenge.icon;
  const isCompleted = progress >= challenge.goal;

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
                        <form action={async () => {
                          'use server';
                          // In a real app, you would update the user's challenge progress in the database here.
                          revalidatePath('/challenges');
                        }}>
                          <Button variant="outline" size="icon" disabled={progress === 0}>
                              <Minus className="h-4 w-4" />
                          </Button>
                        </form>
                        <form action={async () => {
                          'use server';
                          // In a real app, you would update the user's challenge progress in the database here.
                          revalidatePath('/challenges');
                        }} className="flex-1">
                          <Button variant="outline" className="w-full">
                              <Plus className="mr-2 h-4 w-4" /> Add Progress
                          </Button>
                        </form>
                    </>
                ) : (
                    <div className="w-full flex items-center gap-2">
                        <div className="flex items-center gap-2 text-accent font-semibold p-2 bg-accent/10 rounded-md w-full">
                            <Award className="h-5 w-5" />
                            <span>Challenge Complete!</span>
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
          <form action={async () => {
             'use server';
             // In a real app, you would update the user's challenge status in the database here.
             revalidatePath('/challenges');
          }} className="w-full">
            <Button className="w-full">
                <CheckCircle className="mr-2 h-4 w-4" /> Join Challenge
            </Button>
          </form>
        </CardFooter>
      )}
    </Card>
  );
}
