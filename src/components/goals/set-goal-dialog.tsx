
'use client';

import { useState, useTransition, useEffect } from 'react';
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
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '../ui/textarea';
import { Wand2, Trash2 } from 'lucide-react';
import { getMilestonesForGoal } from '@/lib/actions';
import { useToast } from '@/hooks/use-toast';
import type { Goal, Milestone } from '@/lib/types';
import { ScrollArea } from '../ui/scroll-area';
import { useTranslation } from '@/hooks/use-translation';

interface SetGoalDialogProps {
  children: React.ReactNode;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onGoalSet: (goal: Goal) => void;
  currentGoal: Goal;
}

export function SetGoalDialog({ children, open, onOpenChange, onGoalSet, currentGoal }: SetGoalDialogProps) {
  const { t } = useTranslation();
  const [goalTitle, setGoalTitle] = useState(currentGoal.title);
  const [milestones, setMilestones] = useState<Milestone[]>(currentGoal.milestones);
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();
  
  useEffect(() => {
    if (open) {
        setGoalTitle(currentGoal.title);
        setMilestones(currentGoal.milestones);
    }
  }, [open, currentGoal]);

  const handleGenerateMilestones = () => {
    if (!goalTitle) {
      toast({ variant: 'destructive', description: t('enterGoalTitleFirst') });
      return;
    }
    startTransition(async () => {
      const { milestones: generated, error } = await getMilestonesForGoal({ goal: goalTitle });
      if (error) {
        toast({ variant: 'destructive', title: t('error'), description: error });
      } else {
        setMilestones(generated.map((text, i) => ({ id: `${Date.now()}-${i}`, text, completed: false })));
        toast({ title: t('milestonesGenerated'), description: t('milestonesGeneratedDesc') });
      }
    });
  };

  const handleMilestoneChange = (index: number, text: string) => {
    const newMilestones = [...milestones];
    newMilestones[index].text = text;
    setMilestones(newMilestones);
  };
  
  const addMilestone = () => {
    setMilestones([...milestones, { id: `${Date.now()}`, text: '', completed: false }]);
  }

  const removeMilestone = (index: number) => {
    setMilestones(milestones.filter((_, i) => i !== index));
  }

  const handleSave = () => {
    if (!goalTitle) {
        toast({ variant: 'destructive', description: t('goalTitleCannotBeEmpty') });
        return;
    }
    const newGoal: Goal = {
        title: goalTitle,
        milestones: milestones.filter(m => m.text.trim() !== ''),
        progress: 0, // Reset progress for a new/edited goal
    };
    onGoalSet(newGoal);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>{t('setYourMonthlyGoal')}</DialogTitle>
          <DialogDescription>
            {t('setYourMonthlyGoalDesc')}
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="goal-title" className="text-right">
              {t('goal')}
            </Label>
            <Input
              id="goal-title"
              value={goalTitle}
              onChange={(e) => setGoalTitle(e.target.value)}
              className="col-span-3"
              placeholder={t('goalPlaceholder')}
            />
          </div>
          <div className='space-y-2'>
            <div className='flex justify-between items-center'>
                 <Label>{t('milestones')}</Label>
                 <Button variant="outline" size="sm" onClick={handleGenerateMilestones} disabled={isPending}>
                    {isPending ? t('generating') : t('generateWithAI')} <Wand2 className="ml-2 h-4 w-4" />
                 </Button>
            </div>
            <ScrollArea className='h-48 w-full rounded-md border p-2'>
                <div className='space-y-2'>
                {milestones.map((milestone, index) => (
                    <div key={milestone.id} className='flex items-center gap-2'>
                         <Input 
                            value={milestone.text}
                            onChange={(e) => handleMilestoneChange(index, e.target.value)}
                            placeholder={`${t('milestone')} ${index + 1}`}
                         />
                         <Button variant="ghost" size="icon" onClick={() => removeMilestone(index)}>
                             <Trash2 className='h-4 w-4 text-destructive' />
                         </Button>
                    </div>
                ))}
                </div>
            </ScrollArea>
             <Button variant="secondary" onClick={addMilestone} className='w-full'>
                {t('addMilestone')}
            </Button>
          </div>
        </div>
        <DialogFooter>
          <Button onClick={handleSave}>{t('saveGoal')}</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
