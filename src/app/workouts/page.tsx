
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ChevronLeft, Wind, Home, Dumbbell } from 'lucide-react';
import Link from 'next/link';

export default function WorkoutsPage() {
  return (
    <div className="bg-background flex-1 flex flex-col">
       <header className="sticky top-0 bg-background/80 backdrop-blur-sm z-10 p-4 border-b flex items-center gap-4">
        <Button asChild variant="ghost" size="icon">
            <Link href="/">
                <ChevronLeft className="h-6 w-6" />
            </Link>
        </Button>
        <h1 className="text-xl font-headline font-bold text-primary text-center">
            Workouts
        </h1>
      </header>
      <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6">
        <Card>
            <CardHeader>
                 <div className="flex items-center gap-4">
                    <Home className="h-6 w-6 text-primary" />
                    <CardTitle className="font-headline text-2xl">Light Workouts</CardTitle>
                </div>
                <CardDescription>
                    Equipment-free exercises you can do at home.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <p className="text-muted-foreground">A library of guided home workouts is coming soon.</p>
            </CardContent>
        </Card>
        <Card>
            <CardHeader>
                <div className="flex items-center gap-4">
                    <Wind className="h-6 w-6 text-primary" />
                    <CardTitle className="font-headline text-2xl">Nature Workouts</CardTitle>
                </div>
                <CardDescription>
                    Take your fitness outdoors and connect with nature.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <p className="text-muted-foreground">Guided outdoor activities and routines will be available here.</p>
            </CardContent>
        </Card>
         <Card>
            <CardHeader>
                 <div className="flex items-center gap-4">
                    <Dumbbell className="h-6 w-6 text-primary" />
                    <CardTitle className="font-headline text-2xl">Gym Coach</CardTitle>
                </div>
                <CardDescription>
                    Structured gym plans to help you achieve your goals.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <p className="text-muted-foreground">Personalized gym coaching and workout plans are coming soon.</p>
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
