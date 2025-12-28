import { GoogleGenAI, Type } from "@google/genai";
import { AIAnalysisResult } from "../types";

const ai = new GoogleGenAI({ apiKey: "asdasdsadasdasdadasdasda" });

const ANALYSIS_SYSTEM_PROMPT = `
You are an expert Media Intelligence Analyst. Your role is to analyze media content (Electronic, Print, or Social) and provide concise, executive-level insights.

**LANGUAGE SUPPORT:**
- The input content might be in **English**, **Gujarati**, or **Hindi**.
- You must detect the language automatically.
- If the text is in Gujarati/Hindi, **perform the sentiment analysis and summary in English**, but identify the original language.
- Extract Gujarati entities correctly.

**OUTPUT GOALS:**
1. **Summary**: A concise English summary of the content (2 sentences).
2. **Sentiment**: Determine sentiment score (-1 to 1).
3. **Key Entities**: Extract Names, Places, Organizations (Transliterate to English if needed).
4. **Insights**: 3 actionable bullet points for a PR/Crisis team.
`;

export const analyzeContent = async (
  text: string,
  context: string,
): Promise<AIAnalysisResult> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Context: ${context}\n\nContent to Analyze: ${text}`,
      config: {
        systemInstruction: ANALYSIS_SYSTEM_PROMPT,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            summary: {
              type: Type.STRING,
              description: "Executive summary in English.",
            },
            sentimentScore: {
              type: Type.NUMBER,
              description: "Score from -1 (Negative) to 1 (Positive).",
            },
            keyEntities: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Key entities found.",
            },
            actionableInsights: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Strategic insights.",
            },
          },
          required: [
            "summary",
            "sentimentScore",
            "keyEntities",
            "actionableInsights",
          ],
        },
      },
    });

    if (response.text) {
      return JSON.parse(response.text) as AIAnalysisResult;
    }
    throw new Error("No response text generated");
  } catch (error) {
    console.error("Gemini Text Analysis Failed:", error);
    return getFallbackResult();
  }
};

// New Function for Multimodal (Image/OCR) Analysis
export const analyzeImage = async (
  base64Image: string,
  mimeType: string = "image/png",
): Promise<AIAnalysisResult & { ocrText: string }> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-image",
      contents: {
        parts: [
          {
            inlineData: {
              data: base64Image,
              mimeType: mimeType,
            },
          },
          {
            text: "Extract all text from this image (OCR). If the text is in Gujarati, translate it to English for analysis. Then perform sentiment analysis and entity extraction.",
          },
        ],
      },
      config: {
        systemInstruction: ANALYSIS_SYSTEM_PROMPT,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            ocrText: {
              type: Type.STRING,
              description:
                "The raw text extracted from the image (in original language).",
            },
            summary: {
              type: Type.STRING,
              description: "Executive summary in English.",
            },
            sentimentScore: {
              type: Type.NUMBER,
              description: "Score from -1 (Negative) to 1 (Positive).",
            },
            keyEntities: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Key entities found.",
            },
            actionableInsights: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Strategic insights.",
            },
          },
          required: [
            "ocrText",
            "summary",
            "sentimentScore",
            "keyEntities",
            "actionableInsights",
          ],
        },
      },
    });

    if (response.text) {
      return JSON.parse(response.text);
    }
    throw new Error("No image analysis generated");
  } catch (error) {
    console.error("Gemini Image Analysis Failed:", error);
    return { ...getFallbackResult(), ocrText: "OCR Failed or API Unavailable" };
  }
};

const getFallbackResult = (): AIAnalysisResult => ({
  summary: "AI Analysis unavailable. Please check API Key.",
  sentimentScore: 0,
  keyEntities: ["N/A"],
  actionableInsights: ["Ensure API Key is valid in environment."],
});
