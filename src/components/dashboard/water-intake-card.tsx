
"use client";

import { useState } from 'react';
import type { Routine } from '@/lib/types';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Droplet } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '../ui/button';
import { useTranslation } from '@/hooks/use-translation';

export function WaterIntakeCard({ routine: initialRoutine }: { routine: Routine }) {
    const { t } = useTranslation();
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
                   {t('waterIntake')}
                </CardTitle>
                <CardDescription>
                    {t('waterIntakeDesc')}
                </CardDescription>
            </CardHeader>
            <CardContent>
                <div className="grid grid-cols-4 gap-4">
                    {routine.steps.map((step, index) => (
                        <button
                            key={step.id}
                            className={cn(
                                "h-16 w-full flex items-center justify-center rounded-lg border-2 transition-all neumorphic-press",
                                step.completed 
                                    ? "bg-blue-100 dark:bg-blue-900 border-blue-500 shadow-neumorphic-inset" 
                                    : "bg-muted/50 shadow-neumorphic"
                            )}
                            onClick={() => handleStepToggle(step.id)}
                        >
                            <Droplet className={cn(
                                "h-8 w-8 transition-colors",
                                step.completed ? "text-blue-500 fill-current" : "text-muted-foreground"
                            )} />
                        </button>
                    ))}
                </div>
            </CardContent>
            <CardFooter>
                 <p className="text-sm font-medium text-muted-foreground w-full text-center">
                    {t('waterIntakeCompleted', { completed: completedSteps, total: totalSteps })}
                </p>
            </CardFooter>
        </Card>
    )
}
