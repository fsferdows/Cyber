
import { GoogleGenAI, Type } from "@google/genai";

if (!process.env.API_KEY) {
  console.warn("API_KEY environment variable not set. AI features will be disabled.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const challengeSchema = {
  type: Type.OBJECT,
  properties: {
    title: {
      type: Type.STRING,
      description: "A catchy and descriptive title for the challenge.",
    },
    description: {
      type: Type.STRING,
      description: "A detailed description of the challenge for the user. Should be engaging and provide necessary context.",
    },
    flag: {
      type: Type.STRING,
      description: "The correct flag for the challenge, in the format `flag{...}`. The flag content should be creative and related to the challenge.",
    },
    hint: {
      type: Type.STRING,
      description: "A helpful hint for the user if they get stuck. It should not give away the answer directly.",
    },
  },
  required: ["title", "description", "flag", "hint"],
};

export const generateChallengeIdea = async (topic: string, difficulty: string): Promise<string> => {
  if (!process.env.API_KEY) {
    throw new Error("API key is not configured. Cannot use AI features.");
  }
  
  const prompt = `
    Generate a Capture The Flag (CTF) challenge idea based on the following parameters:
    - Topic: ${topic}
    - Difficulty: ${difficulty}

    The challenge should be creative, educational, and fun.
    Provide a title, a detailed description for the user, a secret flag, and a hint.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: challengeSchema,
        temperature: 0.8,
      },
    });

    return response.text;
  } catch (error) {
    console.error("Error generating challenge idea:", error);
    throw new Error("Failed to generate challenge idea from AI. Please check your API key and try again.");
  }
};
