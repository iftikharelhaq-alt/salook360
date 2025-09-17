
'use client';

import { mockTemplates, mockUsers } from '@/lib/mock-data';
import { notFound } from 'next/navigation';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '../ui/card';
import { BookCopy, CheckCircle2, Dumbbell, Hand, PlusCircle, Share2, User } from 'lucide-react';
import type { Pillar } from '@/lib/types';
import { Button } from '../ui/button';
import { useToast } from '@/hooks/use-toast';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';

const pillarIcons: Record<Pillar, React.ElementType> = {
  Faith: Hand,
  Fitness: Dumbbell,
  Focus: BookCopy,
};

export function TemplateDetailView({ templateId }: { templateId: string }) {
  const { toast } = useToast();
  const template = mockTemplates.find((t) => t.id === templateId);

  if (!template) {
    notFound();
  }
  
  const Icon = pillarIcons[template.pillar];
  const creator = template.creatorId ? mockUsers.find(u => u.id === template.creatorId) : null;

  const handleAddToRoutines = () => {
    // Here you would typically perform a server action to add the routine
    // For now, we'll just show a toast notification
    toast({
        title: "Routine Added!",
        description: `"${template.title}" has been added to your routines.`,
    });
  }

  const handleShare = () => {
    // Here you would typically open a share dialog or create a post
    toast({
        title: "Shared to Community!",
        description: `You've shared "${template.title}" with the community.`,
    });
  }

  return (
    <div className="p-4 md:p-6">
      <Card className="overflow-hidden">
        <CardHeader>
            <div className="flex justify-between items-start">
                <div>
                    <CardTitle className="font-headline text-2xl mb-2">{template.title}</CardTitle>
                    <CardDescription>{template.description}</CardDescription>
                </div>
                <div className="p-3 bg-primary/10 rounded-lg shrink-0">
                    <Icon className="text-primary h-8 w-8" />
                </div>
            </div>
            {creator && (
              <div className="flex items-center gap-3 pt-4">
                <Avatar>
                  <AvatarImage src={creator.avatarUrl} alt={creator.name} />
                  <AvatarFallback>{creator.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div>
                  <p className="text-sm font-semibold text-foreground">Created by</p>
                  <p className="text-sm text-muted-foreground">{creator.name}</p>
                </div>
              </div>
            )}
        </CardHeader>
        <CardContent>
            <h3 className="mb-4 text-lg font-semibold text-foreground">Steps in this routine:</h3>
            <ul className="space-y-4">
                {template.steps.map(step => (
                    <li key={step.id} className="flex items-start gap-3 text-base text-muted-foreground">
                        <CheckCircle2 className="h-5 w-5 text-primary/50 mt-1 shrink-0" />
                        <span>{step.text}</span>
                    </li>
                ))}
            </ul>
        </CardContent>
        <CardFooter className="flex-col sm:flex-row gap-2 p-4 border-t">
            <Button onClick={handleAddToRoutines} className="w-full bg-primary/90 hover:bg-primary text-primary-foreground">
                <PlusCircle className="mr-2 h-4 w-4" /> Add to My Routines
            </Button>
            <Button onClick={handleShare} variant="outline" className="w-full">
                <Share2 className="mr-2 h-4 w-4" /> Share with Community
            </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
