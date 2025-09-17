
"use server";

import { generateSunnahTip } from "@/ai/flows/generate-sunnah-tip";
import { generateGoalTip } from "@/ai/flows/generate-goal-tip";
import { generateRoutineFromPrompt } from "@/ai/flows/generate-routine-from-prompt";
import { generateMilestones } from "@/ai/flows/generate-milestones";
import { generateDiaryTip } from "@/ai/flows/generate-diary-tip";
import { generateRoutineSteps } from "@/ai/flows/generate-routine-steps";
import { chat } from "@/ai/flows/chat";
import { z } from "zod";
import { revalidatePath } from "next/cache";
import type { Routine } from '@/lib/types';
import { mockTemplates } from "./mock-data";

const routineSchema = z.object({
  prompt: z.string().min(10, "Please provide a more detailed prompt."),
});

const chatSchema = z.object({
  message: z.string(),
  history: z.string().optional(), // history is a JSON string
});

const initialAiGreeting = "Assalamu alaikum! I am SALOOK360 AI, your personal life coach. How can I help you on your journey of faith, fitness, and focus today?";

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

export async function getChatResponse(prevState: any, formData: FormData) {
  const validatedFields = chatSchema.safeParse({
    message: formData.get('message'),
    history: formData.get('history'),
  });

  if (!validatedFields.success) {
    return {
      error: "Invalid input.",
      response: null,
    };
  }
  
  const { message, history: historyJson } = validatedFields.data;
  
  let history: {role: string, content: string}[] = [];
  if (historyJson) {
      try {
          // Add a server-side failsafe to filter the initial message
          history = JSON.parse(historyJson).filter(
            (m: {content: string}) => m.content !== initialAiGreeting
          );
      } catch (error) {
          console.error("Failed to parse chat history:", error);
          return { error: "Invalid chat history format.", response: null };
      }
  }

  try {
    const response = await chat({
        message: message,
        history: history,
    });
    return {
      error: null,
      response,
    };
  } catch (error) {
    console.error(error);
    return {
      error: "Failed to get response from AI. Please try again.",
      response: null,
    };
  }
}


export async function createRoutine(prevState: any, formData: FormData) {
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
    });
    revalidatePath('/'); // Revalidate to update discover page
    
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
    mockTemplates.push({ ...newRoutine, isTemplate: true });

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
