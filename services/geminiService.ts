import { GoogleGenAI } from "@google/genai";
import { Recording } from '../types';

let genAI: GoogleGenAI | null = null;

try {
  if (process.env.API_KEY) {
    genAI = new GoogleGenAI({ apiKey: process.env.API_KEY });
  }
} catch (e) {
  console.error("Failed to initialize GoogleGenAI", e);
}

export const analyzeRecordingMetadata = async (
  recording: Recording, 
  userQuery?: string
): Promise<string> => {
  if (!genAI) {
    return "API Key not configured. Unable to perform AI analysis.";
  }

  try {
    const model = 'gemini-2.5-flash';
    
    // Simulate analyzing the video content by providing detailed metadata context
    // In a real app, we might extract frames or transcripts.
    const contextPrompt = `
      You are a security compliance auditor AI assistant.
      You are analyzing a screen recording from an enterprise monitoring system.
      
      Metadata:
      - Process Name: ${recording.processName}
      - Window Title: ${recording.windowTitle}
      - Duration: ${Math.floor(recording.duration / 60)} minutes
      - Date: ${new Date(recording.startTime).toLocaleString()}
      - File Size: ${(recording.fileSize / 1024 / 1024).toFixed(2)} MB
      - Status: ${recording.status}
      - Tags: ${recording.tags.join(', ')}

      The user is asking about this specific recording session.
      If the user query is empty, provide a brief compliance summary and potential risk assessment based on the process name and window title.
      Otherwise, answer the user's question directly based on the context.
    `;

    const prompt = userQuery ? `User Question: "${userQuery}"` : "Generate a compliance summary.";

    const response = await genAI.models.generateContent({
      model: model,
      contents: [
        {
          role: 'user',
          parts: [{ text: contextPrompt + "\n" + prompt }]
        }
      ],
      config: {
        thinkingConfig: { thinkingBudget: 0 } // Low latency
      }
    });

    return response.text || "No analysis available.";

  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    return "Failed to analyze recording. Please try again later.";
  }
};