
"use client";

import { useFormStatus } from 'react-dom';
import { createRoutine } from '@/lib/actions';
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { BookCopy, Dumbbell, Hand, Wand2 } from 'lucide-react';
import { useEffect, useRef, useActionState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Routine } from '@/lib/types';
import { RoutineCard } from './routines';
import { RadioGroup, RadioGroupItem } from '../ui/radio-group';
import { Label } from '../ui/label';

const initialState = {
  error: null,
  routine: null,
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">
      {pending ? "Generating..." : "Generate Routine"}
      <Wand2 className="ml-2 h-4 w-4" />
    </Button>
  );
}

export function RoutineForm({ onRoutineCreated }: { onRoutineCreated?: (routine: Routine) => void }) {
  const [state, formAction] = useActionState(createRoutine, initialState as { error: string | null; routine: Routine | null });
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: state.error,
      });
    }
    if (state.routine) {
        toast({
            title: "Routine Generated!",
            description: "Your new routine has been created.",
        });
        formRef.current?.reset();
        onRoutineCreated?.(state.routine);
    }
  }, [state, toast, onRoutineCreated]);

  return (
    <>
      <form action={formAction} ref={formRef} className='space-y-4'>
            <RadioGroup name="pillar" defaultValue="Faith" className="grid grid-cols-3 gap-4">
              <Label htmlFor="faith-radio" className="flex flex-col items-center justify-center rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary">
                <RadioGroupItem value="Faith" id="faith-radio" className="sr-only" />
                <Hand className="mb-3 h-6 w-6" />
                Faith
              </Label>
              <Label htmlFor="fitness-radio" className="flex flex-col items-center justify-center rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary">
                 <RadioGroupItem value="Fitness" id="fitness-radio" className="sr-only" />
                <Dumbbell className="mb-3 h-6 w-6" />
                Fitness
              </Label>
              <Label htmlFor="focus-radio" className="flex flex-col items-center justify-center rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary">
                 <RadioGroupItem value="Focus" id="focus-radio" className="sr-only" />
                <BookCopy className="mb-3 h-6 w-6" />
                Focus
              </Label>
            </RadioGroup>
          <Textarea
            name="prompt"
            placeholder="Help me build a routine to..."
            required
            rows={3}
            className="bg-input"
          />
          <SubmitButton />
      </form>
      {state.routine && !onRoutineCreated && ( // Only show preview if not handled by parent
        <div className="mt-6">
            <h3 className="mb-2 font-semibold text-center text-muted-foreground">Here is your new routine:</h3>
            <RoutineCard routine={state.routine} isNew />
        </div>
      )}
    </>
  );
}
