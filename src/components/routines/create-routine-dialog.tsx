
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
import { Wand2, Trash2, Bell } from 'lucide-react';
import { getRoutineStepsForGoal } from '@/lib/actions';
import { useToast } from '@/hooks/use-toast';
import type { Routine, Step, Pillar } from '@/lib/types';
import { ScrollArea } from '../ui/scroll-area';
import { RadioGroup, RadioGroupItem } from '../ui/radio-group';
import { BookCopy, Dumbbell, Hand } from 'lucide-react';
import { useTranslation } from '@/hooks/use-translation';
import { cn } from '@/lib/utils';
import { Switch } from '../ui/switch';

interface CreateRoutineDialogProps {
  children: React.ReactNode;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onRoutineSet: (routine: Routine) => void;
}

const pillarOptions: {value: Pillar, labelKey: string, icon: React.ElementType}[] = [
    { value: 'Faith', labelKey: 'faith', icon: Hand },
    { value: 'Fitness', labelKey: 'fitness', icon: Dumbbell },
    { value: 'Focus', labelKey: 'focus', icon: BookCopy },
];

const dayOptions = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

export function CreateRoutineDialog({ children, open, onOpenChange, onRoutineSet }: CreateRoutineDialogProps) {
  const { t } = useTranslation();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [pillar, setPillar] = useState<Pillar>('Focus');
  const [steps, setSteps] = useState<Partial<Step>[]>([]);
  const [selectedDays, setSelectedDays] = useState<string[]>([]);
  const [setReminder, setSetReminder] = useState(false);
  const [reminderTime, setReminderTime] = useState('09:00');
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();
  
  useEffect(() => {
    if (open) {
        setTitle('');
        setDescription('');
        setPillar('Focus');
        setSteps([]);
        setSelectedDays([]);
        setSetReminder(false);
        setReminderTime('09:00');
    }
  }, [open]);

  const handleGenerateSteps = () => {
    if (!title) {
      toast({ variant: 'destructive', description: t('enterTitleFirst') });
      return;
    }
    startTransition(async () => {
      const { steps: generated, error } = await getRoutineStepsForGoal({ title, description });
      if (error) {
        toast({ variant: 'destructive', title: t('error'), description: error });
      } else {
        setSteps(generated.map((text) => ({ text, completed: false })));
        toast({ title: t('stepsGenerated'), description: t('stepsGeneratedDesc') });
      }
    });
  };

  const handleDayToggle = (day: string) => {
    setSelectedDays(prev => 
      prev.includes(day) ? prev.filter(d => d !== day) : [...prev, day]
    );
  }

  const handleStepChange = (index: number, text: string) => {
    const newSteps = [...steps];
    newSteps[index].text = text;
    setSteps(newSteps);
  };
  
  const addStep = () => {
    setSteps([...steps, { text: '', completed: false }]);
  }

  const removeStep = (index: number) => {
    setSteps(steps.filter((_, i) => i !== index));
  }

  const handleSave = () => {
    if (!title || !description || !pillar) {
        toast({ variant: 'destructive', description: t('fillAllFields') });
        return;
    }
    const newRoutineId = `${title.replace(/\s+/g, '-')}-${Date.now()}-${Math.random()}`;
    const newRoutine: Routine = {
        id: newRoutineId,
        title: title,
        description: description,
        pillar: pillar,
        creatorId: 'u5', // Mock current user
        steps: steps.filter(m => m.text?.trim() !== '').map((s, i) => ({
            id: `${newRoutineId}-step-${i}`,
            text: s.text!,
            completed: false
        })),
        days: selectedDays,
        reminderTime: setReminder ? reminderTime : undefined,
    };
    onRoutineSet(newRoutine);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{t('createRoutineTitle')}</DialogTitle>
          <DialogDescription>
            {t('createRoutineDesc')}
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
            <div className="space-y-2">
                <Label htmlFor="routine-title">{t('title')}</Label>
                <Input
                    id="routine-title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder={t('titlePlaceholder')}
                />
            </div>
            <div className="space-y-2">
                <Label htmlFor="routine-description">{t('description')}</Label>
                <Textarea
                    id="routine-description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder={t('descriptionPlaceholder')}
                    rows={2}
                />
            </div>
             <div className='space-y-2'>
                <Label>{t('pillar')}</Label>
                <RadioGroup 
                    value={pillar} 
                    onValueChange={(value: Pillar) => setPillar(value)}
                    className="grid grid-cols-3 gap-2"
                >
                {pillarOptions.map(opt => {
                    const Icon = opt.icon;
                    return (
                    <Label 
                        key={opt.value}
                        htmlFor={opt.value} 
                        className="flex items-center justify-center gap-2 rounded-md border-2 border-muted bg-popover p-3 text-center hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
                    >
                        <RadioGroupItem value={opt.value} id={opt.value} className="sr-only" />
                        <Icon className="h-4 w-4" />
                        <span className="text-sm font-medium">{t(opt.labelKey)}</span>
                    </Label>
                    )
                })}
                </RadioGroup>
          </div>
           <div className='space-y-3'>
              <Label>Scheduling</Label>
              <div className='p-3 rounded-lg border space-y-4'>
                 <div>
                    <Label className="text-xs text-muted-foreground">Frequency</Label>
                    <div className="flex justify-between gap-1 mt-1">
                        {dayOptions.map((day, index) => (
                            <Button 
                                key={index} 
                                variant={selectedDays.includes(day) ? 'default' : 'outline'}
                                size="icon" 
                                className="h-8 w-8 rounded-full"
                                onClick={() => handleDayToggle(day)}
                            >
                                {day}
                            </Button>
                        ))}
                    </div>
                </div>
                 <div>
                    <Label className="text-xs text-muted-foreground">Notifications</Label>
                     <div className="flex items-center justify-between rounded-lg border p-3 mt-1">
                        <div className="flex items-center gap-3">
                            <Bell className="h-5 w-5 text-primary" />
                            <Label htmlFor="reminder-switch" className="text-base">Set Reminder</Label>
                        </div>
                        <Switch id="reminder-switch" checked={setReminder} onCheckedChange={setSetReminder} />
                    </div>
                     {setReminder && (
                         <Input 
                            type="time" 
                            value={reminderTime} 
                            onChange={(e) => setReminderTime(e.target.value)} 
                            className="mt-2"
                        />
                    )}
                 </div>
              </div>
          </div>
          <div className='space-y-2'>
            <div className='flex justify-between items-center'>
                 <Label>{t('steps')}</Label>
                 <Button variant="outline" size="sm" onClick={handleGenerateSteps} disabled={isPending}>
                    {isPending ? t('generating') : t('generateWithAI')} <Wand2 className="ml-2 h-4 w-4" />
                 </Button>
            </div>
            <ScrollArea className='h-32 w-full rounded-md border p-2'>
                <div className='space-y-2'>
                {steps.map((step, index) => (
                    <div key={index} className='flex items-center gap-2'>
                         <Input 
                            value={step.text}
                            onChange={(e) => handleStepChange(index, e.target.value)}
                            placeholder={`${t('step')} ${index + 1}`}
                         />
                         <Button variant="ghost" size="icon" onClick={() => removeStep(index)}>
                             <Trash2 className='h-4 w-4 text-destructive' />
                         </Button>
                    </div>
                ))}
                </div>
            </ScrollArea>
             <Button variant="secondary" onClick={addStep} className='w-full'>
                {t('addStep')}
            </Button>
          </div>
        </div>
        <DialogFooter>
          <Button onClick={handleSave}>{t('saveRoutine')}</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
