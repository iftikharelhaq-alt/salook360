
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ChevronLeft } from 'lucide-react';
import Link from 'next/link';

export default function AdhkarPage() {
  return (
    <div className="bg-background flex-1 flex flex-col">
       <header className="sticky top-0 bg-background/80 backdrop-blur-sm z-10 p-4 border-b flex items-center gap-4">
        <Button asChild variant="ghost" size="icon">
            <Link href="/">
                <ChevronLeft className="h-6 w-6" />
            </Link>
        </Button>
        <h1 className="text-xl font-headline font-bold text-primary text-center">
            Adhkar & Supplications
        </h1>
      </header>
      <div className="flex-1 overflow-y-auto p-4 md:p-6 flex items-center justify-center">
        <Card className="w-full max-w-md">
            <CardHeader>
                <CardTitle className="font-headline text-2xl text-center">Coming Soon</CardTitle>
            </CardHeader>
            <CardContent>
                <p className="text-muted-foreground text-center">
                    A dedicated space for morning, evening, and post-salah remembrances is being prepared. Stay tuned!
                </p>
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
