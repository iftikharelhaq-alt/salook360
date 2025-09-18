
'use client';

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "../ui/card";
import type { User, Routine, Step } from "@/lib/types";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Button } from "../ui/button";
import Link from 'next/link';
import { Badge } from "../ui/badge";
import { ArrowRight, Bell, CheckCircle, Flame, Send, Target } from "lucide-react";
import { Progress } from "../ui/progress";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "../ui/carousel";
import { mockSharedRoutine } from "@/lib/mock-data";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "../ui/accordion";
import { cn } from "@/lib/utils";
import { useTranslation } from "@/hooks/use-translation";

function BuddyProgressCard({ buddy, routine }: { buddy: User, routine: Routine }) {
    const { t } = useTranslation();
    const completedSteps = routine.steps.filter(s => s.completed).length;
    const totalSteps = routine.steps.length;
    const progressPercentage = totalSteps > 0 ? (completedSteps / totalSteps) * 100 : 0;
    const streak = Math.floor(Math.random() * 20) + 1; // Mock streak

    return (
        <Card className="overflow-hidden shadow-lg border-accent/20 transform hover:shadow-xl transition-shadow duration-300 w-full">
            <CardHeader className="bg-gradient-to-br from-card to-accent/5 p-4">
                <div className="flex items-center justify-between">
                    <Link href={`/profile/${buddy.id}`} className="flex items-center gap-3 group">
                        <Avatar className="h-12 w-12 border-2 border-accent">
                            <AvatarImage src={buddy.avatarUrl} alt={buddy.name} />
                            <AvatarFallback>{buddy.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div>
                            <h3 className="text-lg font-bold group-hover:underline">{buddy.name}</h3>
                            <p className="text-xs text-muted-foreground">@{buddy.name.toLowerCase().replace(/\s/g, '')}</p>
                        </div>
                    </Link>
                    <Badge variant="secondary" className="flex items-center gap-1.5">
                        <Flame className="h-4 w-4 text-orange-500"/> {streak} {t('my_buddies_day_streak')}
                    </Badge>
                </div>
            </CardHeader>
            <CardContent className="p-4 space-y-4">
                <Accordion type="single" collapsible>
                    <AccordionItem value="progress">
                        <AccordionTrigger>
                            <div>
                                <h4 className="font-semibold text-left">"{routine.title}"</h4>
                                <div className="space-y-1 mt-2">
                                    <Progress value={progressPercentage} className="h-2" />
                                    <p className="text-xs text-muted-foreground">{Math.round(progressPercentage)}% {t('my_buddies_progress_complete')}</p>
                                </div>
                            </div>
                        </AccordionTrigger>
                        <AccordionContent>
                            <ul className="space-y-3 mt-4 max-h-40 overflow-y-auto pr-2">
                                {routine.steps.map((step) => (
                                <li key={step.id} 
                                    className={`flex items-center gap-3 transition-colors text-sm ${step.completed ? 'text-muted-foreground' : ''}`}
                                >
                                    <CheckCircle className={cn("h-4 w-4 shrink-0", step.completed ? 'text-primary' : 'text-muted-foreground/30')} />
                                    <span className={cn(step.completed && "line-through")}>{step.text}</span>
                                </li>
                                ))}
                            </ul>
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
            </CardContent>
            <CardFooter className="bg-card grid grid-cols-2 gap-2 p-2 border-t">
                <Button variant="outline" className="h-11 shadow-sm hover:bg-accent/10 hover:border-accent">
                    <Target className="mr-2 text-primary" />
                    {t('my_buddies_view_goal')}
                </Button>
                <Button variant="outline" className="h-11 shadow-sm hover:bg-accent/10 hover:border-accent">
                     <Send className="mr-2 text-primary"/>
                    {t('my_buddies_nudge_buddy')}
                </Button>
            </CardFooter>
        </Card>
    );
}


export function MyBuddies({ buddies }: { buddies?: User[] }) {
    const { t } = useTranslation();

    if (!buddies || buddies.length === 0) {
         return (
            <Card className="text-center shadow-lg border-accent/20">
                <CardHeader>
                    <CardTitle className="font-headline text-xl">{t('my_buddies_title')}</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground">{t('my_buddies_empty_title')}</p>
                    <p className="text-sm text-muted-foreground">{t('my_buddies_empty_description')}</p>
                </CardContent>
            </Card>
        );
    }
    
    return (
        <div>
            <div className="flex items-center justify-between mb-4">
                 <h2 className="text-2xl font-headline text-primary">{t('my_buddies_title')}</h2>
            </div>
            <Carousel opts={{ loop: buddies.length > 1 }} className="w-full">
                <CarouselContent>
                    {buddies.map((buddy) => (
                        <CarouselItem key={buddy.id}>
                            <div className="p-1">
                                <BuddyProgressCard buddy={buddy} routine={mockSharedRoutine} />
                            </div>
                        </CarouselItem>
                    ))}
                </CarouselContent>
                {buddies.length > 1 && (
                    <>
                        <CarouselPrevious className="absolute left-[-12px] top-1/2 -translate-y-1/2" />
                        <CarouselNext className="absolute right-[-12px] top-1/2 -translate-y-1/2" />
                    </>
                )}
            </Carousel>
        </div>
    );
}
