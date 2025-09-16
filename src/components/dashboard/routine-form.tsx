
"use client";

import { useFormStatus } from 'react-dom';
import { createRoutine } from '@/lib/actions';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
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

export function RoutineForm() {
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
            description: "Your new routine has been created with AI.",
        });
        formRef.current?.reset();
    }
  }, [state, toast]);

  return (
    <Card>
      <form action={formAction} ref={formRef}>
        <CardHeader>
          <CardTitle>Describe your goal</CardTitle>
          <CardDescription>e.g., "A productive morning routine" or "An evening routine to relax and learn."</CardDescription>
        </CardHeader>
        <CardContent>
          <Textarea
            name="prompt"
            placeholder="Help me build a routine to..."
            required
            rows={4}
          />
        </CardContent>
        <CardFooter>
          <SubmitButton />
        </CardFooter>
      </form>
      {state.routine && (
        <div className="p-4 pt-0">
            <h3 className="mb-2 font-semibold">Newly Generated Routine:</h3>
            <RoutineCard routine={state.routine} isNew />
        </div>
      )}
    </Card>
  );
}
