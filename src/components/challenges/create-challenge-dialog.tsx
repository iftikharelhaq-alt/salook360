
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


export function CreateChallengeDialog({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const [category, setCategory] = useState<ChallengeCategory | undefined>();
  const [description, setDescription] = useState('');
  const { toast } = useToast();

  const handleCreateChallenge = () => {
    if (!category || !description) {
      toast({
        variant: 'destructive',
        title: 'Missing Information',
        description: 'Please select a category and write a description for your challenge.',
      });
      return;
    }
    
    // In a real app, you would perform a server action here to create the challenge
    console.log({ category, description });
    
    toast({
      title: 'Challenge Created!',
      description: 'Your new challenge has been submitted for review.',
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
          <DialogTitle>Create a New Challenge</DialogTitle>
          <DialogDescription>
            Inspire the community by creating a new challenge. It will be reviewed before publishing.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-6 py-4">
          
          <div className='space-y-3'>
            <Label>Select a Category</Label>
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
                    <span className="text-sm font-medium">{cat.title}</span>
                  </Label>
                )
              })}
            </RadioGroup>
          </div>

          <div className="space-y-3">
            <Label htmlFor="description">
              Challenge Description
            </Label>
            <Textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="col-span-3"
              placeholder="e.g., Read one page of the Quran every day for a week."
              rows={4}
            />
          </div>

        </div>
        <DialogFooter>
          <Button onClick={handleCreateChallenge}>Submit Challenge</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
