
'use client';

import Link from "next/link";
import { DailyTip } from "./daily-tip";
import { mockRoutines } from "@/lib/mock-data";
import { Card } from "../ui/card";
import { BookCopy, Dumbbell, Hand, BookOpenCheck, ShieldCheck, HeartPulse, Salad, Target, BookText } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { WaterIntakeCard } from "./water-intake-card";
import { useTranslation } from "@/hooks/use-translation";
import { TodoList } from "./todo-list";
import { SalahTracker } from "./salah-tracker";


export function DashboardView({ header }: { header: React.ReactNode }) {
  const { t } = useTranslation();
  const waterRoutine = mockRoutines.find(r => r.id === '4');


  return (
    <div className="bg-background flex-1 flex flex-col">
      {header}
      
      <div className="p-4 md:p-6 space-y-6 flex-1 overflow-y-auto">
        <DailyTip />

        <div>
            <h2 className="text-2xl font-headline text-primary mb-4">{t('salook360Routine')}</h2>
            <Tabs defaultValue="faith" className="w-full">
                <TabsList className="grid w-full grid-cols-3">
                    <TabsTrigger value="faith">
                        <Hand className="mr-2" /> {t('faith')}
                    </TabsTrigger>
                    <TabsTrigger value="fitness">
                        <Dumbbell className="mr-2" /> {t('fitness')}
                    </TabsTrigger>
                    <TabsTrigger value="focus">
                        <BookCopy className="mr-2" /> {t('focus')}
                    </TabsTrigger>
                </TabsList>
                <TabsContent value="faith" className="space-y-4">
                    <SalahTracker />
                    <Link href="/quran">
                        <Card className="flex items-center p-4 gap-4 hover:bg-primary/5 transition-colors">
                            <div className="p-3 bg-primary/10 rounded-lg">
                                <BookOpenCheck className="h-6 w-6 text-primary" />
                            </div>
                            <div>
                                <h3 className="font-headline text-lg text-primary">{t('quranRecitation')}</h3>
                                <p className="text-sm text-muted-foreground">{t('quranRecitationDesc')}</p>
                            </div>
                        </Card>
                    </Link>
                     <Link href="/adhkar">
                        <Card className="flex items-center p-4 gap-4 hover:bg-primary/5 transition-colors">
                            <div className="p-3 bg-primary/10 rounded-lg">
                                <ShieldCheck className="h-6 w-6 text-primary" />
                            </div>
                            <div>
                                <h3 className="font-headline text-lg text-primary">{t('adhkar')}</h3>
                                <p className="text-sm text-muted-foreground">{t('adhkarDesc')}</p>
                            </div>
                        </Card>
                    </Link>
                </TabsContent>
                <TabsContent value="fitness" className="space-y-4">
                    {waterRoutine && <WaterIntakeCard routine={waterRoutine} />}
                    <Link href="/workouts">
                        <Card className="flex items-center p-4 gap-4 hover:bg-secondary/5 transition-colors">
                            <div className="p-3 bg-secondary/10 rounded-lg">
                                <HeartPulse className="h-6 w-6 text-secondary" />
                            </div>
                            <div>
                                <h3 className="font-headline text-lg text-primary">{t('workouts')}</h3>
                                <p className="text-sm text-muted-foreground">{t('workoutsDesc')}</p>
                            </div>
                        </Card>
                    </Link>
                    <Link href="/diet">
                        <Card className="flex items-center p-4 gap-4 hover:bg-primary/5 transition-colors">
                            <div className="p-3 bg-primary/10 rounded-lg">
                                <Salad className="h-6 w-6 text-primary" />
                            </div>
                            <div>
                                <h3 className="font-headline text-lg text-primary">{t('healthyDiet')}</h3>
                                <p className="text-sm text-muted-foreground">{t('healthyDietDesc')}</p>
                            </div>
                        </Card>
                    </Link>
                </TabsContent>
                <TabsContent value="focus" className="space-y-4">
                    <TodoList />
                     <Link href="/monthly-goal">
                        <Card className="flex items-center p-4 gap-4 hover:bg-primary/5 transition-colors">
                            <div className="p-3 bg-primary/10 rounded-lg">
                                <Target className="h-6 w-6 text-primary" />
                            </div>
                            <div>
                                <h3 className="font-headline text-lg text-primary">{t('goal')}</h3>
                                <p className="text-sm text-muted-foreground">{t('goalDesc')}</p>
                            </div>
                        </Card>
                    </Link>
                     <Link href="/diary">
                        <Card className="flex items-center p-4 gap-4 hover:bg-primary/5 transition-colors">
                            <div className="p-3 bg-primary/10 rounded-lg">
                                <BookText className="h-6 w-6 text-primary" />
                            </div>
                            <div>
                                <h3 className="font-headline text-lg text-primary">{t('dailyDiary')}</h3>
                                <p className="text-sm text-muted-foreground">{t('dailyDiaryDesc')}</p>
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
