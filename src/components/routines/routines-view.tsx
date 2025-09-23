
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import type { Routine, User } from '@/lib/types';
import { Search, Wand2, Users } from 'lucide-react';
import Link from 'next/link';
import { Card } from '../ui/card';
import { mockTemplates, mockUsers } from '@/lib/mock-data';
import { CreateRoutineDialog } from './create-routine-dialog';
import { useTranslation } from '@/hooks/use-translation';
import { SharedRoutines } from '../social/shared-routines';
import { RoutineCard } from '../dashboard/routines';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '../ui/sheet';

const currentUserId = 'u5';

export function RoutinesView({ header }: { header: React.ReactNode }) {
    const { t } = useTranslation();
    const [customRoutines, setCustomRoutines] = useState<Routine[]>([]);
    const [isCreateOpen, setCreateOpen] = useState(false);
    const currentUser = mockUsers.find(u => u.id === currentUserId);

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
                <CreateRoutineDialog
                    open={isCreateOpen}
                    onOpenChange={setCreateOpen}
                    onRoutineSet={handleRoutineCreated}
                >
                    <Button variant="outline" className="w-full border-dashed border-2 text-lg py-8 flex-col h-auto">
                        <Wand2 className="h-8 w-8 mb-2 text-accent" />
                        <span className="font-headline">{t('createRoutineWithAI')}</span>
                    </Button>
                </CreateRoutineDialog>
                
                <div>
                    <h2 className="text-xl font-headline text-primary mb-4">{t('yourCustomRoutines')}</h2>
                     {customRoutines.length > 0 ? (
                        <div className="space-y-4">
                            {customRoutines.map((routine) => (
                            <RoutineCard key={routine.id} routine={routine} />
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-6 px-4 border-2 border-dashed rounded-lg">
                            <h3 className="text-lg font-semibold text-foreground">No Custom Routines Yet</h3>
                            <p className="text-sm text-muted-foreground mt-2">
                                Click the button above to create your first personalized routine with AI.
                            </p>
                        </div>
                    )}
                </div>
                
                 <Sheet>
                    <SheetTrigger asChild>
                        <Button variant="outline" className="w-full">
                            <Users className="mr-2" />
                            {t('sharedRoutineTracker')}
                        </Button>
                    </SheetTrigger>
                    <SheetContent>
                        <SheetHeader>
                            <SheetTitle className="font-headline text-primary text-2xl">{t('sharedRoutineTracker')}</SheetTitle>
                        </SheetHeader>
                        <SharedRoutines />
                    </SheetContent>
                </Sheet>

                <div className="relative pt-6">
                  <Link href="/discover">
                    <Card className="flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-accent/20 to-accent/5 border-accent/30 hover:border-accent transition-colors shadow-sm">
                        <div className="p-3 bg-accent rounded-full mb-3">
                            <Search className="h-8 w-8 text-accent-foreground" />
                        </div>
                        <h2 className="text-xl font-headline text-accent-foreground">{t('discoverTemplates')}</h2>
                        <p className="text-sm text-muted-foreground">{t('discoverTemplatesDesc')}</p>
                    </Card>
                  </Link>
                </div>
            </div>
        </div>
    )
}
