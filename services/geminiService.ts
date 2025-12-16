import { GoogleGenAI } from "@google/genai";

// Safely access process.env to prevent ReferenceError in browser
const apiKey = (typeof process !== 'undefined' && process.env && process.env.API_KEY) || '';
const ai = new GoogleGenAI({ apiKey });

export const generateInvitationWording = async (
  style: string,
  coupleNames: string,
  details: string
): Promise<string> => {
  if (!apiKey) {
    return "Молимо вас конфигуришите API Key да бисте користили асистента.";
  }

  try {
    const prompt = `
      Act as a professional wedding invitation copywriter.
      Write a beautiful, ${style} wedding invitation wording for a couple named ${coupleNames} in Serbian language (Cyrillic script).
      Additional details: ${details}.
      Keep it concise, elegant, and ready to print. Do not include markdown formatting or extra commentary.
      The output MUST be in Serbian Cyrillic.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text || "Није могуће генерисати текст. Покушајте поново.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Дошло је до грешке приликом генерисања. Покушајте касније.";
  }
};