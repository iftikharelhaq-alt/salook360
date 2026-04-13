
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
import { collection, addDoc, updateDoc, doc, serverTimestamp, increment } from "firebase/firestore";
import { db, auth } from "@/lib/firebase";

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
    
    const userId = auth.currentUser?.uid || 'u5';
    const routineSteps = steps.map((step, index) => ({ id: `step-${index}`, text: step }));

    // Real Firestore write for SAVING A ROUTINE
    const docRef = await addDoc(collection(db, "routines"), {
      userId: userId,
      title: title,
      steps: routineSteps,
      pillar: pillar,
      description: validatedFields.data.prompt,
      createdAt: serverTimestamp(),
    });

    const newRoutine: Routine = {
      id: docRef.id,
      title: title,
      pillar: pillar as any,
      description: validatedFields.data.prompt,
      creatorId: userId,
      steps: routineSteps,
    };
    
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
    const userId = auth.currentUser?.uid || 'u5';
    
    try {
        // 1. Create the routine definition
        const routineDoc = await addDoc(collection(db, "routines"), {
            ...routineData,
            userId: userId,
            createdAt: serverTimestamp(),
        });

        // 2. Create the shared routine
        await addDoc(collection(db, "shared_routines"), {
            routineId: routineDoc.id,
            proposerId: userId,
            proposeeId: proposeeId,
            status: 'pending',
            progress: {
                [userId]: routineData.steps.map(s => ({ id: s.id, completed: false })),
                [proposeeId]: routineData.steps.map(s => ({ id: s.id, completed: false })),
            },
            createdAt: serverTimestamp(),
        });
        
        revalidatePath('/');
    } catch (e) {
        console.error("Failed to propose routine", e);
    }
}

export async function acceptRoutineProposal(sharedRoutineId: string) {
    try {
        await updateDoc(doc(db, "shared_routines", sharedRoutineId), {
            status: 'active'
        });
        revalidatePath('/');
    } catch (e) {
        console.error("Failed to accept proposal", e);
    }
}

export async function declineRoutineProposal(sharedRoutineId: string) {
    try {
        await updateDoc(doc(db, "shared_routines", sharedRoutineId), {
            status: 'declined'
        });
        revalidatePath('/');
    } catch (e) {
        console.error("Failed to decline proposal", e);
    }
}

export async function updateSharedRoutineProgress(sharedRoutineId: string, userSteps: Omit<Step, 'text' | 'textKey' | 'reminder'>[]) {
    const userId = auth.currentUser?.uid || 'u5';
    try {
        await updateDoc(doc(db, "shared_routines", sharedRoutineId), {
            [`progress.${userId}`]: userSteps
        });
        revalidatePath('/');
    } catch (e) {
        console.error("Failed to update shared progress", e);
    }
}

/**
 * CREATING A POST
 */
export async function createPost(postContent: string) {
  try {
    await addDoc(collection(db, "posts"), {
      authorId: auth.currentUser?.uid || 'u5',
      content: postContent,
      createdAt: serverTimestamp(),
      supportCount: 0,
    });
    revalidatePath('/');
  } catch (e) {
    console.error("Failed to create post", e);
  }
}

/**
 * SUPPORTING (liking) A POST
 */
export async function supportPost(postId: string) {
  try {
    await updateDoc(doc(db, "posts", postId), {
      supportCount: increment(1),
    });
    revalidatePath('/');
  } catch (e) {
    console.error("Failed to support post", e);
  }
}

/**
 * LOGGING A TRACKING ENTRY (Salah, Water, Quran, Workout)
 */
export async function logActivity(type: "salah" | "water" | "quran" | "workout", enteredValue: any) {
  try {
    await addDoc(collection(db, "logs"), {
      userId: auth.currentUser?.uid || 'u5',
      type: type,
      value: enteredValue,
      date: new Date().toISOString().split("T")[0],
      createdAt: serverTimestamp(),
    });
    revalidatePath('/');
  } catch (e) {
    console.error("Failed to log activity", e);
  }
}
