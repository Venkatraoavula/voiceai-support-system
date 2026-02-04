import { GoogleGenAI, Type } from "@google/genai";
import { AIResponse, LanguageCode } from '../types';

/**
 * INTELLIGENT AGENT LOGIC
 * 
 * 1. Analyzes user query.
 * 2. Determines if it can be answered immediately (FAQ) or needs human help.
 * 3. Returns a JSON response with confidence score.
 */

const getClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) throw new Error("API Key not found");
  return new GoogleGenAI({ apiKey });
};

export const processVoiceQuery = async (query: string, language: LanguageCode): Promise<AIResponse> => {
  try {
    const ai = getClient();
    
    const systemPrompt = `
      You are a helpful, empathetic Customer Support AI agent for a Tech Company.
      
      Your goal is to:
      1. Analyze the user's query in language: ${language}.
      2. Provide a helpful response in the SAME language.
      3. Determine a confidence score (0-1) based on how well you can answer.
      4. Decide if a human support ticket is needed (action: 'create_ticket') or if you answered it (action: 'reply').

      CRITICAL RULES:
      - If the user is angry, asking for a refund, or reporting a complex technical bug, set confidence < 0.7 and action: 'create_ticket'.
      - If it is a simple FAQ (hours, location, password reset), set confidence > 0.9 and action: 'reply'.
      - Keep responses concise (under 50 words) suitable for voice playback.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: query,
      config: {
        systemInstruction: systemPrompt,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            text: { type: Type.STRING, description: "The spoken response to the user." },
            confidence: { type: Type.NUMBER, description: "Confidence score between 0 and 1." },
            action: { type: Type.STRING, enum: ["reply", "create_ticket"], description: "Whether to just reply or also open a ticket." }
          },
          required: ["text", "confidence", "action"]
        }
      }
    });

    const jsonText = response.text;
    if (!jsonText) throw new Error("Empty response from AI");

    return JSON.parse(jsonText) as AIResponse;

  } catch (error) {
    console.error("Gemini API Error:", error);
    // Fallback response
    return {
      text: "I am having trouble connecting to the brain. Creating a ticket for you.",
      confidence: 0,
      action: 'create_ticket'
    };
  }
};