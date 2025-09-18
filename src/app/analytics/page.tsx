
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { ChevronLeft, BarChart, TrendingUp, Flame, Target, Users, CalendarDays, CheckCircle } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { mockUsers } from '@/lib/mock-data';
import { DashboardTip } from '@/components/analytics/dashboard-tip';
import { Progress } from '@/components/ui/progress';
import { PillarPerformance } from '@/components/analytics/pillar-performance';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"


// Mock Data - In a real app, this would come from state or a database
type ActivityData = { label: string; tasks: number; total: number };
const dailyActivityData: ActivityData[] = [
    { label: 'Morning', tasks: 2, total: 3 },
    { label: 'Afternoon', tasks: 4, total: 4 },
    { label: 'Evening', tasks: 1, total: 2 },
];
const weeklyActivityData: ActivityData[] = [
  { label: 'Mon', tasks: 4, total: 5 }, { label: 'Tue', tasks: 6, total: 6 },
  { label: 'Wed', tasks: 3, total: 4 }, { label: 'Thu', tasks: 8, total: 8 },
  { label: 'Fri', tasks: 5, total: 7 }, { label: 'Sat', tasks: 7, total: 7 },
  { label: 'Sun', tasks: 2, total: 5 },
];
const monthlyActivityData: ActivityData[] = [
    { label: 'Week 1', tasks: 35, total: 40 },
    { label: 'Week 2', tasks: 42, total: 42 },
    { label: 'Week 3', tasks: 30, total: 45 },
    { label: 'Week 4', tasks: 38, total: 40 },
];
const yearlyActivityData: ActivityData[] = [
    { label: 'Jan', tasks: 150, total: 180 }, { label: 'Feb', tasks: 160, total: 170 },
    { label: 'Mar', tasks: 140, total: 180 }, { label: 'Apr', tasks: 175, total: 180 },
    { label: 'May', tasks: 165, total: 180 }, { label: 'Jun', tasks: 180, total: 180 },
];


const pillarData = [
  { subject: 'Faith', A: 85, fullMark: 100 },
  { subject: 'Fitness', A: 90, fullMark: 100 },
  { subject: 'Focus', A: 65, fullMark: 100 },
];
const completionRate = 85;
const currentStreak = 12;
const buddy = mockUsers.find(u => u.id === 'u2');
const buddyProgress = 78;


const dashboardTipData = {
    faith: pillarData.find(p => p.subject === 'Faith')?.A || 0,
    fitness: pillarData.find(p => p.subject === 'Fitness')?.A || 0,
    focus: pillarData.find(p => p.subject === 'Focus')?.A || 0,
    streak: currentStreak,
    completionRate: completionRate,
};

type ActivityFilter = 'day' | 'week' | 'month' | 'year';

export default function AnalyticsPage() {
  const [activityFilter, setActivityFilter] = useState<ActivityFilter>('week');
  const [activityData, setActivityData] = useState<ActivityData[]>(weeklyActivityData);

  useEffect(() => {
    switch (activityFilter) {
      case 'day':
        setActivityData(dailyActivityData);
        break;
      case 'week':
        setActivityData(weeklyActivityData);
        break;
      case 'month':
        setActivityData(monthlyActivityData);
        break;
      case 'year':
        setActivityData(yearlyActivityData);
        break;
      default:
        setActivityData(weeklyActivityData);
    }
  }, [activityFilter]);
  
  return (
    <div className="bg-background flex flex-col h-full">
      <header className="sticky top-0 bg-background/80 backdrop-blur-sm z-10 p-4 border-b flex items-center justify-between gap-4">
        <Button asChild variant="ghost" size="icon">
          <Link href="/">
            <ChevronLeft className="h-6 w-6" />
          </Link>
        </Button>
        <h1 className="text-xl font-headline font-bold text-primary text-center">
          My Dashboard
        </h1>
        <Button variant="ghost" size="icon" className="opacity-0 cursor-default">
            <ChevronLeft className="h-6 w-6" />
        </Button>
      </header>

      <ScrollArea className="flex-1">
        <div className="p-4 md:p-6 space-y-6">
            <DashboardTip analyticsData={dashboardTipData} />

            <div className="grid gap-4 md:grid-cols-3 grid-cols-3">
                <Card className="flex flex-col items-center justify-center text-center p-3">
                    <CardHeader className="p-1">
                        <Flame className="h-6 w-6 text-muted-foreground mx-auto" />
                    </CardHeader>
                    <CardContent className="p-1">
                        <div className="text-xl font-bold">{currentStreak}</div>
                        <p className="text-xs text-muted-foreground">Day Streak</p>
                    </CardContent>
                </Card>
                <Card className="flex flex-col items-center justify-center text-center p-3">
                     <CardHeader className="p-1">
                        <Target className="h-6 w-6 text-muted-foreground mx-auto" />
                    </CardHeader>
                    <CardContent className="p-1">
                        <div className="text-xl font-bold">{completionRate}%</div>
                        <p className="text-xs text-muted-foreground">Completion</p>
                    </CardContent>
                </Card>
                <Card className="flex flex-col items-center justify-center text-center p-3">
                     <CardHeader className="p-1">
                        <Users className="h-6 w-6 text-muted-foreground mx-auto" />
                    </CardHeader>
                    <CardContent className="p-1">
                        <div className="text-xl font-bold">{buddyProgress}%</div>
                        <p className="text-xs text-muted-foreground">Buddy Goal</p>
                    </CardContent>
                </Card>
            </div>

            <PillarPerformance pillarData={pillarData} />

            <Card>
                <CardHeader>
                    <div className="flex items-center justify-between">
                        <div className="space-y-1">
                            <CardTitle className='font-headline text-2xl flex items-center gap-2'>
                                <CalendarDays className='text-primary' /> Activity
                            </CardTitle>
                            <CardDescription>Your routine completions.</CardDescription>
                        </div>
                        <Select value={activityFilter} onValueChange={(value) => setActivityFilter(value as ActivityFilter)}>
                            <SelectTrigger className="w-[120px]">
                                <SelectValue placeholder="Select period" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="day">Daily</SelectItem>
                                <SelectItem value="week">Weekly</SelectItem>
                                <SelectItem value="month">Monthly</SelectItem>
                                <SelectItem value="year">Yearly</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                </CardHeader>
                <CardContent className="space-y-4">
                    {activityData.map(item => (
                        <div key={item.label} className="flex items-center gap-4">
                            <span className="font-semibold text-muted-foreground w-12">{item.label}</span>
                            <div className="flex-1 flex items-center gap-2">
                                <Progress value={(item.tasks / item.total) * 100} className="h-3" />
                            </div>
                             <span className="text-sm font-medium text-muted-foreground">{item.tasks}/{item.total}</span>
                        </div>
                    ))}
                </CardContent>
            </Card>

            {buddy && <Card>
                <CardHeader>
                    <CardTitle className='font-headline text-xl flex items-center gap-2'>Accountability Buddy</CardTitle>
                </CardHeader>
                <CardContent className='flex items-center gap-4'>
                    <Avatar className='h-16 w-16'>
                        <AvatarImage src={buddy.avatarUrl} />
                        <AvatarFallback>{buddy.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className='flex-1 space-y-1'>
                        <h3 className='font-semibold text-lg'>{buddy.name}</h3>
                        <Progress value={buddyProgress} className='h-3' />
                        <p className='text-sm text-muted-foreground'>{buddyProgress}% of shared tasks completed</p>
                    </div>
                </CardContent>
            </Card>}
        </div>
      </ScrollArea>
    </div>
  );
}
