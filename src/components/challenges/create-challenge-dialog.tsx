
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Textarea } from '../ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { RadioGroup, RadioGroupItem } from '../ui/radio-group';
import { challengeCategories } from '@/lib/mock-data';
import type { ChallengeCategory } from '@/lib/types';
import { useTranslation } from '@/hooks/use-translation';


export function CreateChallengeDialog({ children }: { children: React.ReactNode }) {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const [category, setCategory] = useState<ChallengeCategory | undefined>();
  const [description, setDescription] = useState('');
  const { toast } = useToast();

  const handleCreateChallenge = () => {
    if (!category || !description) {
      toast({
        variant: 'destructive',
        title: t('missingInfo'),
        description: t('missingInfoDesc'),
      });
      return;
    }
    
    // In a real app, you would perform a server action here to create the challenge
    console.log({ category, description });
    
    toast({
      title: t('challengeCreated'),
      description: t('challengeCreatedDesc'),
    });
    setOpen(false);
    setCategory(undefined);
    setDescription('');
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>{t('createChallengeTitle')}</DialogTitle>
          <DialogDescription>
            {t('createChallengeDesc')}
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-6 py-4">
          
          <div className='space-y-3'>
            <Label>{t('selectCategory')}</Label>
            <RadioGroup 
              value={category} 
              onValueChange={(value: ChallengeCategory) => setCategory(value)}
              className="grid grid-cols-1 sm:grid-cols-3 gap-2"
            >
              {challengeCategories.map(cat => {
                const Icon = cat.icon;
                return (
                  <Label 
                    key={cat.title}
                    htmlFor={cat.title} 
                    className="flex flex-col items-center justify-center rounded-md border-2 border-muted bg-popover p-3 text-center hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
                  >
                    <RadioGroupItem value={cat.title} id={cat.title} className="sr-only" />
                    <Icon className="mb-2 h-6 w-6" />
                    <span className="text-sm font-medium">{t(cat.title.toLowerCase().replace(' ', ''))}</span>
                  </Label>
                )
              })}
            </RadioGroup>
          </div>

          <div className="space-y-3">
            <Label htmlFor="description">
              {t('challengeDescription')}
            </Label>
            <Textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="col-span-3"
              placeholder={t('challengePlaceholder')}
              rows={4}
            />
          </div>

        </div>
        <DialogFooter>
          <Button onClick={handleCreateChallenge}>{t('submitChallenge')}</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
