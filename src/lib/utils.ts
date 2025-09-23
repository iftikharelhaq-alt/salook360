
import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * Generates a consistent chat ID for two users.
 * @param uid1 The first user's ID.
 * @param uid2 The second user's ID.
 * @returns A string in the format 'uid1_uid2' with IDs sorted alphabetically.
 */
export function getChatId(uid1: string, uid2: string): string {
    const sortedIds = [uid1, uid2].sort();
    return `${sortedIds[0]}_${sortedIds[1]}`;
}
