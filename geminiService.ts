import { GoogleGenAI, Type } from "@google/genai";
import { GeneratedMetadata } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const analyzeImage = async (base64Image: string): Promise<GeneratedMetadata> => {
  try {
    // Strip the data URL prefix if present
    const cleanBase64 = base64Image.split(',')[1] || base64Image;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: "image/jpeg",
              data: cleanBase64,
            },
          },
          {
            text: "Analyze this image of a collectible item. Identify the item Name (keep it short), its Category (e.g., Sneakers, Doll, Figure, Bag), and a brief Description (max 2 sentences).",
          },
        ],
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            name: { type: Type.STRING },
            category: { type: Type.STRING },
            description: { type: Type.STRING },
          },
          required: ["name", "category", "description"],
        },
      },
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");
    
    return JSON.parse(text) as GeneratedMetadata;
  } catch (error) {
    console.error("Error analyzing image:", error);
    return {
      name: "Unknown Item",
      category: "Uncategorized",
      description: "Could not analyze the image automatically.",
    };
  }
};
