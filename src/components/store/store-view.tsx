
'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { useTranslation } from "@/hooks/use-translation";
import { Gift } from "lucide-react";

export function StoreView({ header }: { header: React.ReactNode }) {
    const { t } = useTranslation();
    const { toast } = useToast();

    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        // In a real app, you'd handle form submission to a backend here.
        toast({
            title: t('thankYou'),
            description: t('suggestionSubmitted'),
        });
        (event.target as HTMLFormElement).reset();
    };

    return (
        <div className="bg-background flex-1 flex flex-col">
            {header}
            <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6 flex flex-col items-center justify-center text-center">

                <div className="p-4 bg-accent/10 rounded-full">
                    <Gift className="h-16 w-16 text-accent" />
                </div>
                
                <h2 className="text-3xl font-headline text-foreground">{t('comingSoon')}</h2>
                <p className="max-w-md text-muted-foreground">
                    {t('storeComingSoonDesc')}
                </p>

                <Card className="w-full max-w-md mt-4">
                    <CardHeader>
                        <CardTitle>{t('requestEarlyAccess')}</CardTitle>
                        <CardDescription>
                            {t('requestEarlyAccessDesc')}
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleSubmit} className="space-y-4">
                             <Textarea
                                name="suggestion"
                                placeholder={t('suggestionPlaceholder')}
                                required
                                rows={3}
                                className="bg-input"
                            />
                            <Input 
                                type="email"
                                name="email"
                                placeholder={t('yourEmail')}
                                required
                                className="bg-input"
                            />
                            <Button type="submit" className="w-full">
                                {t('submitRequest')}
                            </Button>
                        </form>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
