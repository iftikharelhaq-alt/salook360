
import Link from "next/link";
import { mockTemplates } from "@/lib/mock-data";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { BookCopy, CheckCircle2, Dumbbell, Hand } from "lucide-react";
import { Pillar } from "@/lib/types";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "../ui/carousel";


export function DiscoverView() {
    const pillarIcons: Record<Pillar, React.ElementType> = {
        Faith: Hand,
        Fitness: Dumbbell,
        Focus: BookCopy,
    };

    return (
        <div className="p-4 md:p-6 space-y-6">
            <div className="relative">
                <h2 className="text-2xl font-headline text-primary mb-4">All Templates</h2>
                <div className="space-y-4">
                {mockTemplates.map((template) => {
                    const Icon = pillarIcons[template.pillar];
                    return (
                        <Link href={`/templates/${template.id}`} key={template.id} className="block">
                            <Card className="flex flex-col justify-between bg-card border shadow-sm h-full rounded-xl hover:border-primary transition-colors">
                                <CardHeader>
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <CardTitle className="font-headline text-lg mb-1">{template.title}</CardTitle>
                                            <CardDescription>{template.description}</CardDescription>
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

