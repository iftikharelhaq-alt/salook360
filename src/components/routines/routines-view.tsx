
'use client';

import { useState } from 'react';
import { Routines } from "@/components/dashboard/routines";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { RoutineForm } from '@/components/dashboard/routine-form';
import type { Routine } from '@/lib/types';
import { Search, Wand2 } from 'lucide-react';
import Link from 'next/link';
import { Card } from '../ui/card';
import { mockTemplates } from '@/lib/mock-data';

export function RoutinesView({ header }: { header: React.ReactNode }) {
    const [customRoutines, setCustomRoutines] = useState<Routine[]>([]);
    const [isCreateOpen, setCreateOpen] = useState(false);

    const handleRoutineCreated = (newRoutine: Routine) => {
        setCustomRoutines(prev => [...prev, newRoutine]);
        // Also add it to the 'global' mock data to simulate it appearing in discover
        if (!mockTemplates.find(t => t.id === newRoutine.id)) {
            mockTemplates.push({ ...newRoutine, isTemplate: true });
        }
        setCreateOpen(false);
    }

    return (
        <div className="bg-background flex-1 flex flex-col">
            {header}
            <div className="p-4 md:p-6 space-y-6 flex-1 overflow-y-auto">
                <Dialog open={isCreateOpen} onOpenChange={setCreateOpen}>
                    <DialogTrigger asChild>
                         <Button variant="outline" className="w-full border-dashed border-2 text-lg py-8 flex-col h-auto">
                            <Wand2 className="h-8 w-8 mb-2 text-accent" />
                            <span className="font-headline">Create Routine with AI</span>
                         </Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-[425px]">
                        <DialogHeader>
                            <DialogTitle>SALOOK AI</DialogTitle>
                            <DialogDescription>
                                Describe your goal and let our AI create a personalized routine for you.
                            </DialogDescription>
                        </DialogHeader>
                        <RoutineForm onRoutineCreated={handleRoutineCreated} />
                    </DialogContent>
                </Dialog>
                
                {customRoutines.length > 0 ? (
                    <div className="space-y-4">
                        <h2 className="text-xl font-headline text-primary">Your Custom Routines</h2>
                        {customRoutines.map((routine) => (
                           <Routines key={routine.id} routines={[routine]} pillar={routine.pillar} />
                        ))}
                    </div>
                ) : (
                     <div className="text-center py-10 px-4 border-2 border-dashed rounded-lg">
                        <h3 className="text-lg font-semibold text-foreground">No Custom Routines Yet</h3>
                        <p className="text-sm text-muted-foreground mt-2">
                           Click the button above to create your first personalized routine with AI.
                        </p>
                    </div>
                )}
                
                <div className="relative pt-6">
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
    )
}
