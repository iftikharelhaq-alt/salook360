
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

const durationOptions = [
    { value: '7', label: '7 Days' },
    { value: '21', label: '21 Days' },
    { value: '40', label: '40 Days' },
    { value: 'custom', label: 'Custom' }
];

export function CreateRoutineDialog({ children, open, onOpenChange, onRoutineSet }: CreateRoutineDialogProps) {
  const { t } = useTranslation();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [pillar, setPillar] = useState<Pillar>('Focus');
  const [steps, setSteps] = useState<Partial<Step>[]>([]);
  const [duration, setDuration] = useState('7');
  const [customDuration, setCustomDuration] = useState(10);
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
        setDuration('7');
        setCustomDuration(10);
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
    const routineDuration = duration === 'custom' ? customDuration : parseInt(duration);
    if (isNaN(routineDuration) || routineDuration <= 0) {
        toast({ variant: 'destructive', description: "Please enter a valid custom duration." });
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
        duration: routineDuration,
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
        <ScrollArea className="max-h-[70vh] pr-6">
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
                    <Label className="text-xs text-muted-foreground">Duration</Label>
                     <RadioGroup 
                        value={duration} 
                        onValueChange={setDuration}
                        className="grid grid-cols-4 gap-2 mt-1"
                    >
                        {durationOptions.map(opt => (
                            <Label 
                                key={opt.value}
                                htmlFor={`duration-${opt.value}`} 
                                className="flex items-center justify-center text-sm rounded-md border-2 border-muted bg-popover p-2 text-center hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
                            >
                                <RadioGroupItem value={opt.value} id={`duration-${opt.value}`} className="sr-only" />
                                {opt.label}
                            </Label>
                        ))}
                    </RadioGroup>
                    {duration === 'custom' && (
                        <div className='relative mt-2'>
                            <Input
                                type="number"
                                value={customDuration}
                                onChange={(e) => setCustomDuration(parseInt(e.target.value))}
                                className="pr-12"
                            />
                            <span className="absolute inset-y-0 right-3 flex items-center text-muted-foreground text-sm">days</span>
                        </div>
                    )}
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
        </ScrollArea>
        <DialogFooter>
          <Button onClick={handleSave}>{t('saveRoutine')}</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

    

    