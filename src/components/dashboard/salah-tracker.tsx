
"use client";

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { cn } from '@/lib/utils';
import { Button } from '../ui/button';
import { Hand, MoreVertical, Trash2, Bell, AlarmClock } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator
} from "@/components/ui/dropdown-menu";
import { useTranslation } from '@/hooks/use-translation';
import { Switch } from '../ui/switch';
import { Label } from '../ui/label';

// Mock data for prayer times. In a real app, this would come from an API.
const salahData = [
    { nameKey: 'tahajjud', time: '03:00', isOptional: true },
    { nameKey: 'fajr', time: '04:30', isOptional: false },
    { nameKey: 'ishraaq', time: '06:15', isOptional: true },
    { nameKey: 'chasht', time: '10:00', isOptional: true },
    { nameKey: 'dhuhr', time: '13:15', isOptional: false },
    { nameKey: 'asr', time: '16:45', isOptional: false },
    { nameKey: 'maghrib', time: '19:00', isOptional: false },
    { nameKey: 'awabeen', time: '19:20', isOptional: true },
    { nameKey: 'isha', time: '20:30', isOptional: false },
];


type Prayer = {
    id: string;
    name: string;
    time?: string;
    completed: boolean;
    isOptional: boolean;
};

export function SalahTracker() {
    const { t } = useTranslation();
    const [prayers, setPrayers] = useState<Prayer[]>([]);
    const [reminders, setReminders] = useState(true);

    useEffect(() => {
        const initialPrayers: Prayer[] = salahData.map(salah => ({
            id: salah.nameKey,
            name: t(salah.nameKey),
            time: salah.time,
            completed: false,
            isOptional: salah.isOptional,
        }));
        setPrayers(initialPrayers);
    }, [t]);

    const handlePrayerToggle = (prayerId: string) => {
        setPrayers(prevPrayers =>
            prevPrayers.map(p =>
                p.id === prayerId ? { ...p, completed: !p.completed } : p
            )
        );
    };

    return (
        <Card className='shadow-neumorphic'>
            <CardHeader className="flex flex-row items-center justify-between pb-4">
                <CardTitle className="text-lg font-headline flex items-center gap-2">
                    <Hand className="h-5 w-5 text-primary" />
                    {t('dailySalah')}
                </CardTitle>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground">
                        <MoreVertical className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <div className="px-2 py-1.5">
                         <div className="flex items-center justify-between space-x-4">
                            <Label htmlFor="reminders-switch" className="flex flex-col space-y-1">
                                <span className="font-medium">Reminders</span>
                                <span className="text-xs text-muted-foreground">
                                    5 mins before each salah
                                </span>
                            </Label>
                            <Switch id="reminders-switch" checked={reminders} onCheckedChange={setReminders} />
                        </div>
                    </div>
                  </DropdownMenuContent>
                </DropdownMenu>
            </CardHeader>
            <CardContent>
                <ul className="space-y-3">
                    {prayers.map((prayer) => (
                        <li key={prayer.id} className="flex items-center gap-3">
                            <Checkbox
                                id={prayer.id}
                                checked={prayer.completed}
                                onCheckedChange={() => handlePrayerToggle(prayer.id)}
                                className="h-5 w-5 rounded-full data-[state=checked]:bg-primary"
                            />
                            <div className="flex-1 flex justify-between items-center">
                                <label
                                    htmlFor={prayer.id}
                                    className={cn("font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70",
                                    prayer.completed && "line-through text-muted-foreground",
                                    prayer.isOptional && "font-normal text-muted-foreground")}
                                >
                                    {prayer.name}
                                </label>
                                {prayer.time && (
                                    <div className='flex items-center gap-1 text-sm text-muted-foreground'>
                                        <AlarmClock className='h-4 w-4' />
                                        <span>{prayer.time}</span>
                                    </div>
                                )}
                            </div>
                        </li>
                    ))}
                </ul>
            </CardContent>
        </Card>
    );
}
