
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ChevronLeft, BookHeart, CalendarDays, UtensilsCrossed } from 'lucide-react';
import Link from 'next/link';
import { ScrollArea } from '@/components/ui/scroll-area';

export default function DietPage() {
  return (
    <div className="bg-background flex-1 flex flex-col">
       <header className="sticky top-0 bg-background/80 backdrop-blur-sm z-10 p-4 border-b flex items-center gap-4">
        <Button asChild variant="ghost" size="icon">
            <Link href="/">
                <ChevronLeft className="h-6 w-6" />
            </Link>
        </Button>
        <h1 className="text-xl font-headline font-bold text-primary text-center">
            Healthy Diet
        </h1>
      </header>
      <ScrollArea className="flex-1">
        <div className="p-4 md:p-6 space-y-6">
            <Card>
                <CardHeader>
                    <div className="flex items-center gap-4">
                        <BookHeart className="h-6 w-6 text-primary" />
                        <CardTitle className="font-headline text-2xl">Sunnah-Inspired Diet</CardTitle>
                    </div>
                    <CardDescription>
                        Embrace a healthier lifestyle with Prophetic guidance.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground">Tips and information on Sunnah foods and eating habits coming soon.</p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <div className="flex items-center gap-4">
                        <CalendarDays className="h-6 w-6 text-primary" />
                        <CardTitle className="font-headline text-2xl">Meal Plans</CardTitle>
                    </div>
                    <CardDescription>
                        Structured meal plans for different dietary goals.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground">Customizable and curated meal plans are coming soon.</p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <div className="flex items-center gap-4">
                        <UtensilsCrossed className="h-6 w-6 text-primary" />
                        <CardTitle className="font-headline text-2xl">Recipe Finder</CardTitle>
                    </div>
                    <CardDescription>
                        Discover healthy and delicious recipes.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground">A searchable database of healthy recipes will be available here soon.</p>
                </CardContent>
            </Card>
        </div>
      </ScrollArea>
    </div>
  );
}
