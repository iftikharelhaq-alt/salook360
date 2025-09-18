
'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import type { BuddyRequest } from "@/lib/types";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Button } from "../ui/button";
import { Check, UserPlus, X } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useTranslation } from '@/hooks/use-translation';

export function BuddyRequests({ requests: initialRequests }: { requests: BuddyRequest[] }) {
    const { t } = useTranslation();
    const { toast } = useToast();
    const [requests, setRequests] = useState(initialRequests);

    const handleRequest = (requestId: string, accepted: boolean) => {
        const request = requests.find(r => r.id === requestId);
        if (!request) return;

        setRequests(prev => prev.filter(r => r.id !== requestId));
        
        toast({
            title: accepted ? t('my_buddies_request_accepted_title') : t('my_buddies_request_declined_title'),
            description: accepted ? t('my_buddies_request_accepted_desc').replace('{name}', request.from.name) : t('my_buddies_request_declined_desc').replace('{name}', request.from.name),
        });
    }

    if (requests.length === 0) {
        return (
            <div className="text-center py-10 px-4 border-2 border-dashed rounded-lg">
                <UserPlus className="mx-auto h-12 w-12 text-muted-foreground" />
                <h3 className="mt-4 text-lg font-semibold text-foreground">{t('buddy_requests_empty_title')}</h3>
                <p className="text-sm text-muted-foreground mt-2">
                    {t('buddy_requests_empty_description')}
                </p>
            </div>
        );
    }

    return (
        <Card className="shadow-lg border-primary/20">
            <CardHeader>
                <CardTitle className="font-headline text-xl">{t('buddy_requests_title')}</CardTitle>
                <CardDescription>{t('buddy_requests_description')}</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                    {requests.map(request => (
                        <div key={request.id} className="flex items-center justify-between p-3 bg-card rounded-lg shadow-sm">
                            <div className="flex items-center gap-3">
                                <Avatar className="h-12 w-12">
                                    <AvatarImage src={request.from.avatarUrl} alt={request.from.name} />
                                    <AvatarFallback>{request.from.name.charAt(0)}</AvatarFallback>
                                </Avatar>
                                <div>
                                    <p className="font-semibold">{request.from.name}</p>
                                    <p className="text-sm text-muted-foreground">{t('buddy_requests_wants_to_be_buddy')}</p>
                                </div>
                            </div>
                            <div className="flex gap-2">
                                <Button size="icon" className="bg-green-500 hover:bg-green-600 text-white rounded-full h-10 w-10 shadow-md hover:scale-110 transition-transform" onClick={() => handleRequest(request.id, true)}>
                                    <Check className="h-5 w-5" />
                                </Button>
                                <Button size="icon" variant="destructive" className="rounded-full h-10 w-10 shadow-md hover:scale-110 transition-transform" onClick={() => handleRequest(request.id, false)}>
                                    <X className="h-5 w-5" />
                                </Button>
                            </div>
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>
    )
}
