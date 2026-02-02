
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getScentRecommendation = async (userPreferences: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `The user says: "${userPreferences}". 
      Based on this, recommend a scent profile from the Bloomhaus Perfumery philosophy 
      (alcohol-based perfumes and undiluted oils that are soft, long lasting, and personal). 
      Return a friendly, elegant recommendation that helps them feel comfortable and confident.`,
      config: {
        systemInstruction: "You are an expert perfumer at Bloomhaus Perfumery. You are elegant, helpful, and poetic.",
        temperature: 0.7,
      },
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "I recommend starting with our Discovery Set to find the scent that perfectly resonates with your unique energy.";
  }
};
