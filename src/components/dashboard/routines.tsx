
"use client";

import { useState } from 'react';
import type { Routine, Step, Pillar } from '@/lib/types';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';
import { Button } from '../ui/button';
import { BookCopy, Dumbbell, Hand, MoreVertical, Trash2, Bell } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator
} from "@/components/ui/dropdown-menu"
import { useTranslation } from '@/hooks/use-translation';

const pillarIcons: Record<Pillar, React.ElementType> = {
  Faith: Hand,
  Fitness: Dumbbell,
  Focus: BookCopy,
};

export function RoutineCard({ routine: initialRoutine, isNew = false }: { routine: Routine; isNew?: boolean }) {
    const [routine, setRoutine] = useState(initialRoutine);
    const { t } = useTranslation();

    const handleStepToggle = (stepId: string) => {
        setRoutine(prevRoutine => {
            const newSteps = prevRoutine.steps.map(step =>
                step.id === stepId ? { ...step, completed: !step.completed } : step
            );
            return { ...prevRoutine, steps: newSteps };
        });
    };
    
    const completedSteps = routine.steps.filter(step => step.completed).length;
    const totalSteps = routine.steps.length;
    const progress = totalSteps > 0 ? (completedSteps / totalSteps) * 100 : 0;
    
    const PillarIcon = pillarIcons[routine.pillar];

    const routineTitle = routine.titleKey ? t(routine.titleKey) : routine.title;
    const routineSteps = routine.steps.map(step => ({...step, text: step.textKey ? t(step.textKey) : step.text}))


    return (
        <Card className={cn("transition-all", isNew && "border-accent ring-2 ring-accent/50")}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-lg font-headline flex items-center gap-2">
                    <PillarIcon className="h-5 w-5 text-primary" />
                    {routineTitle}
                </CardTitle>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground">
                        <MoreVertical className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem>
                      <Bell className="mr-2 h-4 w-4" />
                      Set Reminders
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem className="text-destructive">
                      <Trash2 className="mr-2 h-4 w-4" />
                      Delete
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
            </CardHeader>
            <CardContent>
                <ul className="space-y-3">
                    {routineSteps.map((step) => (
                        <li key={step.id} className="flex items-center gap-3">
                            <Checkbox
                                id={step.id}
                                checked={step.completed}
                                onCheckedChange={() => handleStepToggle(step.id)}
                                className="h-5 w-5 rounded-full data-[state=checked]:bg-primary"
                            />
                            <label
                                htmlFor={step.id}
                                className={cn("text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70",
                                step.completed && "line-through text-muted-foreground")}
                            >
                                {step.text}
                            </label>
                        </li>
                    ))}
                </ul>
            </CardContent>
            <CardFooter className="flex-col items-start gap-2">
                <div className="text-xs text-muted-foreground">{t('stepsCompleted', { completed: completedSteps, total: totalSteps })}</div>
                <Progress value={progress} className="h-2" />
            </CardFooter>
        </Card>
    )
}


export function Routines({routines, pillar}: {routines: Routine[], pillar: Pillar}) {
  const { t } = useTranslation();
  if(routines.length === 0){
    return (
        <div className="text-center py-10 px-4 border-2 border-dashed rounded-lg">
            <h3 className="text-lg font-semibold text-foreground">{t('noPillarRoutines', { pillar })}</h3>
            <p className="text-sm text-muted-foreground mt-2">
                {t('noPillarRoutinesDesc')}
            </p>
        </div>
    )
  }

  return (
    <div className="space-y-4">
      {routines.map((routine) => (
        <RoutineCard key={routine.id} routine={routine} />
      ))}
    </div>
  );
}
