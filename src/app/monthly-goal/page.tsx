
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ChevronLeft, Lightbulb, Target, Flag, Activity, Trophy } from 'lucide-react';
import Link from 'next/link';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { GoalTips } from '@/components/goals/goal-tips';
import { ScrollArea } from '@/components/ui/scroll-area';

const mockGoal = {
  title: 'Memorize the first 10 pages of Surah Al-Baqarah',
  progress: 40,
  milestones: [
    { text: 'Memorize Page 1-2', completed: true },
    { text: 'Memorize Page 3-4', completed: true },
    { text: 'Memorize Page 5-6', completed: false },
    { text: 'Memorize Page 7-8', completed: false },
    { text: 'Memorize Page 9-10', completed: false },
  ],
};


export default function MonthlyGoalPage() {
  const completedMilestones = mockGoal.milestones.filter(m => m.completed).length;
  const totalMilestones = mockGoal.milestones.length;

  return (
    <div className="bg-background flex flex-col h-full">
       <header className="sticky top-0 bg-background/80 backdrop-blur-sm z-10 p-4 border-b flex items-center gap-4">
        <Button asChild variant="ghost" size="icon">
            <Link href="/">
                <ChevronLeft className="h-6 w-6" />
            </Link>
        </Button>
        <h1 className="text-xl font-headline font-bold text-primary text-center">
            Monthly Goal
        </h1>
      </header>
      <ScrollArea className="flex-1">
        <div className="p-4 md:p-6 space-y-6">
          
          <GoalTips goal={mockGoal.title} />

          <Card>
              <CardHeader>
                  <div className='flex items-center gap-2'>
                      <Target className="h-6 w-6 text-primary" />
                      <CardTitle className="font-headline text-2xl">Current Goal</CardTitle>
                  </div>
                  <CardDescription className="text-lg pt-2">{mockGoal.title}</CardDescription>
              </CardHeader>
              <CardContent>
                  <div className="space-y-4">
                      <div>
                          <div className="flex justify-between items-center mb-2">
                              <h3 className="text-md font-semibold flex items-center gap-2"><Trophy className='h-5 w-5' /> Progress</h3>
                              <Badge variant="secondary">{mockGoal.progress}% Complete</Badge>
                          </div>
                          <Progress value={mockGoal.progress} className="h-3" />
                      </div>
                  </div>
              </CardContent>
          </Card>

          <Card>
              <CardHeader>
                  <div className='flex items-center gap-2'>
                      <Flag className="h-6 w-6 text-primary" />
                      <CardTitle className="font-headline text-2xl">Milestones</CardTitle>
                  </div>
                  <CardDescription>
                      {completedMilestones} of {totalMilestones} completed
                  </CardDescription>
              </CardHeader>
              <CardContent>
                  <ul className="space-y-3">
                      {mockGoal.milestones.map((milestone, index) => (
                          <li key={index} className={`flex items-center gap-3 ${milestone.completed ? 'text-muted-foreground line-through' : ''}`}>
                              <div className={`w-3 h-3 rounded-full ${milestone.completed ? 'bg-primary' : 'bg-muted border'}`}></div>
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
