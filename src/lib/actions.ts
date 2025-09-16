
"use server";

import { generateSunnahTip } from "@/ai/flows/generate-sunnah-tip";
import { generateRoutineFromPrompt } from "@/ai/flows/generate-routine-from-prompt";
import { z } from "zod";
import { revalidatePath } from "next/cache";

const routineSchema = z.object({
  prompt: z.string().min(10, "Please provide a more detailed prompt."),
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

export async function createRoutine(prevState: any, formData: FormData) {
  const validatedFields = routineSchema.safeParse({
    prompt: formData.get('prompt'),
  });

  if (!validatedFields.success) {
    return {
      error: validatedFields.error.flatten().fieldErrors.prompt?.[0] || "Invalid prompt.",
      routine: null,
    };
  }

  try {
    const { routine } = await generateRoutineFromPrompt({ prompt: validatedFields.data.prompt });
    revalidatePath('/'); // Revalidate to show new routine if it were saved to a DB
    return {
      error: null,
      routine: {
        id: new Date().toISOString(),
        title: validatedFields.data.prompt.substring(0, 30) + '...',
        steps: routine.map(step => ({ id: Math.random().toString(), text: step, completed: false })),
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
