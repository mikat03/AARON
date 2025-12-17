
import { GoogleGenAI, Type } from "@google/genai";

// Fix: Refactored to initialize GoogleGenAI inside each function with process.env.API_KEY directly
// this ensures the latest API key is used and follows the hard requirement for initialization.

export const getProjectSummary = async (projectData: any, expenses: any[]) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const prompt = `
    Analyze the following construction project data and generate a professional, high-level summary for the client.
    Focus on budget health, progress velocity, and any potential risks or anomalies.
    
    Project: ${JSON.stringify(projectData)}
    Recent Expenses: ${JSON.stringify(expenses)}
    
    Format the output with markdown.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        systemInstruction: "You are an expert Construction Project Manager and Financial Analyst for Metaverse Construction Company."
      }
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Error generating AI summary. Please check your connection.";
  }
};

export const chatWithProject = async (query: string, context: any) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const prompt = `
    You are an AI Assistant for the MetaBuild SaaS platform. 
    The client/contractor is asking about their project.
    Context: ${JSON.stringify(context)}
    User Query: ${query}
    
    Provide a concise, professional answer based ONLY on the provided context. If you don't know, suggest contacting the Project Manager.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt
    });
    return response.text;
  } catch (error) {
    return "The AI assistant is temporarily unavailable.";
  }
};

export const auditExpense = async (expense: any) => {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `Audit this construction expense for potential fraud, duplicates, or anomalies: ${JSON.stringify(expense)}`,
        config: {
            responseMimeType: "application/json",
            responseSchema: {
                type: Type.OBJECT,
                properties: {
                    isAnomalous: { type: Type.BOOLEAN },
                    reasoning: { type: Type.STRING },
                    severity: { type: Type.STRING, description: "Low, Medium, High" }
                },
                required: ["isAnomalous", "reasoning", "severity"]
            }
        }
    });
    return JSON.parse(response.text || '{}');
}
