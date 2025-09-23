'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "../ui/card";
import type { User, Routine, Step, SharedRoutine as SharedRoutineType } from "@/lib/types";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Button } from "../ui/button";
import Link from 'next/link';
import { Checkbox } from '../ui/checkbox';
import { BookCheck, Check, Clock, Send, ThumbsUp, Users, X, XCircle, MessageCircle } from "lucide-react";
import { Progress } from "../ui/progress";
import { mockRoutines, mockUsers, mockSharedRoutines } from "@/lib/mock-data";
import { cn, getChatId } from "@/lib/utils";
import { useTranslation } from "@/hooks/use-translation";
import { Separator } from '../ui/separator';
import { ScrollArea } from '../ui/scroll-area';
import { acceptRoutineProposal, declineRoutineProposal, updateSharedRoutineProgress } from '@/lib/actions';
import { useToast } from '@/hooks/use-toast';
import { Badge } from '../ui/badge';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '../ui/sheet';

const currentUserId = 'u5';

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
            <div className="p-4 space-y-1">
            {buddies.map(buddy => {
                const chatId = getChatId(currentUserId, buddy.id);
                return (
                    <div key={buddy.id} className="flex items-center gap-2 p-2 rounded-lg hover:bg-muted transition-colors">
                        <Link href={`/profile/${buddy.id}`} className="flex items-center gap-4 flex-1">
                            <Avatar className="h-12 w-12">
                                <AvatarImage src={buddy.avatarUrl} alt={buddy.name} />
                                <AvatarFallback>{buddy.name.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <div>
                                <p className="font-semibold">{buddy.name}</p>
                                <p className="text-xs text-muted-foreground">@{buddy.name.toLowerCase().replace(' ', '')}</p>
                            </div>
                        </Link>
                        <Button asChild variant="ghost" size="icon">
                            <Link href={`/chat/${chatId}?buddyId=${buddy.id}`}>
                                <MessageCircle className="text-primary" />
                            </Link>
                        </Button>
                    </div>
                )
            })}
            </div>
        </ScrollArea>
    );
}

export function ChatListView({ buddies }: { buddies?: User[] }) {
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
            <div className="p-4 space-y-1">
            {buddies.map(buddy => {
                const chatId = getChatId(currentUserId, buddy.id);
                return (
                    <Link key={buddy.id} href={`/chat/${chatId}?buddyId=${buddy.id}`} className="flex items-center gap-4 p-2 rounded-lg hover:bg-muted transition-colors">
                        <Avatar className="h-12 w-12">
                            <AvatarImage src={buddy.avatarUrl} alt={buddy.name} />
                            <AvatarFallback>{buddy.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div className='flex-1'>
                            <p className="font-semibold">{buddy.name}</p>
                            <p className="text-xs text-muted-foreground truncate">Start a conversation...</p>
                        </div>
                    </Link>
                )
            })}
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
