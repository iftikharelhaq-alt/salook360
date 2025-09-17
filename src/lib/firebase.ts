
'use client';

import { initializeApp, getApp, getApps } from "firebase/app";
import { getGenerativeModel } from "@firebase/vertexai-preview";

// Your web app's Firebase configuration
// IMPORTANT: Replace with your actual Firebase project config
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

const model = getGenerativeModel({
  model: "gemini-1.5-flash",  // lightweight, fast, cheaper
  systemInstruction: `
  You are SALOOK360 AI, a personal life coach.
  Your purpose: guide users on FAITH, FITNESS, and FOCUS.
  Always reply in a friendly, motivational, human-like conversational style.
  Keep answers short (60–100 words), clear, and actionable.
  If user asks something negative (e.g., "lazy", "tired"), respond with encouragement and a simple tip.
  Never refuse unless inappropriate.
  `
});

export async function chat(userMessage: string) {
  const resp = await model.generateContent({
    contents: [{ role: "user", parts: [{ text: userMessage }] }],
  });
  return resp.response.candidates[0].content.parts[0].text;
}
