
"use server";

import { generateSunnahTip } from "@/ai/flows/generate-sunnah-tip";
import { generateGoalTip } from "@/ai/flows/generate-goal-tip";
import { generateRoutineFromPrompt, type GenerateRoutineFromPromptInput } from "@/ai/flows/generate-routine-from-prompt";
import { generateMilestones } from "@/ai/flows/generate-milestones";
import { generateDiaryTip } from "@/ai/flows/generate-diary-tip";
import { generateRoutineSteps } from "@/ai/flows/generate-routine-steps";
import { generateDashboardTip } from "@/ai/flows/generate-dashboard-tip";
import { generateRetentionTip } from "@/ai/flows/generate-retention-tip";
import { chat as chatFlow } from "@/ai/flows/chat";
import { z } from "zod";
import { revalidatePath } from "next/cache";
import type { Routine, Message, SharedRoutine, Step } from '@/lib/types';
import { mockRoutines, mockSharedRoutines, mockTemplates } from "./mock-data";

const routineSchema = z.object({
  prompt: z.string().min(10, "Please provide a more detailed prompt."),
});

export async function getSunnahTip(input: any) {
  try {
    const { tip } = await generateSunnahTip(input);
    return { tip };
  } catch (error) {
    console.error(error);
    return { tip: "Could not fetch a tip at this time. Please try again later." };
  }
}

export async function getGoalTip(input: any) {
  try {
    const { tip } = await generateGoalTip(input);
    return { tip };
  } catch (error) {
    console.error(error);
    return { tip: "Could not fetch a tip for your goal. Please try again later." };
  }
}

export async function getDiaryTip(input: any) {
  try {
    const { tip } = await generateDiaryTip(input);
    return { tip };
  } catch (error) {
    console.error(error);
    return { tip: "Could not fetch a diary tip at this time. Please try again." };
  }
}

export async function getDashboardTip(input: any) {
    try {
        const { tip } = await generateDashboardTip(input);
        return { tip, error: null };
    } catch (error) {
        console.error(error);
        return { tip: "Could not fetch a performance tip. Please try again later.", error: "AI Error" };
    }
}

export async function getRetentionTip(input: any) {
    try {
        const { tip } = await generateRetentionTip(input);
        return { tip, error: null };
    } catch (error) {
        console.error(error);
        return { tip: "We're sorry to see you go. We appreciate your feedback.", error: "AI Error" };
    }
}


export async function createRoutine(language: string, prevState: any, formData: FormData) {
  const validatedFields = routineSchema.safeParse({
    prompt: formData.get('prompt'),
  });

  if (!validatedFields.success) {
    const formErrors = validatedFields.error.flatten().fieldErrors;
    return {
      error: formErrors.prompt?.[0] || "Invalid input.",
      routine: null,
    };
  }

  try {
    const { title, steps, pillar } = await generateRoutineFromPrompt({ 
      prompt: validatedFields.data.prompt,
      language: language
    });
    
    const newRoutineId = `${title.replace(/\s+/g, '-')}-${Date.now()}-${Math.random()}`;

    const newRoutine: Routine = {
      id: newRoutineId,
      title: title,
      pillar: pillar,
      description: validatedFields.data.prompt,
      creatorId: 'u5', // Mock current user
      steps: steps.map((step, index) => ({ id: `${newRoutineId}-step-${index}`, text: step, completed: false })),
    };
    
    // Add to mock data to simulate persistence
    if (!mockTemplates.find(t => t.id === newRoutine.id)) {
        mockTemplates.push({ ...newRoutine, isTemplate: true });
    }
    revalidatePath('/discover');
    revalidatePath('/routines');


    return {
      error: null,
      routine: newRoutine,
    };
  } catch (error) {
    console.error(error);
    return {
      error: "Failed to generate routine from AI. Please try again.",
      routine: null,
    };
  }
}

export async function getMilestonesForGoal({ goal }: { goal: string }) {
    if (!goal) {
        return { milestones: [], error: "Goal cannot be empty." };
    }
    try {
        const { milestones } = await generateMilestones({ goal });
        return { milestones, error: null };
    } catch (error) {
        console.error(error);
        return { milestones: [], error: "Failed to generate milestones from AI. Please try again." };
    }
}

export async function getRoutineStepsForGoal(args: { title: string, description: string }) {
    if (!args.title) {
        return { steps: [], error: "Routine title cannot be empty." };
    }
    try {
        const { steps } = await generateRoutineSteps(args);
        return { steps, error: null };
    } catch (error) {
        console.error(error);
        return { steps: [], error: "Failed to generate steps from AI. Please try again." };
    }
}

export async function chat(input: { messages: Message[] }) {
    return await chatFlow(input);
}


// Buddy Hub Actions
export async function proposeRoutineToBuddy(routineData: Omit<Routine, 'id'>, proposeeId: string) {
    const newRoutineId = `routine-${Date.now()}`;
    // Create a new routine object from the proposal data
    const newRoutine: Routine = { ...routineData, id: newRoutineId };
    
    // In a real app, this would be saved to a persistent 'routines' collection.
    // For now, we add it to our in-memory mock data.
    mockRoutines.push(newRoutine);


    // Create the shared routine object with a 'pending' status
    const newSharedRoutine: SharedRoutine = {
        id: `shared-${Date.now()}`,
        routineId: newRoutineId,
        proposerId: 'u5', // Mocked current user ID
        proposeeId: proposeeId,
        status: 'pending',
        progress: {
            ['u5']: newRoutine.steps.map(s => ({ id: s.id, completed: false })),
            [proposeeId]: newRoutine.steps.map(s => ({ id: s.id, completed: false })),
        }
    };
    
    // Add the new proposal to our mock data
    mockSharedRoutines.push(newSharedRoutine);
    
    revalidatePath('/'); // Revalidate home page to update social hub
}

export async function acceptRoutineProposal(sharedRoutineId: string) {
    const routine = mockSharedRoutines.find(r => r.id === sharedRoutineId);
    if (routine) {
        routine.status = 'active';
    }
    revalidatePath('/');
}

export async function declineRoutineProposal(sharedRoutineId: string) {
    const routine = mockSharedRoutines.find(r => r.id === sharedRoutineId);
    if (routine) {
        routine.status = 'declined';
    }
revalidatePath('/');
}

export async function updateSharedRoutineProgress(sharedRoutineId: string, userSteps: Omit<Step, 'text' | 'textKey'>[]) {
    const routine = mockSharedRoutines.find(r => r.id === sharedRoutineId);
    if (routine) {
        routine.progress['u5'] = userSteps; // Mock current user
    }
    revalidatePath('/');
}
