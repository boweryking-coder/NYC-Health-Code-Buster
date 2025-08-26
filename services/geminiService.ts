
import { GoogleGenAI, Type } from "@google/genai";
import { Violation } from '../types';

const fileToGenerativePart = (file: File) => {
  return new Promise<{ mimeType: string; data: string }>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result !== 'string') {
        return reject(new Error("File reader did not result in a string."));
      }
      const base64Data = reader.result.split(',')[1];
      resolve({
        mimeType: file.type,
        data: base64Data,
      });
    };
    reader.onerror = (error) => reject(error);
    reader.readAsDataURL(file);
  });
};

export const analyzeImageForViolations = async (imageFile: File): Promise<Violation[]> => {
  if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable is not set.");
  }
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  const imagePart = await fileToGenerativePart(imageFile);

  const prompt = `
    You are an expert NYC health inspector. Analyze the provided image for potential NYC health code violations.
    Identify any issues related to food storage, cleanliness, pest control, employee hygiene, and infrastructure.
    Provide your findings in a structured JSON format according to the provided schema.
    If no violations are found, return an empty array.
    For each potential violation, describe the issue, assign a severity level (High, Medium, or Low), and suggest a corrective action.
  `;

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: {
      parts: [
        { text: prompt },
        { inlineData: imagePart }
      ]
    },
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            violation: {
              type: Type.STRING,
              description: "A short, descriptive title of the violation (e.g., 'Improper Food Storage')."
            },
            description: {
              type: Type.STRING,
              description: "A detailed explanation of what is wrong in the image."
            },
            severity: {
              type: Type.STRING,
              enum: ["High", "Medium", "Low"],
              description: "The severity of the violation."
            },
            remedy: {
              type: Type.STRING,
              description: "A suggested corrective action to fix the violation."
            }
          },
          required: ["violation", "description", "severity", "remedy"]
        }
      }
    }
  });

  try {
    const jsonText = response.text.trim();
    const result = JSON.parse(jsonText);
    return result as Violation[];
  } catch (e) {
    console.error("Failed to parse Gemini response:", response.text);
    throw new Error("The AI returned an invalid response. Please try again.");
  }
};
