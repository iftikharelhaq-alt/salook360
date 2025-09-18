
'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ChevronLeft, BrainCircuit, Sparkles, Target, HandHeart } from 'lucide-react';
import Link from 'next/link';
import Logo from '@/components/logo';

const features = [
    {
        icon: BrainCircuit,
        title: "Personalized Coaching",
        description: "Get guidance on Faith, Fitness, and Focus tailored just for you."
    },
    {
        icon: Sparkles,
        title: "AI-Powered Routines",
        description: "Instantly generate effective routines based on your personal goals."
    },
    {
        icon: Target,
        title: "Intelligent Goal Setting",
        description: "Let our AI help you define clear, achievable monthly goals."
    },
    {
        icon: HandHeart,
        title: "Faith-Based Guidance",
        description: "Receive insights and tips that are aligned with your spiritual values."
    }
]

export default function AIChatComingSoonPage() {
  return (
    <div className="bg-background flex flex-col h-full">
      <header className="sticky top-0 bg-background/80 backdrop-blur-sm z-10 p-4 border-b flex items-center gap-4">
        <Button asChild variant="ghost" size="icon">
          <Link href="/">
            <ChevronLeft className="h-6 w-6" />
          </Link>
        </Button>
        <h1 className="text-xl font-headline font-bold text-primary text-center">
          SALOOK360 AI
        </h1>
      </header>
      <div className="flex-1 overflow-y-auto p-4 md:p-6 flex flex-col items-center justify-center text-center">
        <div className="p-4 bg-primary/10 rounded-full mb-4">
            <Logo />
        </div>
        <h2 className="text-3xl font-headline font-bold text-primary mb-2">The Future of Growth is Coming Soon</h2>
        <p className="max-w-md text-muted-foreground mb-8">
            Our revolutionary AI life coach is being fine-tuned to provide you with unparalleled guidance on your journey. Get ready for a smarter way to build habits.
        </p>

        <Card className="w-full max-w-md text-left">
            <CardHeader>
                <CardTitle className="font-headline text-2xl">What to Expect</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                {features.map((feature) => {
                    const Icon = feature.icon;
                    return (
                        <div key={feature.title} className="flex items-start gap-4">
                            <div className="p-2 bg-accent/10 rounded-lg">
                                <Icon className="h-6 w-6 text-accent" />
                            </div>
                            <div>
                                <h3 className="font-semibold">{feature.title}</h3>
                                <p className="text-sm text-muted-foreground">{feature.description}</p>
                            </div>
                        </div>
                    )
                })}
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
