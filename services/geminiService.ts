
import { GoogleGenAI, Type } from "@google/genai";
import { FitnessGoal } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getMotivationalQuote = async (): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: 'Generate a short, powerful motivational fitness quote for a workout app dashboard. Just the quote, no attribution.',
      config: {
        temperature: 0.8,
        maxOutputTokens: 100,
      }
    });
    return response.text.trim().replace(/^"|"$/g, '');
  } catch (error) {
    console.error("Error fetching quote:", error);
    return "The only bad workout is the one that didn't happen.";
  }
};

export const getMealSuggestions = async (goal: FitnessGoal, weight: number): Promise<string[]> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Suggest 5 healthy food items or small meals for someone with a goal of ${goal} and current weight ${weight}kg. Format as a simple list of names.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: { type: Type.STRING }
        }
      }
    });
    return JSON.parse(response.text.trim());
  } catch (error) {
    console.error("Error fetching suggestions:", error);
    return ["Grilled Chicken Salad", "Greek Yogurt with Berries", "Oatmeal with Almonds", "Salmon and Asparagus", "Quinoa Bowl"];
  }
};
