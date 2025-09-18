
'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Flame, CheckCircle, Users } from 'lucide-react';

interface KeyMetricsProps {
    currentStreak: number;
    completionRate: number;
    buddyProgress: number;
}

export function KeyMetrics({ currentStreak, completionRate, buddyProgress }: KeyMetricsProps) {
    return (
        <div className="grid grid-cols-2 gap-4">
            <Card>
                <CardContent className="p-4 flex flex-col items-center justify-center text-center">
                    <Flame className="h-8 w-8 text-orange-500 mb-2" />
                    <p className="text-2xl font-bold">{currentStreak}</p>
                    <p className="text-sm text-muted-foreground">Day Streak</p>
                </CardContent>
            </Card>
            <Card>
                <CardContent className="p-4 flex flex-col items-center justify-center text-center">
                    <CheckCircle className="h-8 w-8 text-green-500 mb-2" />
                    <p className="text-2xl font-bold">{completionRate}%</p>
                    <p className="text-sm text-muted-foreground">Completion</p>
                </CardContent>
            </Card>
        </div>
    )
}
