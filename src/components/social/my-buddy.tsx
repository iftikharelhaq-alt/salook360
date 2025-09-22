
'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "../ui/card";
import type { User, Routine, Step, SharedRoutine as SharedRoutineType } from "@/lib/types";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Button } from "../ui/button";
import Link from 'next/link';
import { Checkbox } from '../ui/checkbox';
import { BookCheck, Check, Clock, Send, ThumbsUp, Users, X, XCircle } from "lucide-react";
import { Progress } from "../ui/progress";
import { mockRoutines, mockUsers, mockSharedRoutines } from "@/lib/mock-data";
import { cn } from "@/lib/utils";
import { useTranslation } from "@/hooks/use-translation";
import { Separator } from '../ui/separator';
import { ScrollArea } from '../ui/scroll-area';
import { acceptRoutineProposal, declineRoutineProposal, updateSharedRoutineProgress } from '@/lib/actions';
import { useToast } from '@/hooks/use-toast';
import { Badge } from '../ui/badge';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '../ui/sheet';

const currentUserId = 'u5';


function calculateProgress(steps: Omit<Step, 'text' | 'textKey'>[]) {
  if (!steps || steps.length === 0) return 0;
  const completedSteps = steps.filter(s => s.completed).length;
  return (completedSteps / steps.length) * 100;
}


function PendingRoutineCard({ sharedRoutine, onAction }: { sharedRoutine: SharedRoutineType, onAction: () => void }) {
    const { t } = useTranslation();
    const { toast } = useToast();
    const routine = mockRoutines.find(r => r.id === sharedRoutine.routineId);
    const proposer = mockUsers.find(u => u.id === sharedRoutine.proposerId);

    if (!routine || !proposer) return null;

    const routineTitle = routine.titleKey ? t(routine.titleKey) : routine.title;

    const handleAccept = async () => {
        await acceptRoutineProposal(sharedRoutine.id);
        toast({ title: t('proposalAccepted'), description: t('proposalAcceptedDesc', { routine: routineTitle || '', name: proposer.name }) });
        onAction();
    }
    
    const handleDecline = async () => {
        await declineRoutineProposal(sharedRoutine.id);
        toast({ title: t('proposalDeclined'), variant: 'destructive' });
        onAction();
    }
    
    return (
        <Card className="border-dashed border-accent">
            <CardHeader>
                <CardTitle className="font-headline text-lg">{routineTitle}</CardTitle>
                <CardDescription>{t('proposedBy', { name: proposer.name })}</CardDescription>
            </CardHeader>
            <CardContent>
                <p className="text-sm text-muted-foreground">{routine.description}</p>
            </CardContent>
            <CardFooter className="flex gap-2">
                <Button className="w-full" onClick={handleAccept}><Check className="mr-2 h-4 w-4" /> {t('accept')}</Button>
                <Button variant="ghost" className="w-full" onClick={handleDecline}><X className="mr-2 h-4 w-4" /> {t('decline')}</Button>
            </CardFooter>
        </Card>
    )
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
    const [routines, setRoutines] = useState(mockSharedRoutines);

    const handleAction = () => {
        setRoutines([...mockSharedRoutines]);
    };

    const activeRoutines = routines.filter(r => r.status === 'active' && (r.proposeeId === currentUserId || r.proposerId === currentUserId));
    const completedRoutines = routines.filter(r => r.status === 'completed' && (r.proposeeId === currentUserId || r.proposerId === currentUserId));

    const pendingForUser = routines.filter(r => r.proposeeId === currentUserId && r.status === 'pending');

    if (activeRoutines.length === 0 && pendingForUser.length === 0) {
        return (
             <div className="text-center py-10 px-4 mt-4 border-2 border-dashed rounded-lg">
                <Users className="mx-auto h-12 w-12 text-muted-foreground" />
                <h3 className="mt-4 text-lg font-semibold text-foreground">{t('noSharedRoutines')}</h3>
                <p className="text-sm text-muted-foreground mt-2">
                    {t('noSharedRoutinesDesc')}
                </p>
            </div>
        );
    }


    return (
        <div className="space-y-6">
            {pendingForUser.length > 0 && (
                <div>
                    <h2 className="text-xl font-headline text-primary mb-2">{t('pendingProposals')}</h2>
                    <div className="space-y-4">
                        {pendingForUser.map(r => <PendingRoutineCard key={r.id} sharedRoutine={r} onAction={handleAction} />)}
                    </div>
                </div>
            )}
            {activeRoutines.length > 0 && (
                 <div>
                    <h2 className="text-xl font-headline text-primary mb-2">{t('activeRoutines')}</h2>
                    <div className="space-y-4">
                        {activeRoutines.map(r => <ActiveRoutineCard key={r.id} sharedRoutine={r} />)}
                    </div>
                </div>
            )}
            
            {(completedRoutines.length > 0) && (
                 <Sheet>
                    <SheetTrigger asChild>
                        <Button variant="outline" className="w-full">
                            <BookCheck className="mr-2" />
                            {t('completedRoutines')}
                        </Button>
                    </SheetTrigger>
                    <SheetContent>
                        <SheetHeader>
                            <SheetTitle className="font-headline text-primary text-2xl">{t('completedRoutines')}</SheetTitle>
                        </SheetHeader>
                        <ScrollArea className="h-[calc(100vh-80px)] -mx-6 px-6">
                            <div className="space-y-4 pt-4">
                                {completedRoutines.map(r => <CompletedRoutineCard key={r.id} sharedRoutine={r} />)}
                            </div>
                        </ScrollArea>
                    </SheetContent>
                </Sheet>
            )}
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

export function SentProposals() {
    const { t } = useTranslation();
    const sentProposals = mockSharedRoutines.filter(r => r.proposerId === currentUserId && (r.status === 'pending' || r.status === 'declined'));

    if (sentProposals.length === 0) {
        return (
             <div className="text-center py-10 px-4 mt-4">
                <Send className="mx-auto h-12 w-12 text-muted-foreground" />
                <h3 className="mt-4 text-lg font-semibold text-foreground">{t('noSentProposals')}</h3>
                <p className="text-sm text-muted-foreground mt-2">
                    {t('noSentProposalsDesc')}
                </p>
            </div>
        )
    }

    return (
        <ScrollArea className="h-[calc(100vh-80px)]">
            <div className="space-y-4 p-4">
                {sentProposals.map(r => <SentProposalCard key={r.id} sharedRoutine={r} />)}
            </div>
        </ScrollArea>
    )
}

function SentProposalCard({ sharedRoutine }: { sharedRoutine: SharedRoutineType }) {
    const { t } = useTranslation();
    const routine = mockRoutines.find(r => r.id === sharedRoutine.routineId);
    const proposee = mockUsers.find(u => u.id === sharedRoutine.proposeeId);

    if (!routine || !proposee) return null;

    const routineTitle = routine.titleKey ? t(routine.titleKey) : routine.title;

    const statusMap = {
        pending: {
            text: 'pending',
            icon: Clock,
            className: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400',
        },
        declined: {
            text: 'declined',
            icon: XCircle,
            className: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400',
        },
    }

    const statusInfo = statusMap[sharedRoutine.status as keyof typeof statusMap];

    return (
        <Card>
            <CardHeader>
                <CardTitle className="font-headline text-lg">{routineTitle}</CardTitle>
                <CardDescription>{t('proposedTo', { name: proposee.name })}</CardDescription>
            </CardHeader>
            <CardFooter className="flex justify-end">
                {statusInfo && (
                    <Badge variant="outline" className={`gap-2 ${statusInfo.className}`}>
                        <statusInfo.icon className="h-4 w-4" />
                        {t(statusInfo.text)}
                    </Badge>
                )}
            </CardFooter>
        </Card>
    )
}
    
export function PendingProposals() {
    const { t } = useTranslation();
    const [routines, setRoutines] = useState(mockSharedRoutines);

    const handleAction = () => {
        // This is a dummy function to trigger re-render in a real app.
        // For now, we'll just re-filter the initial mock data.
        setRoutines([...mockSharedRoutines]);
    }

    const pendingRoutines = routines.filter(r => r.proposeeId === currentUserId && r.status === 'pending');

     if (pendingRoutines.length === 0) {
        return (
             <div className="text-center py-10 px-4 mt-4">
                <Users className="mx-auto h-12 w-12 text-muted-foreground" />
                <h3 className="mt-4 text-lg font-semibold text-foreground">{t('noPendingProposals')}</h3>
                <p className="text-sm text-muted-foreground mt-2">
                    {t('noPendingProposalsDesc')}
                </p>
            </div>
        );
    }
    
    return (
         <ScrollArea className="h-[calc(100vh-80px)]">
            <div className="space-y-4 p-4">
                {pendingRoutines.map(r => <PendingRoutineCard key={r.id} sharedRoutine={r} onAction={handleAction} />)}
            </div>
        </ScrollArea>
    )
}
