
'use client';

import { Button } from '@/components/ui/button';
import Logo from '@/components/logo';
import Link from 'next/link';
import { useTranslation } from '@/hooks/use-translation';

export default function WelcomePage() {
    const { t } = useTranslation();
    return (
        <div className="bg-background flex flex-col h-full justify-center items-center p-8 text-center">
            <div className="mb-8">
                <Logo />
            </div>
            <h1 className="text-4xl font-headline font-bold text-primary mb-2">
                SALOOK360
            </h1>
            <p className="text-lg text-muted-foreground mb-12 max-w-sm">
                Your companion for mindful growth in Faith, Fitness & Focus.
            </p>

            <div className="w-full max-w-xs space-y-4">
                <Button asChild size="lg" className="w-full text-lg">
                    <Link href="/signup">Sign Up</Link>
                </Button>
                <Button asChild size="lg" variant="secondary" className="w-full text-lg">
                     <Link href="/signin">Sign In</Link>
                </Button>
                <div className="relative flex py-4 items-center">
                    <div className="flex-grow border-t border-border"></div>
                    <span className="flex-shrink mx-4 text-muted-foreground">Or</span>
                    <div className="flex-grow border-t border-border"></div>
                </div>
                 <Button asChild size="lg" variant="ghost" className="w-full text-lg text-muted-foreground">
                    <Link href="/">Continue as Guest</Link>
                </Button>
            </div>
        </div>
    );
}

    