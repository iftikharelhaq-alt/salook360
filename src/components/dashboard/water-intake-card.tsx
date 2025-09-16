
"use client";

import { useState } from 'react';
import type { Routine } from '@/lib/types';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Droplet } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '../ui/button';

export function WaterIntakeCard({ routine: initialRoutine }: { routine: Routine }) {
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

    return (
        <Card>
            <CardHeader>
                <CardTitle className="font-headline text-lg flex items-center gap-2">
                   <Droplet className="h-5 w-5 text-blue-500" />
                   Water Intake
                </CardTitle>
                <CardDescription>
                    Tap a droplet for each glass of water you drink.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <div className="grid grid-cols-4 gap-4">
                    {routine.steps.map((step, index) => (
                        <Button
                            key={step.id}
                            variant="ghost"
                            className={cn(
                                "h-16 w-full flex items-center justify-center rounded-lg border-2 transition-all",
                                step.completed 
                                    ? "bg-blue-100 dark:bg-blue-900 border-blue-500" 
                                    : "bg-muted/50"
                            )}
                            onClick={() => handleStepToggle(step.id)}
                        >
                            <Droplet className={cn(
                                "h-8 w-8 transition-colors",
                                step.completed ? "text-blue-500 fill-current" : "text-muted-foreground"
                            )} />
                        </Button>
                    ))}
                </div>
            </CardContent>
            <CardFooter>
                 <p className="text-sm font-medium text-muted-foreground w-full text-center">
                    {completedSteps} of {totalSteps} glasses completed
                </p>
            </CardFooter>
        </Card>
    )
}
