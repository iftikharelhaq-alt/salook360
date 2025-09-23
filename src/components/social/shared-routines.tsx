
'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "../ui/card";
import type { User, Routine, Step, SharedRoutine as SharedRoutineType } from "@/lib/types";
import { Button } from "../ui/button";
import { Checkbox } from '../ui/checkbox';
import { BookCheck, Check, Send, ThumbsUp, Users, X } from "lucide-react";
import { Progress } from "../ui/progress";
import { mockRoutines, mockUsers, mockSharedRoutines } from "@/lib/mock-data";
import { cn } from "@/lib/utils";
import { useTranslation } from "@/hooks/use-translation";
import { Separator } from '../ui/separator';
import { ScrollArea } from '../ui/scroll-area';
import { updateSharedRoutineProgress } from '@/lib/actions';
import { useToast } from '@/hooks/use-toast';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '../ui/sheet';

const currentUserId = 'u5';


function calculateProgress(steps: Omit<Step, 'text' | 'textKey'>[]) {
  if (!steps || steps.length === 0) return 0;
  const completedSteps = steps.filter(s => s.completed).length;
  return (completedSteps / steps.length) * 100;
}


function ActiveRoutineCard({ sharedRoutine }: { sharedRoutine: SharedRoutineType }) {
    const { t } = useTranslation();
    const { toast } = useToast();
    const routine = mockRoutines.find(r => r.id === sharedRoutine.routineId);
    
    const otherUserId = sharedRoutine.proposerId === currentUserId ? sharedRoutine.proposeeId : sharedRoutine.proposerId;
    const buddy = mockUsers.find(u => u.id === otherUserId);

    const [userSteps, setUserSteps] = useState(sharedRoutine.progress[currentUserId] || []);
    
    if (!routine || !buddy) return null;

    const routineTitle = routine.titleKey ? t(routine.titleKey) : routine.title;
    
    const buddyProgress = calculateProgress(sharedRoutine.progress[buddy.id] || []);
    const userProgress = calculateProgress(userSteps);

    const handleStepToggle = async (stepId: string) => {
        const newSteps = userSteps.map(s => s.id === stepId ? {...s, completed: !s.completed} : s);
        setUserSteps(newSteps);
        await updateSharedRoutineProgress(sharedRoutine.id, newSteps);
    }
    
    const handleNudge = () => {
        toast({ title: t('buddyNudged'), description: t('buddyNudgedDesc', { name: buddy.name }) });
    }

    const routineSteps = userSteps.map(step => {
        const stepData = routine.steps.find(s => s.id === step.id);
        return {
            ...step,
            text: stepData?.textKey ? t(stepData.textKey) : (stepData?.text || '')
        }
    });

    return (
        <Card className="overflow-hidden shadow-lg border-primary/10 transform hover:shadow-xl transition-shadow duration-300 w-full">
            <CardHeader className="p-4">
                 <CardTitle className="font-headline text-lg">{routineTitle}</CardTitle>
                 <CardDescription>{t('sharedWith', { name: buddy.name })}</CardDescription>
            </CardHeader>
            <CardContent className="p-4 space-y-4">
                 <div className="space-y-3">
                    <div>
                        <div className="flex justify-between items-center mb-1 text-sm font-medium">
                            <span className="text-muted-foreground">{t('buddysProgress', {name: buddy.name})}</span>
                            <span className="text-primary">{Math.round(buddyProgress)}%</span>
                        </div>
                        <Progress value={buddyProgress} className="h-2" />
                    </div>
                    <div>
                        <div className="flex justify-between items-center mb-1 text-sm font-medium">
                            <span className="text-muted-foreground">{t('yourProgress')}</span>
                             <span className="text-primary">{Math.round(userProgress)}%</span>
                        </div>
                        <Progress value={userProgress} className="h-2" />
                    </div>
                </div>
                 <Separator />
                <div className="space-y-3 max-h-32 overflow-y-auto pr-2">
                     {routineSteps.map((step) => (
                            <div key={step.id} className="flex items-center gap-3">
                                <Checkbox id={`user-${step.id}`} checked={step.completed} onCheckedChange={() => handleStepToggle(step.id)} />
                                <label htmlFor={`user-${step.id}`} className={cn("text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70", step.completed && "line-through text-muted-foreground")}>{step.text}</label>
                            </div>
                        )
                    )}
                </div>
            </CardContent>
            <CardFooter className="bg-card p-2 border-t">
                 <Button variant="ghost" className="w-full h-11 shadow-sm hover:bg-accent/10 hover:border-accent" onClick={handleNudge}>
                     <Send className="mr-2 text-primary"/>
                    {t('nudgeBuddy')}
                </Button>
            </CardFooter>
        </Card>
    );
}

function CompletedRoutineCard({ sharedRoutine }: { sharedRoutine: SharedRoutineType }) {
    const { t } = useTranslation();
    const routine = mockRoutines.find(r => r.id === sharedRoutine.routineId);
    if (!routine) return null;

    const routineTitle = routine.titleKey ? t(routine.titleKey) : routine.title;
    
    return (
        <Card className="bg-green-50 dark:bg-green-900/20 border-green-500">
            <CardHeader className="flex-row items-center gap-4">
                <div className="p-2 bg-green-100 dark:bg-green-900 rounded-full">
                    <ThumbsUp className="h-6 w-6 text-green-600" />
                </div>
                <div>
                    <CardTitle className="font-headline text-green-700 dark:text-green-400">{routineTitle}</CardTitle>
                    <CardDescription className="text-green-600 dark:text-green-500">{t('completedOn', { date: 'a week ago' })}</CardDescription>
                </div>
            </CardHeader>
        </Card>
    )
}

export function SharedRoutines() {
    const { t } = useTranslation();
    const [routines] = useState(mockSharedRoutines);

    const activeRoutines = routines.filter(r => r.status === 'active' && (r.proposeeId === currentUserId || r.proposerId === currentUserId));
    const completedRoutines = routines.filter(r => r.status === 'completed' && (r.proposeeId === currentUserId || r.proposerId === currentUserId));

    return (
        <ScrollArea className="h-[calc(100vh-120px)] -mx-6 px-6">
            <div className="space-y-6 pt-4">
                <div>
                    <h3 className="text-lg font-headline text-primary mb-4">Active Routines</h3>
                    {activeRoutines.length > 0 ? (
                        <div className="space-y-4">
                            {activeRoutines.map(r => <ActiveRoutineCard key={r.id} sharedRoutine={r} />)}
                        </div>
                    ) : (
                        <div className="text-center py-6 px-4 border-2 border-dashed rounded-lg">
                            <Users className="mx-auto h-12 w-12 text-muted-foreground" />
                            <h3 className="mt-4 text-lg font-semibold text-foreground">{t('noSharedRoutines')}</h3>
                            <p className="text-sm text-muted-foreground mt-2">
                                {t('noSharedRoutinesDesc')}
                            </p>
                        </div>
                    )}
                </div>
                
                {(completedRoutines.length > 0) && (
                    <div>
                        <h3 className="text-lg font-headline text-primary my-4">Completed</h3>
                         <div className="space-y-4">
                            {completedRoutines.map(r => <CompletedRoutineCard key={r.id} sharedRoutine={r} />)}
                        </div>
                    </div>
                )}
            </div>
        </ScrollArea>
    )
}
