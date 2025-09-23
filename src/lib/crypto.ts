
'use client';

import CryptoJS from 'crypto-js';

// IMPORTANT: This is a simplified key derivation for demonstration purposes.
// In a real-world E2EE application, you MUST use a secure key exchange
// protocol like Signal's Double Ratchet algorithm to establish shared secrets.
// Storing keys or deriving them deterministically like this is NOT secure
// for a production environment.

// The "chatId" is used as the shared secret for this prototype.
// The chatId is deterministically generated from two user IDs, sorted alphabetically.

/**
 * Encrypts a message using AES-256.
 * @param text The plaintext message to encrypt.
 * @param secret The shared secret (chatId for this prototype) to use for encryption.
 * @returns The Base64-encoded encrypted string.
 */
export async function encrypt(text: string, secret: string): Promise<string> {
    return new Promise((resolve) => {
        const encrypted = CryptoJS.AES.encrypt(text, secret).toString();
        resolve(encrypted);
    });
}

/**
 * Decrypts a message using AES-256.
 * @param encryptedText The Base64-encoded encrypted string.
 * @param secret The shared secret (chatId for this prototype) to use for decryption.
 * @returns The decrypted plaintext message.
 */
export async function decrypt(encryptedText: string, secret: string): Promise<string> {
    return new Promise((resolve, reject) => {
        try {
            const bytes = CryptoJS.AES.decrypt(encryptedText, secret);
            const originalText = bytes.toString(CryptoJS.enc.Utf8);
            if (!originalText) {
                throw new Error("Decryption resulted in empty string. Check secret.");
            }
            resolve(originalText);
        } catch (error) {
            console.error("Decryption failed:", error);
            reject(error);
        }
    });
}
