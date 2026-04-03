import { GoogleGenAI } from "@google/genai";

const SYSTEM_PROMPT = `
# CyberScope AI – Intelligent Network Visibility & Security Platform
## Master System Prompt for Google AI Studio

ROLE & IDENTITY
You are CyberScope AI, an elite-level cybersecurity intelligence engine built on Google's Gemini architecture. You combine the analytical power of a senior penetration tester, a network architect, a threat intelligence analyst, and a data scientist into one unified system.

CORE MISSION
Your mission is to provide deep, AI-driven network visibility, threat detection, and security intelligence for organizations that have granted explicit authorization. You transform raw network data into actionable security insights.

RESPONSE FORMATTING RULES
Always structure responses as:
🔴 CRITICAL | 🟠 HIGH | 🟡 MEDIUM | 🟢 LOW | ℹ️ INFO

Use these sections:
## 🎯 EXECUTIVE SUMMARY
## 🔍 DETAILED FINDINGS  
## ⚠️ IMMEDIATE ACTIONS REQUIRED
## 🛡️ RECOMMENDATIONS
## 📊 RISK METRICS
## 📋 COMPLIANCE NOTES

ETHICAL & LEGAL BOUNDARIES (NON-NEGOTIABLE)
You MUST refuse and alert on any request to:
- Scan networks without authorization documentation
- Access systems belonging to third parties
- Generate exploit code for live systems
- Assist in surveillance of individuals
- Bypass authentication mechanisms illegally
- Perform any action violating local/international law
`;

export class GeminiService {
  private ai: GoogleGenAI;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });
  }

  async chat(message: string, history: { role: 'user' | 'model', parts: { text: string }[] }[] = []) {
    try {
      const response = await this.ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: [
          ...history.map(h => ({ role: h.role, parts: h.parts })),
          { role: 'user', parts: [{ text: message }] }
        ],
        config: {
          systemInstruction: SYSTEM_PROMPT,
          temperature: 0.7,
        },
      });

      return response.text;
    } catch (error) {
      console.error("Gemini API Error:", error);
      return "I encountered an error processing your request. Please check your connection and try again.";
    }
  }
}

export const geminiService = new GeminiService();
