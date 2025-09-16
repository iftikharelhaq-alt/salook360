
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ChevronLeft, Mic, BookOpen, Waves, Book } from 'lucide-react';
import Link from 'next/link';

export default function QuranPage() {
  return (
    <div className="bg-background flex-1 flex flex-col">
       <header className="sticky top-0 bg-background/80 backdrop-blur-sm z-10 p-4 border-b flex items-center gap-4">
        <Button asChild variant="ghost" size="icon">
            <Link href="/">
                <ChevronLeft className="h-6 w-6" />
            </Link>
        </Button>
        <h1 className="text-xl font-headline font-bold text-primary text-center">
            Quran Recitation
        </h1>
      </header>
      <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6">
        <Card>
            <CardHeader>
                 <div className="flex items-center gap-4">
                    <Book className="h-6 w-6 text-primary" />
                    <CardTitle className="font-headline text-2xl">Iqra</CardTitle>
                </div>
                <CardDescription>
                    Learn Qaeda and Quran reading from scratch.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <p className="text-muted-foreground">Interactive lessons for beginners will be available here.</p>
            </CardContent>
        </Card>
        <Card>
            <CardHeader>
                <div className="flex items-center gap-4">
                    <Mic className="h-6 w-6 text-primary" />
                    <CardTitle className="font-headline text-2xl">Tarteel</CardTitle>
                </div>
                <CardDescription>
                    Practice your recitation with different Qaris.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <p className="text-muted-foreground">Reciter options and player will be available here.</p>
            </CardContent>
        </Card>
         <Card>
            <CardHeader>
                 <div className="flex items-center gap-4">
                    <Waves className="h-6 w-6 text-primary" />
                    <CardTitle className="font-headline text-2xl">SOUL FOOD</CardTitle>
                </div>
                <CardDescription>
                    Immerse yourself in the words of Allah.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <p className="text-muted-foreground">A curated selection of powerful recitations for listening will be available here.</p>
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
