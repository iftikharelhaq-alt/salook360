
'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "../ui/card";
import type { User, Routine, Step } from "@/lib/types";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Button } from "../ui/button";
import Link from 'next/link';
import { Checkbox } from '../ui/checkbox';
import { ArrowRight, Bell, CheckCircle, Flame, Send, Target, Users } from "lucide-react";
import { Progress } from "../ui/progress";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "../ui/carousel";
import { mockSharedRoutine } from "@/lib/mock-data";
import { cn } from "@/lib/utils";
import { useTranslation } from "@/hooks/use-translation";
import { Separator } from '../ui/separator';
import { ScrollArea } from '../ui/scroll-area';

function SharedRoutineProgressCard({ buddy, routine: initialRoutine }: { buddy: User, routine: Routine }) {
    const { t } = useTranslation();
    const [routine, setRoutine] = useState(initialRoutine);
    const [userProgress, setUserProgress] = useState(0);

    const routineTitle = routine.titleKey ? t(routine.titleKey) : routine.title;

    const handleStepToggle = (stepId: string) => {
        const newSteps = routine.steps.map(s => s.id === stepId ? {...s, completed: !s.completed} : s);
        const newCompletedCount = newSteps.filter(s => s.completed).length;
        setUserProgress(newCompletedCount / newSteps.length * 100);
        // This would typically be a server action to update user's progress
    }

    const buddyCompletedSteps = Math.floor(Math.random() * (routine.steps.length + 1));
    const buddyProgressPercentage = (buddyCompletedSteps / routine.steps.length) * 100;

    return (
        <Card className="overflow-hidden shadow-lg border-primary/10 transform hover:shadow-xl transition-shadow duration-300 w-full">
            <CardHeader className="p-4">
                 <CardTitle className="font-headline text-lg">{routineTitle}</CardTitle>
                 <CardDescription>{t('sharedWith')} {buddy.name}</CardDescription>
            </CardHeader>
            <CardContent className="p-4 space-y-4">
                 <div className="space-y-3">
                    <div>
                        <div className="flex justify-between items-center mb-1 text-sm font-medium">
                            <span className="text-muted-foreground">{t('buddysProgress', { name: buddy.name })}</span>
                            <span className="text-primary">{Math.round(buddyProgressPercentage)}%</span>
                        </div>
                        <Progress value={buddyProgressPercentage} className="h-2" />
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
                <div className="space-y-3">
                     {routine.steps.map((step) => (
                        <div key={step.id} className="flex items-center gap-3">
                            <Checkbox id={`user-${step.id}`} onCheckedChange={() => handleStepToggle(step.id)} />
                            <label htmlFor={`user-${step.id}`} className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">{step.textKey ? t(step.textKey) : step.text}</label>
                        </div>
                    ))}
                </div>
            </CardContent>
            <CardFooter className="bg-card p-2 border-t">
                 <Button variant="ghost" className="w-full h-11 shadow-sm hover:bg-accent/10 hover:border-accent">
                     <Send className="mr-2 text-primary"/>
                    {t('nudgeBuddy')}
                </Button>
            </CardFooter>
        </Card>
    );
}

export function SharedRoutines({ buddies }: { buddies?: User[] }) {
    const { t } = useTranslation();
     if (!buddies || buddies.length === 0) {
        return null; // Don't render anything if no buddies
    }
    return (
        <div>
            <h2 className="text-2xl font-headline text-primary mb-4">{t('sharedRoutines')}</h2>
            <div className="space-y-4">
                {buddies.map(buddy => (
                    <SharedRoutineProgressCard key={buddy.id} buddy={buddy} routine={mockSharedRoutine} />
                ))}
            </div>
        </div>
    )
}


export function MyBuddies({ buddies }: { buddies?: User[] }) {
    const { t } = useTranslation();

    if (!buddies || buddies.length === 0) {
         return (
            <div className="text-center py-10 px-4 mt-4">
                <Users className="mx-auto h-12 w-12 text-muted-foreground" />
                <h3 className="mt-4 text-lg font-semibold text-foreground">{t('noBuddiesYet')}</h3>
                <p className="text-sm text-muted-foreground mt-2">
                    {t('noBuddiesYetDesc')}
                </p>
            </div>
        );
    }
    
    return (
        <ScrollArea className="h-[calc(100vh-120px)]">
            <div className="p-4 space-y-4">
            {buddies.map(buddy => (
                <Link key={buddy.id} href={`/profile/${buddy.id}`}>
                    <div className="flex items-center gap-4 p-3 rounded-lg hover:bg-muted transition-colors">
                        <Avatar className="h-12 w-12">
                            <AvatarImage src={buddy.avatarUrl} alt={buddy.name} />
                            <AvatarFallback>{buddy.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div>
                             <p className="font-semibold">{buddy.name}</p>
                             <p className="text-xs text-muted-foreground">@{buddy.name.toLowerCase().replace(' ', '')}</p>
                        </div>
                    </div>
                </Link>
            ))}
            </div>
        </ScrollArea>
    );
}
