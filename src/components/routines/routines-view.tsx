

import { Routines } from "@/components/dashboard/routines";
import { mockRoutines } from "@/lib/mock-data";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BookCopy, Dumbbell, Hand } from "lucide-react";

export function RoutinesView({ header }: { header: React.ReactNode }) {
    const faithRoutines = mockRoutines.filter(r => r.pillar === 'Faith');
    const fitnessRoutines = mockRoutines.filter(r => r.pillar === 'Fitness');
    const focusRoutines = mockRoutines.filter(r => r.pillar === 'Focus');

    return (
        <div className="bg-background flex-1 flex flex-col">
            {header}
            <div className="p-4 md:p-6 space-y-6 flex-1 overflow-y-auto">
                 <Tabs defaultValue="all" className="w-full">
                    <TabsList className="grid w-full grid-cols-4">
                        <TabsTrigger value="all">All</TabsTrigger>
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
                    <TabsContent value="all" className="space-y-4">
                        <Routines routines={mockRoutines} pillar="Faith" />
                    </TabsContent>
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
        </div>
    )
}
