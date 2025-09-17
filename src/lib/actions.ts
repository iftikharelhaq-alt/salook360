
"use server";

import { generateSunnahTip } from "@/ai/flows/generate-sunnah-tip";
import { generateGoalTip } from "@/ai/flows/generate-goal-tip";
import { generateRoutineFromPrompt } from "@/ai/flows/generate-routine-from-prompt";
import { generateMilestones } from "@/ai/flows/generate-milestones";
import { generateDiaryTip } from "@/ai/flows/generate-diary-tip";
import { z } from "zod";
import { revalidatePath } from "next/cache";

const routineSchema = z.object({
  prompt: z.string().min(10, "Please provide a more detailed prompt."),
  pillar: z.enum(['Faith', 'Fitness', 'Focus']),
});

export async function getSunnahTip() {
  try {
    const { tip } = await generateSunnahTip({});
    return { tip };
  } catch (error) {
    console.error(error);
    return { tip: "Could not fetch a tip at this time. Please try again later." };
  }
}

export async function getGoalTip({ goal }: { goal: string }) {
  try {
    const { tip } = await generateGoalTip({ goal });
    return { tip };
  } catch (error) {
    console.error(error);
    return { tip: "Could not fetch a tip for your goal. Please try again later." };
  }
}

export async function getDiaryTip() {
  try {
    const { tip } = await generateDiaryTip({});
    return { tip };
  } catch (error) {
    console.error(error);
    return { tip: "Could not fetch a diary tip at this time. Please try again." };
  }
}


export async function createRoutine(prevState: any, formData: FormData) {
  const validatedFields = routineSchema.safeParse({
    prompt: formData.get('prompt'),
    pillar: formData.get('pillar'),
  });

  if (!validatedFields.success) {
    const formErrors = validatedFields.error.flatten().fieldErrors;
    return {
      error: formErrors.prompt?.[0] || formErrors.pillar?.[0] || "Invalid input.",
      routine: null,
    };
  }

  try {
    const { title, steps } = await generateRoutineFromPrompt({ 
      prompt: validatedFields.data.prompt,
      pillar: validatedFields.data.pillar,
    });
    revalidatePath('/');
    return {
      error: null,
      routine: {
        id: `${Date.now()}-${Math.random()}`,
        title: title,
        pillar: validatedFields.data.pillar,
        steps: steps.map(step => ({ id: Math.random().toString(), text: step, completed: false })),
      },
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
