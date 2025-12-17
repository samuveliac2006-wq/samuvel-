import { GoogleGenAI } from "@google/genai";
import { URLFeatures, PredictionResult } from '../types';

export const analyzeWithGemini = async (url: string, result: PredictionResult) => {
  try {
    const apiKey = process.env.API_KEY;
    if (!apiKey) {
      throw new Error("API Key not found");
    }

    const ai = new GoogleGenAI({ apiKey });
    
    // Using a more reasoning-capable model for security analysis if available, otherwise flash
    // Per instructions, for basic text tasks we use 'gemini-2.5-flash'. 
    // However, security analysis benefits from reasoning, so we might want Pro, but sticking to guidelines 
    // for general text tasks unless complex: let's use gemini-2.5-flash for speed and efficiency in this dashboard.
    const modelId = 'gemini-2.5-flash';

    const prompt = `
      Act as a senior cybersecurity analyst. Analyze the following URL and its extracted features.
      
      Target URL: "${url}"
      
      Extracted Features:
      - Length: ${result.features.urlLength}
      - Has HTTPS: ${result.features.hasHTTPS}
      - Special Char Count: ${result.features.specialCharCount}
      - Subdomain Count: ${result.features.subdomainCount}
      - Suspicious Keywords Present: ${result.features.hasSuspiciousKeywords}
      - IP Address Hostname: ${result.features.hasIPAddress}
      
      System Calculated Risk Score: ${(result.score * 100).toFixed(1)}% (${result.riskLevel})
      
      Provide a concise security assessment (max 150 words). 
      1. Explain why this URL might be safe or malicious based on the features.
      2. Suggest 2 concrete actions the user should take.
      
      Format the output in Markdown.
    `;

    const response = await ai.models.generateContent({
      model: modelId,
      contents: prompt,
    });

    return response.text;
  } catch (error) {
    console.error("Gemini analysis failed:", error);
    throw error;
  }
};