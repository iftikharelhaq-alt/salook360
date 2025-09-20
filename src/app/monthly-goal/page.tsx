
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ChevronLeft, Flag, Target, Trophy, Settings } from 'lucide-react';
import Link from 'next/link';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { GoalTips } from '@/components/goals/goal-tips';
import { ScrollArea } from '@/components/ui/scroll-area';
import { SetGoalDialog } from '@/components/goals/set-goal-dialog';
import type { Goal } from '@/lib/types';
import { useTranslation } from '@/hooks/use-translation';


const initialGoal: Goal = {
  title: 'Memorize the first 10 pages of Surah Al-Baqarah',
  progress: 40,
  milestones: [
    { id: '1', text: 'Memorize Page 1-2', completed: true },
    { id: '2', text: 'Memorize Page 3-4', completed: true },
    { id: '3', text: 'Memorize Page 5-6', completed: false },
    { id: '4', text: 'Memorize Page 7-8', completed: false },
    { id: '5', text: 'Memorize Page 9-10', completed: false },
  ],
};


export default function MonthlyGoalPage() {
  const { t } = useTranslation();
  const [goal, setGoal] = useState<Goal>(initialGoal);
  const [isDialogOpen, setDialogOpen] = useState(false);

  const completedMilestones = goal.milestones.filter(m => m.completed).length;
  const totalMilestones = goal.milestones.length;

  const handleGoalSet = (newGoal: Goal) => {
    setGoal(newGoal);
    setDialogOpen(false);
  }
  
  const handleMilestoneToggle = (milestoneId: string) => {
    setGoal(prevGoal => {
      const newMilestones = prevGoal.milestones.map(m => 
        m.id === milestoneId ? { ...m, completed: !m.completed } : m
      );
      const newCompletedCount = newMilestones.filter(m => m.completed).length;
      const newProgress = newMilestones.length > 0 ? (newCompletedCount / newMilestones.length) * 100 : 0;
      return { ...prevGoal, milestones: newMilestones, progress: newProgress };
    });
  }

  return (
    <div className="bg-background flex flex-col h-full">
       <header className="sticky top-0 bg-background/80 backdrop-blur-sm z-10 p-4 border-b flex items-center justify-between gap-4">
        <Button asChild variant="ghost" size="icon">
            <Link href="/">
                <ChevronLeft className="h-6 w-6" />
            </Link>
        </Button>
        <h1 className="text-xl font-headline font-bold text-primary text-center flex-1">
            {t('monthlyGoal')}
        </h1>
        <SetGoalDialog 
          open={isDialogOpen}
          onOpenChange={setDialogOpen}
          onGoalSet={handleGoalSet}
          currentGoal={goal}
        >
          <Button variant="ghost" size="icon">
              <Settings className="h-6 w-6" />
          </Button>
        </SetGoalDialog>
      </header>
      <ScrollArea className="flex-1">
        <div className="p-4 md:p-6 space-y-6">
          
          <GoalTips goal={goal.title} />

          <Card>
              <CardHeader>
                  <div className='flex items-center gap-2'>
                      <Target className="h-6 w-6 text-primary" />
                      <CardTitle className="font-headline text-2xl">{t('currentGoal')}</CardTitle>
                  </div>
                  <CardDescription className="text-lg pt-2">{goal.title}</CardDescription>
              </CardHeader>
              <CardContent>
                  <div className="space-y-4">
                      <div>
                          <div className="flex justify-between items-center mb-2">
                              <h3 className="text-md font-semibold flex items-center gap-2"><Trophy className='h-5 w-5' /> {t('progress')}</h3>
                              <Badge variant="secondary">{Math.round(goal.progress)}% {t('complete')}</Badge>
                          </div>
                          <Progress value={goal.progress} className="h-3" />
                      </div>
                  </div>
              </CardContent>
          </Card>

          <Card>
              <CardHeader>
                  <div className='flex items-center gap-2'>
                      <Flag className="h-6 w-6 text-primary" />
                      <CardTitle className="font-headline text-2xl">{t('milestones')}</CardTitle>
                  </div>
                  <CardDescription>
                      {t('milestonesCompleted', { completed: completedMilestones, total: totalMilestones })}
                  </CardDescription>
              </CardHeader>
              <CardContent>
                  <ul className="space-y-3">
                      {goal.milestones.map((milestone) => (
                          <li key={milestone.id} 
                              className={`flex items-center gap-3 transition-colors ${milestone.completed ? 'text-muted-foreground line-through' : 'cursor-pointer'}`}
                              onClick={() => handleMilestoneToggle(milestone.id)}
                          >
                              <div className={`w-3 h-3 rounded-full transition-colors ${milestone.completed ? 'bg-primary' : 'bg-muted border'}`}></div>
                              <span>{milestone.text}</span>
                          </li>
                      ))}
                  </ul>
              </CardContent>
          </Card>
        </div>
      </ScrollArea>
    </div>
  );
}
