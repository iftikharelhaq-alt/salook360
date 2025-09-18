
'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { ChevronLeft, BarChart, TrendingUp, Flame, Target, Users, CalendarDays, BarChart3 } from 'lucide-react';
import { Bar, BarChart as RechartsBarChart, ResponsiveContainer, XAxis, YAxis, Tooltip, Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Legend } from 'recharts';
import { ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import { Progress } from '@/components/ui/progress';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { mockUsers } from '@/lib/mock-data';
import { DashboardTip } from '@/components/analytics/dashboard-tip';

// Mock Data - In a real app, this would come from state or a database
const weeklyActivityData = [
  { day: 'Mon', tasks: 4, }, { day: 'Tue', tasks: 6, },
  { day: 'Wed', tasks: 3, }, { day: 'Thu', tasks: 8, },
  { day: 'Fri', tasks: 5, }, { day: 'Sat', tasks: 7, },
  { day: 'Sun', tasks: 2, },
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

// Chart Configurations
const weeklyActivityChartConfig = { tasks: { label: "Tasks", color: "hsl(var(--primary))" } } satisfies ChartConfig;
const pillarChartConfig = { value: { label: "Progress" }, A: { label: "Your Progress", color: "hsl(var(--primary))" } } satisfies ChartConfig;

const dashboardTipData = {
    faith: pillarData.find(p => p.subject === 'Faith')?.A || 0,
    fitness: pillarData.find(p => p.subject === 'Fitness')?.A || 0,
    focus: pillarData.find(p => p.subject === 'Focus')?.A || 0,
    streak: currentStreak,
    completionRate: completionRate,
};

export default function AnalyticsPage() {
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

            <div className="grid gap-4 md:grid-cols-3">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium">Current Streak</CardTitle>
                        <Flame className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{currentStreak} Days</div>
                        <p className="text-xs text-muted-foreground">Keep the flame alive!</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium">Routines Completed</CardTitle>
                        <Target className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{completionRate}%</div>
                        <p className="text-xs text-muted-foreground">This week</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium">Buddy Progress</CardTitle>
                        <Users className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{buddyProgress}%</div>
                        <p className="text-xs text-muted-foreground">{buddy?.name}'s completion rate</p>
                    </CardContent>
                </Card>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
                <Card>
                    <CardHeader>
                        <CardTitle className='font-headline text-2xl flex items-center gap-2'>
                            <BarChart3 className='text-primary' /> Weekly Activity
                        </CardTitle>
                        <CardDescription>Your routine completions this week.</CardDescription>
                    </CardHeader>
                    <CardContent className="pl-2">
                        <ChartContainer config={weeklyActivityChartConfig} className="w-full h-[250px]">
                            <RechartsBarChart accessibilityLayer data={weeklyActivityData} margin={{ left: 12, right: 12 }}>
                                <XAxis dataKey="day" tickLine={false} axisLine={false} tickMargin={8} tickFormatter={(value) => value.slice(0, 3)} />
                                <ChartTooltip cursor={false} content={<ChartTooltipContent indicator="dot" />} />
                                <Bar dataKey="tasks" fill="var(--color-tasks)" radius={8} />
                            </RechartsBarChart>
                        </ChartContainer>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader>
                        <CardTitle className='font-headline text-2xl flex items-center gap-2'>
                            <TrendingUp className='text-primary' /> Pillar Performance
                        </CardTitle>
                        <CardDescription>Your balance across Faith, Fitness, and Focus.</CardDescription>
                    </CardHeader>
                    <CardContent className="pb-0">
                        <ChartContainer config={pillarChartConfig} className="mx-auto aspect-square h-[250px]">
                            <RadarChart data={pillarData}>
                                <ChartTooltip cursor={false} content={<ChartTooltipContent hideLabel />} />
                                <PolarGrid />
                                <PolarAngleAxis dataKey="subject" />
                                <PolarRadiusAxis angle={30} domain={[0, 100]} />
                                <Radar dataKey="A" stroke="hsl(var(--primary))" fill="hsl(var(--primary))" fillOpacity={0.6} />
                            </RadarChart>
                        </ChartContainer>
                    </CardContent>
                </Card>
            </div>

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
