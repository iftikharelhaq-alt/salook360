

'use client';

import Link from "next/link";
import { DailyTip } from "./daily-tip";
import { Routines } from "./routines";
import Logo from "../logo";
import { mockRoutines } from "@/lib/mock-data";
import { Card } from "../ui/card";
import { BookCopy, Dumbbell, Hand, Search, BookOpenCheck, ShieldCheck, HeartPulse, Salad, Check, ChevronDown, Target, BookText } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { WaterIntakeCard } from "./water-intake-card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { useTranslation } from "@/hooks/use-translation";


export function DashboardView({ header }: { header: React.ReactNode }) {
  const { t } = useTranslation();
  const faithRoutines = mockRoutines.filter(r => r.pillar === 'Faith');
  const fitnessRoutines = mockRoutines.filter(r => r.pillar === 'Fitness' && r.id !== '4'); // Exclude water intake
  const focusRoutines = mockRoutines.filter(r => r.pillar === 'Focus');
  const waterRoutine = mockRoutines.find(r => r.id === '4');


  return (
    <div className="bg-background flex-1 flex flex-col">
      {header}
      
      <div className="p-4 md:p-6 space-y-6 flex-1 overflow-y-auto">
        <DailyTip />

        <div>
            <h2 className="text-2xl font-headline text-primary mb-4">{t('dashboard_routine_title')}</h2>
            <Tabs defaultValue="faith" className="w-full">
                <TabsList className="grid w-full grid-cols-3">
                    <TabsTrigger value="faith">
                        <Hand className="mr-2" /> {t('dashboard_tab_faith')}
                    </TabsTrigger>
                    <TabsTrigger value="fitness">
                        <Dumbbell className="mr-2" /> {t('dashboard_tab_fitness')}
                    </TabsTrigger>
                    <TabsTrigger value="focus">
                        <BookCopy className="mr-2" /> {t('dashboard_tab_focus')}
                    </TabsTrigger>
                </TabsList>
                <TabsContent value="faith" className="space-y-4">
                    <Routines routines={faithRoutines} pillar="Faith" />
                    <Link href="/quran">
                        <Card className="flex items-center p-4 gap-4 hover:bg-primary/5 transition-colors">
                            <div className="p-3 bg-primary/10 rounded-lg">
                                <BookOpenCheck className="h-6 w-6 text-primary" />
                            </div>
                            <div>
                                <h3 className="font-headline text-lg text-primary">{t('dashboard_quran_recitation_title')}</h3>
                                <p className="text-sm text-muted-foreground">{t('dashboard_quran_recitation_desc')}</p>
                            </div>
                        </Card>
                    </Link>
                     <Link href="/adhkar">
                        <Card className="flex items-center p-4 gap-4 hover:bg-primary/5 transition-colors">
                            <div className="p-3 bg-primary/10 rounded-lg">
                                <ShieldCheck className="h-6 w-6 text-primary" />
                            </div>
                            <div>
                                <h3 className="font-headline text-lg text-primary">{t('dashboard_adhkar_title')}</h3>
                                <p className="text-sm text-muted-foreground">{t('dashboard_adhkar_desc')}</p>
                            </div>
                        </Card>
                    </Link>
                </TabsContent>
                <TabsContent value="fitness" className="space-y-4">
                    {waterRoutine && <WaterIntakeCard routine={waterRoutine} />}
                    <Routines routines={fitnessRoutines} pillar="Fitness" />
                    <Link href="/workouts">
                        <Card className="flex items-center p-4 gap-4 hover:bg-secondary/5 transition-colors">
                            <div className="p-3 bg-secondary/10 rounded-lg">
                                <HeartPulse className="h-6 w-6 text-secondary" />
                            </div>
                            <div>
                                <h3 className="font-headline text-lg text-primary">{t('dashboard_workouts_title')}</h3>
                                <p className="text-sm text-muted-foreground">{t('dashboard_workouts_desc')}</p>
                            </div>
                        </Card>
                    </Link>
                    <Link href="/diet">
                        <Card className="flex items-center p-4 gap-4 hover:bg-primary/5 transition-colors">
                            <div className="p-3 bg-primary/10 rounded-lg">
                                <Salad className="h-6 w-6 text-primary" />
                            </div>
                            <div>
                                <h3 className="font-headline text-lg text-primary">{t('dashboard_diet_title')}</h3>
                                <p className="text-sm text-muted-foreground">{t('dashboard_diet_desc')}</p>
                            </div>
                        </Card>
                    </Link>
                </TabsContent>
                <TabsContent value="focus" className="space-y-4">
                    <Routines routines={focusRoutines} pillar="Focus" />
                     <Link href="/monthly-goal">
                        <Card className="flex items-center p-4 gap-4 hover:bg-primary/5 transition-colors">
                            <div className="p-3 bg-primary/10 rounded-lg">
                                <Target className="h-6 w-6 text-primary" />
                            </div>
                            <div>
                                <h3 className="font-headline text-lg text-primary">{t('dashboard_goal_title')}</h3>
                                <p className="text-sm text-muted-foreground">{t('dashboard_goal_desc')}</p>
                            </div>
                        </Card>
                    </Link>
                     <Link href="/diary">
                        <Card className="flex items-center p-4 gap-4 hover:bg-primary/5 transition-colors">
                            <div className="p-3 bg-primary/10 rounded-lg">
                                <BookText className="h-6 w-6 text-primary" />
                            </div>
                            <div>
                                <h3 className="font-headline text-lg text-primary">{t('dashboard_diary_title')}</h3>
                                <p className="text-sm text-muted-foreground">{t('dashboard_diary_desc')}</p>
                            </div>
                        </Card>
                    </Link>
                </TabsContent>
            </Tabs>
        </div>
      </div>
    </div>
  );
}
