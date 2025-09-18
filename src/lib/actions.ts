
"use server";

import { generateSunnahTip, type GenerateSunnahTipInput } from "@/ai/flows/generate-sunnah-tip";
import { generateGoalTip, type GenerateGoalTipInput } from "@/ai/flows/generate-goal-tip";
import { generateRoutineFromPrompt, type GenerateRoutineFromPromptInput } from "@/ai/flows/generate-routine-from-prompt";
import { generateMilestones } from "@/ai/flows/generate-milestones";
import { generateDiaryTip, type GenerateDiaryTipInput } from "@/ai/flows/generate-diary-tip";
import { generateRoutineSteps } from "@/ai/flows/generate-routine-steps";
import { generateDashboardTip, type GenerateDashboardTipInput } from "@/ai/flows/generate-dashboard-tip";
import { chat as chatFlow } from "@/ai/flows/chat";
import { z } from "zod";
import { revalidatePath } from "next/cache";
import type { Routine, Message } from '@/lib/types';
import { mockTemplates } from "./mock-data";

const routineSchema = z.object({
  prompt: z.string().min(10, "Please provide a more detailed prompt."),
});

export async function getSunnahTip(input: GenerateSunnahTipInput) {
  try {
    const { tip } = await generateSunnahTip(input);
    return { tip };
  } catch (error) {
    console.error(error);
    return { tip: "Could not fetch a tip at this time. Please try again later." };
  }
}

export async function getGoalTip(input: GenerateGoalTipInput) {
  try {
    const { tip } = await generateGoalTip(input);
    return { tip };
  } catch (error) {
    console.error(error);
    return { tip: "Could not fetch a tip for your goal. Please try again later." };
  }
}

export async function getDiaryTip(input: GenerateDiaryTipInput) {
  try {
    const { tip } = await generateDiaryTip(input);
    return { tip };
  } catch (error) {
    console.error(error);
    return { tip: "Could not fetch a diary tip at this time. Please try again." };
  }
}

export async function getDashboardTip(input: GenerateDashboardTipInput) {
    try {
        const { tip } = await generateDashboardTip(input);
        return { tip, error: null };
    } catch (error) {
        console.error(error);
        return { tip: "Could not fetch a performance tip. Please try again later.", error: "AI Error" };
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
