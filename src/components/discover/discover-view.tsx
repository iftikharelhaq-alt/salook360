
'use client';

import Link from "next/link";
import { mockTemplates, mockUsers } from "@/lib/mock-data";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { BookCopy, CheckCircle2, Dumbbell, Hand } from "lucide-react";
import type { Pillar, Routine } from "@/lib/types";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { useTranslation } from "@/hooks/use-translation";

export function DiscoverView({ newTemplates = [] }: { newTemplates?: Routine[] }) {
    const { t } = useTranslation();
    const pillarIcons: Record<Pillar, React.ElementType> = {
        Faith: Hand,
        Fitness: Dumbbell,
        Focus: BookCopy,
    };

    const allTemplates = [...mockTemplates, ...newTemplates];

    return (
        <div className="p-4 md:p-6 space-y-6">
            <div className="relative">
                <h2 className="text-2xl font-headline text-primary mb-4">SALOOK360 Templates</h2>
                <div className="space-y-4">
                {allTemplates.map((template) => {
                    const Icon = pillarIcons[template.pillar];
                    const creator = template.creatorId ? mockUsers.find(u => u.id === template.creatorId) : null;
                    return (
                        <Link href={`/templates/${template.id}`} key={template.id} className="block">
                            <Card className="flex flex-col justify-between bg-card border shadow-sm h-full rounded-xl hover:border-primary transition-colors">
                                <CardHeader>
                                    <div className="flex justify-between items-start gap-4">
                                        <div>
                                            <CardTitle className="font-headline text-lg mb-1">{template.title}</CardTitle>
                                            <CardDescription>{template.description}</CardDescription>
                                             {creator && (
                                                <div className="flex items-center gap-2 pt-3">
                                                    <Avatar className="h-6 w-6">
                                                        <AvatarImage src={creator.avatarUrl} alt={creator.name} />
                                                        <AvatarFallback>{creator.name.charAt(0)}</AvatarFallback>
                                                    </Avatar>
                                                    <span className="text-xs text-muted-foreground">{t('createdBy')} {creator.name}</span>
                                                </div>
                                            )}
                                        </div>
                                        <div className="p-3 bg-primary/10 rounded-lg shrink-0">
                                            <Icon className="text-primary h-6 w-6" />
                                        </div>
                                    </div>
                                </CardHeader>
                                <CardContent>
                                    <ul className="space-y-3">
                                        {template.steps.slice(0, 2).map(step => (
                                            <li key={step.id} className="flex items-center gap-3 text-sm text-muted-foreground">
                                                <CheckCircle2 className="h-4 w-4 text-primary/50" />
                                                <span>{step.text}</span>
                                            </li>
                                        ))}
                                        {template.steps.length > 2 && (
                                        <li className="flex items-center gap-3 text-sm text-muted-foreground font-medium">
                                            <CheckCircle2 className="h-4 w-4 text-primary/50" />
                                            <span>...and {template.steps.length - 2} more steps.</span>
                                        </li>
                                        )}
                                    </ul>
                                </CardContent>
                            </Card>
                        </Link>
                    )
                })}
                </div>
            </div>
        </div>
    );
}

    