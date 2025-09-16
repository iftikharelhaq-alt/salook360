
"use client";

import { useState } from 'react';
import { mockRoutines } from '@/lib/mock-data';
import type { Routine, Step } from '@/lib/types';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';
import { Button } from '../ui/button';
import { Trash2 } from 'lucide-react';

export function RoutineCard({ routine: initialRoutine, isNew = false }: { routine: Routine; isNew?: boolean }) {
    const [routine, setRoutine] = useState(initialRoutine);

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

    return (
        <Card className={cn("transition-all", isNew && "border-accent ring-2 ring-accent/50")}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-lg font-headline">{routine.title}</CardTitle>
                <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-destructive">
                    <Trash2 className="h-4 w-4" />
                </Button>
            </CardHeader>
            <CardContent>
                <ul className="space-y-3">
                    {routine.steps.map((step) => (
                        <li key={step.id} className="flex items-center gap-3">
                            <Checkbox
                                id={step.id}
                                checked={step.completed}
                                onCheckedChange={() => handleStepToggle(step.id)}
                                className="h-5 w-5 rounded-full"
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
                <div className="text-xs text-muted-foreground">{completedSteps} of {totalSteps} completed</div>
                <Progress value={progress} className="h-2" />
            </CardFooter>
        </Card>
    )
}


export function Routines() {
  const [routines, setRoutines] = useState<Routine[]>(mockRoutines);

  return (
    <div className="space-y-4">
      {routines.map((routine) => (
        <RoutineCard key={routine.id} routine={routine} />
      ))}
    </div>
  );
}
