
'use client';

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "../ui/card";
import type { User } from "@/lib/types";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Button } from "../ui/button";
import Link from 'next/link';
import { Badge } from "../ui/badge";
import { ArrowRight, Bell, CheckCircle, Flame, Send } from "lucide-react";
import { Progress } from "../ui/progress";

export function MyBuddy({ buddy }: { buddy?: User }) {
    if (!buddy) {
         return (
            <Card className="text-center shadow-lg border-accent/20">
                <CardHeader>
                    <CardTitle className="font-headline text-xl">My Buddy</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground">You don't have a buddy yet.</p>
                    <p className="text-sm text-muted-foreground">Accept a request or find a buddy in the feed!</p>
                </CardContent>
            </Card>
        );
    }
    
    // Mock data for demonstration
    const sharedProgress = 75;
    const streak = 5;

    return (
        <Card className="overflow-hidden shadow-lg border-accent/20 transform hover:shadow-xl transition-shadow duration-300">
            <CardHeader className="bg-gradient-to-br from-card to-accent/5 p-6">
                <div className="flex items-center justify-between">
                    <CardTitle className="font-headline text-2xl text-primary">My Buddy</CardTitle>
                    <Badge variant="secondary" className="flex items-center gap-1.5">
                        <Flame className="h-4 w-4 text-orange-500"/> {streak} Day Streak
                    </Badge>
                </div>
                <CardDescription>Your partner in accountability and growth.</CardDescription>
            </CardHeader>
            <CardContent className="p-6 space-y-6">
                <div className="flex items-center gap-4">
                    <Avatar className="h-20 w-20 border-4 border-accent">
                        <AvatarImage src={buddy.avatarUrl} alt={buddy.name} />
                        <AvatarFallback>{buddy.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                        <h3 className="text-xl font-bold">{buddy.name}</h3>
                        <p className="text-sm text-muted-foreground">@{buddy.name.toLowerCase().replace(/\s/g, '')}</p>
                         <Button asChild variant="link" className="p-0 h-auto text-primary">
                            <Link href={`/profile/${buddy.id}`}>View Profile <ArrowRight className="ml-1" /></Link>
                        </Button>
                    </div>
                </div>

                <div>
                    <h4 className="font-semibold mb-2">Shared Routine Progress</h4>
                    <div className="space-y-2">
                        <Progress value={sharedProgress} className="h-3" />
                        <p className="text-sm text-muted-foreground text-right">{sharedProgress}% Complete</p>
                    </div>
                </div>

            </CardContent>
            <CardFooter className="bg-card grid grid-cols-2 gap-2 p-2 border-t">
                <Button variant="outline" className="h-12 border-dashed shadow-sm hover:bg-accent/10 hover:border-accent">
                    <CheckCircle className="mr-2 text-primary" />
                    Start Routine
                </Button>
                <Button variant="outline" className="h-12 border-dashed shadow-sm hover:bg-accent/10 hover:border-accent">
                     <Send className="mr-2 text-primary"/>
                    Nudge Buddy
                </Button>
            </CardFooter>
        </Card>
    );
}
