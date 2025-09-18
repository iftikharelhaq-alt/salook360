
'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Hand, Dumbbell, BookCopy, TrendingUp } from 'lucide-react';

const pillarIcons = {
    'Faith': Hand,
    'Fitness': Dumbbell,
    'Focus': BookCopy,
}

interface PillarPerformanceProps {
    pillarData: {
        subject: string;
        A: number;
    }[];
}

export function PillarPerformance({ pillarData }: PillarPerformanceProps) {

    return (
        <Card>
            <CardHeader>
                <CardTitle className='font-headline text-2xl flex items-center gap-2'>
                    <TrendingUp className='text-primary' /> Pillar Performance
                </CardTitle>
                <CardDescription>Your balance across Faith, Fitness, and Focus.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                {pillarData.map(pillar => {
                    const Icon = pillarIcons[pillar.subject as keyof typeof pillarIcons];
                    return (
                        <div key={pillar.subject}>
                            <div className="flex items-center gap-3 mb-2">
                                <Icon className="h-5 w-5 text-muted-foreground" />
                                <h3 className="font-semibold flex-1">{pillar.subject}</h3>
                                <span className="text-lg font-bold text-primary">{pillar.A}%</span>
                            </div>
                            <Progress value={pillar.A} className="h-3" />
                        </div>
                    )
                })}
            </CardContent>
        </Card>
    );
}

