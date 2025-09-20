
'use client';

import { Button } from '@/components/ui/button';
import { ChevronLeft } from 'lucide-react';
import Link from 'next/link';
import { ChallengeCard } from '@/components/challenges/challenge-card';
import { mockChallenges, challengeCategories } from '@/lib/mock-data';
import { ScrollArea } from '@/components/ui/scroll-area';
import { notFound } from 'next/navigation';
import type { ChallengeCategory } from '@/lib/types';
import { useTranslation } from '@/hooks/use-translation';


export default function ChallengeCategoryPage({ params: { category: categorySlug } }: { params: { category: string } }) {
    const { t } = useTranslation();
    const categoryInfo = challengeCategories.find(c => c.href === `/challenges/${categorySlug}`);
    
    if (!categoryInfo) {
        notFound();
    }

    const challenges = mockChallenges.filter(challenge => challenge.category === categoryInfo.title);

    return (
        <div className="bg-background flex flex-col h-full">
            <header className="sticky top-0 bg-background/80 backdrop-blur-sm z-10 p-4 border-b flex items-center gap-4">
                <Button asChild variant="ghost" size="icon">
                    <Link href="/">
                        <ChevronLeft className="h-6 w-6" />
                    </Link>
                </Button>
                <h1 className="text-xl font-headline font-bold text-primary text-center flex-1">
                    {t(categoryInfo.title.toLowerCase().replace(' ', ''))}
                </h1>
                <Button variant="ghost" size="icon" className="opacity-0 cursor-default">
                    <ChevronLeft className="h-6 w-6" />
                </Button>
            </header>
            <ScrollArea className="flex-1">
                <div className="p-4 md:p-6 space-y-4">
                    {challenges.length > 0 ? (
                        challenges.map(challenge => (
                            <ChallengeCard key={challenge.id} challenge={challenge} />
                        ))
                    ) : (
                        <div className="text-center py-10 px-4 border-2 border-dashed rounded-lg">
                            <h3 className="text-lg font-semibold text-foreground">{t('noChallengesYet')}</h3>
                            <p className="text-sm text-muted-foreground mt-2">
                                {t('noChallengesYetDesc')}
                            </p>
                        </div>
                    )}
                </div>
            </ScrollArea>
        </div>
    );
}
