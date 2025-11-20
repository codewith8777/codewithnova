import { GoogleGenAI } from "@google/genai";

// NOTE: In a real production environment, API keys should not be exposed on the client side.
// For this demo, we assume process.env.API_KEY is set or we handle the error gracefully if missing.

export const generateDescription = async (templateName: string): Promise<string> => {
  // Fix: Check process.env.API_KEY directly
  if (!process.env.API_KEY) {
    console.warn("Gemini API Key missing. Returning mock description.");
    return `An amazing template called ${templateName} with modern features and responsive design.`;
  }

  try {
    // Fix: Always use process.env.API_KEY directly in initialization
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const model = 'gemini-2.5-flash';
    
    const prompt = `Write a short, punchy, futuristic marketing description (max 2 sentences) for a website template named "${templateName}". Use tech-savvy buzzwords suitable for a developer marketplace.`;

    const response = await ai.models.generateContent({
        model: model,
        contents: prompt,
    });

    // Fix: response.text is a getter property that can be undefined; handle it safely before trimming
    return (response.text || "").trim();
  } catch (error) {
    console.error("Gemini generation failed", error);
    return `A cutting-edge template named ${templateName} designed for the future of web development.`;
  }
};