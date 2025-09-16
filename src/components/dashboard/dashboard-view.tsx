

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


export function DashboardView({ header }: { header: React.ReactNode }) {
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
            <h2 className="text-2xl font-headline text-primary mb-4">SALOOK360 Routine</h2>
            <Tabs defaultValue="faith" className="w-full">
                <TabsList className="grid w-full grid-cols-3">
                    <TabsTrigger value="faith">
                        <Hand className="mr-2" /> Faith
                    </TabsTrigger>
                    <TabsTrigger value="fitness">
                        <Dumbbell className="mr-2" /> Fitness
                    </TabsTrigger>
                    <TabsTrigger value="focus">
                        <BookCopy className="mr-2" /> Focus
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
                                <h3 className="font-headline text-lg text-primary">Quran Recitation</h3>
                                <p className="text-sm text-muted-foreground">Listen, learn, and reflect.</p>
                            </div>
                        </Card>
                    </Link>
                     <Link href="/adhkar">
                        <Card className="flex items-center p-4 gap-4 hover:bg-primary/5 transition-colors">
                            <div className="p-3 bg-primary/10 rounded-lg">
                                <ShieldCheck className="h-6 w-6 text-primary" />
                            </div>
                            <div>
                                <h3 className="font-headline text-lg text-primary">Adhkar</h3>
                                <p className="text-sm text-muted-foreground">Morning, evening, and post-salah remembrances.</p>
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
                                <h3 className="font-headline text-lg text-primary">Workouts</h3>
                                <p className="text-sm text-muted-foreground">Explore different exercise routines.</p>
                            </div>
                        </Card>
                    </Link>
                    <Link href="/diet">
                        <Card className="flex items-center p-4 gap-4 hover:bg-primary/5 transition-colors">
                            <div className="p-3 bg-primary/10 rounded-lg">
                                <Salad className="h-6 w-6 text-primary" />
                            </div>
                            <div>
                                <h3 className="font-headline text-lg text-primary">Healthy Diet</h3>
                                <p className="text-sm text-muted-foreground">Tips and recipes for a balanced diet.</p>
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
                                <h3 className="font-headline text-lg text-primary">GOAL</h3>
                                <p className="text-sm text-muted-foreground">Track your progress towards a big goal.</p>
                            </div>
                        </Card>
                    </Link>
                     <Link href="/diary">
                        <Card className="flex items-center p-4 gap-4 hover:bg-primary/5 transition-colors">
                            <div className="p-3 bg-primary/10 rounded-lg">
                                <BookText className="h-6 w-6 text-primary" />
                            </div>
                            <div>
                                <h3 className="font-headline text-lg text-primary">Daily Diary</h3>
                                <p className="text-sm text-muted-foreground">Reflect, record, and grow.</p>
                            </div>
                        </Card>
                    </Link>
                </TabsContent>
            </Tabs>
        </div>


        <div className="relative">
          <Link href="/discover">
            <Card className="flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-accent/20 to-accent/5 border-accent/30 hover:border-accent transition-colors shadow-sm">
                <div className="p-3 bg-accent rounded-full mb-3">
                    <Search className="h-8 w-8 text-accent-foreground" />
                </div>
                <h2 className="text-xl font-headline text-accent-foreground">Discover Templates</h2>
                <p className="text-sm text-muted-foreground">Browse our library of expert-curated routines.</p>
            </Card>
          </Link>
        </div>
      </div>
    </div>
  );
}
