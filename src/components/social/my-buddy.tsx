
'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import type { User } from "@/lib/types";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Button } from "../ui/button";
import Link from 'next/link';

export function MyBuddy({ buddy }: { buddy?: User }) {
    return (
        <Card>
            <CardHeader>
                <CardTitle className="font-headline text-xl">My Buddy</CardTitle>
                <CardDescription>Your partner in accountability and growth.</CardDescription>
            </CardHeader>
            <CardContent>
                {buddy ? (
                     <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <Avatar className="h-14 w-14">
                                <AvatarImage src={buddy.avatarUrl} alt={buddy.name} />
                                <AvatarFallback>{buddy.name.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <div>
                                <p className="font-semibold text-lg">{buddy.name}</p>
                                <p className="text-sm text-muted-foreground">@{buddy.name.toLowerCase()}</p>
                            </div>
                        </div>
                         <Button asChild variant="outline">
                            <Link href={`/profile/${buddy.id}`}>View Profile</Link>
                        </Button>
                    </div>
                ) : (
                    <div className="text-center text-muted-foreground py-4">
                        <p>You don't have a buddy yet.</p>
                        <p className="text-sm">Accept a request or ask someone to be your buddy!</p>
                    </div>
                )}
            </CardContent>
        </Card>
    );
}
