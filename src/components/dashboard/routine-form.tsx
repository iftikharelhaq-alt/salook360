
"use client";

import { useFormStatus } from 'react-dom';
import { createRoutine } from '@/lib/actions';
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Wand2 } from 'lucide-react';
import { useEffect, useRef, useActionState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Routine } from '@/lib/types';
import { RoutineCard } from './routines';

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
        if (onRoutineCreated) {
          onRoutineCreated(state.routine);
        }
    }
  }, [state, toast, onRoutineCreated]);

  return (
    <>
      <form action={formAction} ref={formRef} className='space-y-4'>
          <Textarea
            name="prompt"
            placeholder="Describe your goal and let our AI create a personalized routine for you."
            required
            rows={4}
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
