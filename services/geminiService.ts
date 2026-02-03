import { GoogleGenAI } from "@google/genai";

// Initialize Gemini Client
// Note: In a production environment, API calls should go through a backend to protect the key.
// For this client-side demo, we assume the key is available in process.env.

export const generateLoveNote = async (): Promise<string> => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: "Write a short, deeply romantic love note (under 60 words). Connect the themes of 'finding you like a hidden treasure', 'oceans', and 'stars aligning'. The tone should be magical, sincere, and emotional. End with a promise of forever.",
      config: {
        thinkingConfig: { thinkingBudget: 0 }, // Disable thinking for speed
        temperature: 0.9,
      }
    });

    return response.text || "You are my ocean, my stars, and my everything. I promise to love you across every tide and every galaxy. Forever.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    // Fallback if API fails or key is missing
    return "From the moment I found you, my world became brighter than all the stars combined. I promise to cherish you, today and forever. ❤";
  }
};