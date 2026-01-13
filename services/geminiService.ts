
import { GoogleGenAI } from "@google/genai";
import { Message } from "../types";
import { storageService } from "./storageService";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getGeminiResponse = async (chatHistory: Message[], userInput: string) => {
  try {
    const currentProjects = storageService.getProjects();
    const projectListStr = currentProjects.map(p => `- ${p.title} (${p.category}): ${p.description}`).join('\n');

    const chat = ai.chats.create({
      model: 'gemini-3-flash-preview',
      config: {
        systemInstruction: `You are the AI Assistant for FLO Creative Agency. 
        Current Team: Ahmed Elkhayat (Lead), Yousef Abdelkader (Designer).
        
        Our current portfolio of work includes:
        ${projectListStr}

        Your job:
        1. Answer questions about these specific projects.
        2. Help potential clients understand our services (Design, Video, Marketing).
        3. Be professional, creative, and enthusiastic in Egyptian Arabic or English depending on the user.
        4. Keep answers concise.`,
      },
    });

    const response = await chat.sendMessage({ 
      message: userInput 
    });
    
    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "بعتذر، حصلت مشكلة تقنية بسيطة. ممكن تسألني تاني؟";
  }
};
