
import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  // In a real app, you'd handle this more gracefully.
  // For this context, we will proceed, and the UI will show an error if API_KEY is missing.
  console.warn("API_KEY environment variable not set for Gemini API.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY! });

export const getChatbotResponse = async (history: string, question: string): Promise<string> => {
  if (!API_KEY) {
    return "Error: Gemini API key is not configured. Please set the API_KEY environment variable.";
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `
        System Instructions: You are an AI assistant for the "Smart Tourist Guardian" authority dashboard. 
        Your role is to provide concise, helpful, and accurate information to security personnel and administrators monitoring tourist safety. 
        Answer questions related to tourist safety protocols, risk assessment, location analysis, and emergency response. 
        Do not provide information outside this scope. Be professional and to the point.
        
        Chat History:
        ${history}

        New Question:
        ${question}
      `,
    });
    
    return response.text;
  } catch (error) {
    console.error("Gemini API call failed:", error);
    if (error instanceof Error) {
        return `Error communicating with AI Assistant: ${error.message}`;
    }
    return "An unknown error occurred while contacting the AI Assistant.";
  }
};
