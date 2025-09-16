
import Link from "next/link";
import { DailyTip } from "./daily-tip";
import { Routines } from "./routines";
import Logo from "../logo";
import { mockRoutines } from "@/lib/mock-data";
import { Card } from "../ui/card";
import { BookCopy, Dumbbell, Hand, Search, BookOpenCheck, ShieldCheck, HeartPulse, Salad, Check } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { WaterIntakeCard } from "./water-intake-card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const workouts = [
    { name: "Push-ups", description: "Great for chest, shoulders, and triceps." },
    { name: "Squats", description: "Builds lower body strength." },
    { name: "Plank", description: "Excellent for core stability." },
    { name: "Jumping Jacks", description: "A full-body cardio exercise." },
    { name: "Lunges", description: "Targets your legs and glutes." },
]

export function DashboardView() {
  const faithRoutines = mockRoutines.filter(r => r.pillar === 'Faith');
  const fitnessRoutines = mockRoutines.filter(r => r.pillar === 'Fitness' && r.id !== '4'); // Exclude water intake
  const focusRoutines = mockRoutines.filter(r => r.pillar === 'Focus');
  const waterRoutine = mockRoutines.find(r => r.id === '4');


  return (
    <div className="bg-background flex-1 flex flex-col">
      <header className="p-4 md:p-6 flex items-center justify-between sticky top-0 bg-background/80 backdrop-blur-sm z-10 border-b">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Hello,</h1>
          <p className="text-3xl font-headline text-primary">Sincere Seeker</p>
        </div>
        <Logo />
      </header>
      
      <div className="p-4 md:p-6 space-y-6 flex-1 overflow-y-auto">
        <DailyTip />

        <div>
            <h2 className="text-2xl font-headline text-primary mb-4">My Routines</h2>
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
                    <Accordion type="single" collapsible className="w-full space-y-4">
                        <AccordionItem value="light-workout" className="border-b-0">
                             <Card className="p-0">
                                <AccordionTrigger className="flex items-center p-4 gap-4 hover:no-underline">
                                    <div className="p-3 bg-secondary/10 rounded-lg">
                                        <HeartPulse className="h-6 w-6 text-secondary" />
                                    </div>
                                    <div className="text-left">
                                        <h3 className="font-headline text-lg text-primary">Light Workout</h3>
                                        <p className="text-sm text-muted-foreground">Quick exercises to stay active.</p>
                                    </div>
                                </AccordionTrigger>
                                <AccordionContent className="px-4 pb-4">
                                     <ul className="space-y-3 pt-4 border-t">
                                        {workouts.map((workout) => (
                                        <li key={workout.name} className="flex items-start gap-3">
                                            <div className="p-1 bg-green-100 rounded-full mt-1">
                                                 <Check className="h-4 w-4 text-primary" />
                                            </div>
                                            <div>
                                                <h4 className="font-semibold">{workout.name}</h4>
                                                <p className="text-sm text-muted-foreground">{workout.description}</p>
                                            </div>
                                        </li>
                                        ))}
                                    </ul>
                                </AccordionContent>
                             </Card>
                        </AccordionItem>
                        <AccordionItem value="healthy-diet" className="border-b-0">
                             <Card className="p-0">
                                <AccordionTrigger className="flex items-center p-4 gap-4 hover:no-underline">
                                     <div className="p-3 bg-primary/10 rounded-lg">
                                        <Salad className="h-6 w-6 text-primary" />
                                    </div>
                                    <div className="text-left">
                                        <h3 className="font-headline text-lg text-primary">Healthy Diet</h3>
                                        <p className="text-sm text-muted-foreground">Tips and recipes for a balanced diet.</p>
                                    </div>
                                </AccordionTrigger>
                                <AccordionContent className="px-4 pb-4">
                                    <div className="pt-4 border-t text-center text-muted-foreground">
                                        Diet tips and recipes coming soon!
                                    </div>
                                </AccordionContent>
                             </Card>
                        </AccordionItem>
                    </Accordion>
                </TabsContent>
                <TabsContent value="focus" className="space-y-4">
                    <Routines routines={focusRoutines} pillar="Focus" />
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
