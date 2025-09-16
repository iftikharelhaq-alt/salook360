
'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { ChevronLeft, BarChart, PieChart, TrendingUp } from 'lucide-react';
import { Bar, BarChart as RechartsBarChart, Pie, PieChart as RechartsPieChart, ResponsiveContainer, XAxis, YAxis, Tooltip, Legend, Cell } from 'recharts';
import { ChartConfig, ChartContainer, ChartTooltipContent } from '@/components/ui/chart';


const weeklyActivityData = [
  { day: 'Mon', tasks: 4, },
  { day: 'Tue', tasks: 6, },
  { day: 'Wed', tasks: 3, },
  { day: 'Thu', tasks: 8, },
  { day: 'Fri', tasks: 5, },
  { day: 'Sat', tasks: 7, },
  { day: 'Sun', tasks: 2, },
];
const weeklyActivityChartConfig = {
    tasks: {
        label: "Tasks Completed",
        color: "hsl(var(--primary))",
    },
} satisfies ChartConfig

const pillarData = [
  { name: 'Faith', value: 400, fill: "hsl(var(--chart-1))" },
  { name: 'Fitness', value: 300, fill: "hsl(var(--chart-2))" },
  { name: 'Focus', value: 300, fill: "hsl(var(--chart-3))" },
];
const pillarChartConfig = {
    value: {
        label: 'Pillar Progress',
    },
    Faith: {
        label: 'Faith',
        color: 'hsl(var(--chart-1))',
    },
    Fitness: {
        label: 'Fitness',
        color: 'hsl(var(--chart-2))',
    },
    Focus: {
        label: 'Focus',
        color: 'hsl(var(--chart-3))',
    },
} satisfies ChartConfig


export default function AnalyticsPage() {

  return (
    <div className="bg-background flex flex-col h-full">
      <header className="sticky top-0 bg-background/80 backdrop-blur-sm z-10 p-4 border-b flex items-center gap-4">
        <Button asChild variant="ghost" size="icon">
          <Link href="/">
            <ChevronLeft className="h-6 w-6" />
          </Link>
        </Button>
        <h1 className="text-xl font-headline font-bold text-primary text-center flex-1">
          My Dashboard
        </h1>
         <Button variant="ghost" size="icon" className="opacity-0 cursor-default">
            <ChevronLeft className="h-6 w-6" />
        </Button>
      </header>
      <ScrollArea className="flex-1">
        <div className="p-4 md:p-6 space-y-6">
          
          <Card>
            <CardHeader>
                <div className="flex items-center gap-2">
                    <TrendingUp className="h-6 w-6 text-primary" />
                    <CardTitle className="font-headline text-2xl">Overall Progress</CardTitle>
                </div>
                <CardDescription>A summary of your journey so far.</CardDescription>
            </CardHeader>
            <CardContent>
                <p className="text-muted-foreground text-center">More detailed overall stats coming soon.</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
                <div className="flex items-center gap-2">
                    <PieChart className="h-6 w-6 text-primary" />
                    <CardTitle className="font-headline text-2xl">Pillar Breakdown</CardTitle>
                </div>
                <CardDescription>How you're distributing your efforts.</CardDescription>
            </CardHeader>
            <CardContent className="aspect-video">
                <ChartContainer config={pillarChartConfig}>
                    <ResponsiveContainer width="100%" height="100%">
                        <RechartsPieChart>
                            <Tooltip content={<ChartTooltipContent nameKey="name" />} />
                            <Pie data={pillarData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label>
                                {pillarData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={entry.fill} />
                                ))}
                            </Pie>
                             <Legend content={({ payload }) => {
                                return (
                                <ul className="flex justify-center gap-4 mt-4">
                                    {payload?.map((entry, index) => (
                                    <li key={`item-${index}`} className="flex items-center gap-2 text-sm">
                                        <span className="h-3 w-3 rounded-full" style={{ backgroundColor: entry.color }} />
                                        {entry.value}
                                    </li>
                                    ))}
                                </ul>
                                )
                            }} />
                        </RechartsPieChart>
                    </ResponsiveContainer>
                </ChartContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
                <div className="flex items-center gap-2">
                    <BarChart className="h-6 w-6 text-primary" />
                    <CardTitle className="font-headline text-2xl">Weekly Activity</CardTitle>
                </div>
                <CardDescription>Tasks and routines completed this week.</CardDescription>
            </CardHeader>
            <CardContent className="aspect-video">
                <ChartContainer config={weeklyActivityChartConfig} className="w-full h-[250px]">
                    <ResponsiveContainer width="100%" height="100%">
                        <RechartsBarChart data={weeklyActivityData}>
                            <XAxis dataKey="day" tickLine={false} axisLine={false} tickMargin={8} />
                            <YAxis />
                            <Tooltip cursor={false} content={<ChartTooltipContent hideLabel />} />
                            <Bar dataKey="tasks" fill="hsl(var(--primary))" radius={8} />
                        </RechartsBarChart>
                    </ResponsiveContainer>
                </ChartContainer>
            </CardContent>
          </Card>
        </div>
      </ScrollArea>
    </div>
  );
}
