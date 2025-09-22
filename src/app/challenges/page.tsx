
import { Button } from '@/components/ui/button';
import { ChevronLeft } from 'lucide-react';
import Link from 'next/link';
import { ChallengeCard } from '@/components/challenges/challenge-card';
import { mockChallenges } from '@/lib/mock-data';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useTranslation } from '@/hooks/use-translation';

export default function ChallengesPage() {
    const { t } = useTranslation();
    return (
        <div className="bg-background flex flex-col h-full">
            <header className="sticky top-0 bg-background/80 backdrop-blur-sm z-10 p-4 border-b flex items-center gap-4">
                <Button asChild variant="ghost" size="icon">
                    <Link href="/">
                        <ChevronLeft className="h-6 w-6" />
                    </Link>
                </Button>
                <h1 className="text-xl font-headline font-bold text-primary text-center flex-1">
                    {t('allChallenges')}
                </h1>
                <Button variant="ghost" size="icon" className="opacity-0 cursor-default">
                    <ChevronLeft className="h-6 w-6" />
                </Button>
            </header>
            <ScrollArea className="flex-1">
                <div className="p-4 md:p-6 space-y-4">
                    {mockChallenges.map(challenge => (
                        <ChallengeCard key={challenge.id} challenge={challenge} />
                    ))}
                </div>
            </ScrollArea>
        </div>
    );
}
