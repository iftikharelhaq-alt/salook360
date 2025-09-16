
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ChevronLeft, Mic, Book } from 'lucide-react';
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
                    <Mic className="h-6 w-6 text-primary" />
                    <CardTitle className="font-headline text-2xl">Tarteel & Lehjaat</CardTitle>
                </div>
                <CardDescription>
                    For those who can read. Listen to various recitations.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <p className="text-muted-foreground">Reciter options and player will be available here.</p>
            </CardContent>
        </Card>
         <Card>
            <CardHeader>
                 <div className="flex items-center gap-4">
                    <Book className="h-6 w-6 text-primary" />
                    <CardTitle className="font-headline text-2xl">Beginner's Corner</CardTitle>
                </div>
                <CardDescription>
                    New to reading? Start your journey here.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <p className="text-muted-foreground">Interactive lessons and guides for learning to read the Quran will be available here.</p>
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
