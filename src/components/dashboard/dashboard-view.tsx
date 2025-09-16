
import { DailyTip } from "./daily-tip";
import { Routines } from "./routines";
import Logo from "../logo";
import { mockRoutines, mockTemplates } from "@/lib/mock-data";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { BookCopy, CheckCircle2, Dumbbell, Hand, PlusCircle } from "lucide-react";
import { Button } from "../ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Pillar } from "@/lib/types";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "../ui/carousel";
import { Separator } from "../ui/separator";

export function DashboardView() {
  const faithRoutines = mockRoutines.filter(r => r.pillar === 'Faith');
  const fitnessRoutines = mockRoutines.filter(r => r.pillar === 'Fitness');
  const focusRoutines = mockRoutines.filter(r => r.pillar === 'Focus');
  
  const pillarIcons: Record<Pillar, React.ElementType> = {
    Faith: Hand,
    Fitness: Dumbbell,
    Focus: BookCopy,
  };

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
                </TabsContent>
                <TabsContent value="fitness" className="space-y-4">
                    <Routines routines={fitnessRoutines} pillar="Fitness" />
                </TabsContent>
                <TabsContent value="focus" className="space-y-4">
                    <Routines routines={focusRoutines} pillar="Focus" />
                </TabsContent>
            </Tabs>
        </div>


        <div className="relative">
          <h2 className="text-2xl font-headline text-primary mb-4">Discover Templates</h2>
          <Carousel opts={{
            align: "start",
          }} className="w-full">
            <CarouselContent>
              {mockTemplates.map((template, index) => {
                const Icon = pillarIcons[template.pillar];
                return (
                  <CarouselItem key={index} className="basis-11/12 md:basis-1/2 lg:basis-1/3">
                     <div className="p-1">
                        <Card className="flex flex-col justify-between bg-card border shadow-sm h-full rounded-xl">
                          <div>
                            <CardHeader>
                                <div className="flex justify-between items-start">
                                    <div>
                                        <CardTitle className="font-headline text-lg mb-1">{template.title}</CardTitle>
                                        <CardDescription>{template.description}</CardDescription>
                                    </div>
                                    <div className="p-3 bg-primary/10 rounded-lg shrink-0">
                                        <Icon className="text-primary h-6 w-6" />
                                    </div>
                                </div>
                            </CardHeader>
                            <CardContent>
                                <Separator className="my-4" />
                                <ul className="space-y-3">
                                    {template.steps.slice(0, 3).map(step => (
                                        <li key={step.id} className="flex items-center gap-3 text-sm text-muted-foreground">
                                            <CheckCircle2 className="h-4 w-4 text-primary/50" />
                                            <span>{step.text}</span>
                                        </li>
                                    ))}
                                    {template.steps.length > 3 && (
                                       <li className="flex items-center gap-3 text-sm text-muted-foreground font-medium">
                                          <CheckCircle2 className="h-4 w-4 text-primary/50" />
                                           <span>...and {template.steps.length - 3} more steps.</span>
                                       </li>
                                    )}
                                </ul>
                            </CardContent>
                          </div>
                          <div className="p-4 pt-0">
                              <Button className="w-full bg-primary/90 hover:bg-primary text-primary-foreground">
                                  <PlusCircle className="mr-2 h-4 w-4" /> Add to My Routines
                              </Button>
                          </div>
                        </Card>
                     </div>
                  </CarouselItem>
                )
              })}
            </CarouselContent>
            <CarouselPrevious className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-background/50 backdrop-blur-sm" />
            <CarouselNext className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-background/50 backdrop-blur-sm" />
          </Carousel>
        </div>
      </div>
    </div>
  );
}
