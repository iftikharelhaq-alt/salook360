
'use client';

import { mockTemplates, mockUsers } from '@/lib/mock-data';
import { notFound } from 'next/navigation';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '../ui/card';
import { BookCopy, CheckCircle2, Dumbbell, Hand, PlusCircle, Share2, User } from 'lucide-react';
import type { Pillar } from '@/lib/types';
import { Button } from '../ui/button';
import { useToast } from '@/hooks/use-toast';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { useTranslation } from '@/hooks/use-translation';
import { ScrollArea } from '../ui/scroll-area';

const pillarIcons: Record<Pillar, React.ElementType> = {
  Faith: Hand,
  Fitness: Dumbbell,
  Focus: BookCopy,
};

export function TemplateDetailView({ templateId }: { templateId: string }) {
  const { t } = useTranslation();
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
        title: t('routineAddedToastTitle'),
        description: t('routineAddedToastDesc', { title: template.title }),
    });
  }

  const handleShare = () => {
    // Here you would typically open a share dialog or create a post
    toast({
        title: t('sharedToCommunityToastTitle'),
        description: t('sharedToCommunityToastDesc', { title: template.title }),
    });
  }

  const stepsToShow = template.steps.slice(0, 2);
  const remainingSteps = template.steps.length - stepsToShow.length;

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
                  <p className="text-sm font-semibold text-foreground">{t('createdBy')}</p>
                  <p className="text-sm text-muted-foreground">{creator.name}</p>
                </div>
              </div>
            )}
        </CardHeader>
        <CardContent>
            <h3 className="mb-4 text-lg font-semibold text-foreground">{t('stepsInThisRoutine')}</h3>
            <ScrollArea className="h-72">
              <ul className="space-y-4 pr-6">
                  {template.steps.map(step => (
                      <li key={step.id} className="flex items-start gap-3 text-base text-muted-foreground">
                          <CheckCircle2 className="h-5 w-5 text-primary/50 mt-1 shrink-0" />
                          <span>{step.text}</span>
                      </li>
                  ))}
              </ul>
            </ScrollArea>
        </CardContent>
        <CardFooter className="flex items-center gap-2 p-4 border-t">
            <Button onClick={handleAddToRoutines} className="flex-1 bg-primary/90 hover:bg-primary text-primary-foreground">
                <PlusCircle className="mr-2 h-4 w-4" /> {t('addToMyRoutines')}
            </Button>
            <Button onClick={handleShare} variant="outline" size="icon">
                <Share2 className="h-4 w-4" />
            </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
