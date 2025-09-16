
'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Gift } from "lucide-react";

export function StoreView() {
    const { toast } = useToast();

    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        // In a real app, you'd handle form submission to a backend here.
        toast({
            title: "Thank You!",
            description: "Your suggestion has been submitted. We'll keep you updated!",
        });
        (event.target as HTMLFormElement).reset();
    };

    return (
        <div className="bg-background flex-1 flex flex-col">
            <header className="sticky top-0 bg-background/80 backdrop-blur-sm z-10 p-4 border-b">
                <h1 className="text-2xl font-headline font-bold text-primary text-center">
                    Store
                </h1>
            </header>
            <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6 flex flex-col items-center justify-center text-center">

                <div className="p-4 bg-accent/10 rounded-full">
                    <Gift className="h-16 w-16 text-accent" />
                </div>
                
                <h2 className="text-3xl font-headline text-foreground">Coming Soon!</h2>
                <p className="max-w-md text-muted-foreground">
                    We're working on a curated store with products to complement your journey. What would you like to see?
                </p>

                <Card className="w-full max-w-md mt-4">
                    <CardHeader>
                        <CardTitle>Request Early Access</CardTitle>
                        <CardDescription>
                            Share your ideas and be the first to know when we launch.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleSubmit} className="space-y-4">
                             <Textarea
                                name="suggestion"
                                placeholder="e.g., Prayer mats, wellness journals, halal supplements..."
                                required
                                rows={3}
                                className="bg-input"
                            />
                            <Input 
                                type="email"
                                name="email"
                                placeholder="Your email address"
                                required
                                className="bg-input"
                            />
                            <Button type="submit" className="w-full">
                                Submit Request
                            </Button>
                        </form>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
