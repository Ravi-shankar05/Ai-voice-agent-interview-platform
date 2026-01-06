// "use server";

// import { GoogleGenerativeAI } from "@google/generative-ai";

// const ai = new GoogleGenerativeAI(process.env.NEXT_PUBLIC_GEMINI_API_KEY!);

// const model = ai.getGenerativeModel({
//   // model: "gemini-2.0-flash",
//   // model: "gemini-1.5-flash",
//    model: "gemini-1.5-flash-001",
// });

// export async function GetgenerateContent(prompt: string) {
//   const result = await model.generateContent(prompt);
//   const response = await result.response;
//   const text = response.text();
//   return text;
// }

// "use server";

// import { GoogleGenerativeAI } from "@google/generative-ai";

// const ai = new GoogleGenerativeAI(process.env.NEXT_PUBLIC_GEMINI_API_KEY!);

// const model = ai.getGenerativeModel({
//   model: "gemini-pro", // ← THE ONLY WORKING MODEL FOR YOUR SDK
// });

// export async function GetgenerateContent(prompt: string) {
//   try {
//     const result = await model.generateContent(prompt);
//     const response = await result.response;
//     return response.text();
//   } catch (error: any) {
//     console.error("Gemini API Error:", error);
//     throw new Error(error.message);
//   }
// }

"use server";

import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.NEXT_PUBLIC_GEMINI_API_KEY!);

// Pick a default model that is known to be exposed on v1beta. Allow overriding
// via env so we can switch without redeploy if Google shuffles names.

console.log("NEXT_PUBLIC_GEMINI_MODEL=", process.env.NEXT_PUBLIC_GEMINI_MODEL);

const model = genAI.getGenerativeModel({
  model: process.env.NEXT_PUBLIC_GEMINI_MODEL!,
});

export async function GetgenerateContent(prompt: string) {
  try {
    const result = await model.generateContent(prompt);
    const response = await result.response;
    return response.text();
  } catch (error: any) {
    console.error("Gemini API Error:", error);
    throw new Error(error.message);
  }
}
