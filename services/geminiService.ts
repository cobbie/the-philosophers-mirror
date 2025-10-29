
import { GoogleGenAI, Type } from "@google/genai";
import type { Quote } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generatePhilosophicalQuote = async (feeling: string): Promise<Quote> => {
    const systemInstruction = `You are a wise and empathetic philosopher. Your task is to provide a relevant and comforting philosophical quote based on the user's feeling. The quote must be from a known philosopher (e.g., Marcus Aurelius, Seneca, Epictetus, Nietzsche, Camus, Simone de Beauvoir, etc.). Return the quote and the author in a JSON format.`;

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: `My current feeling is: "${feeling}"`,
            config: {
                systemInstruction,
                responseMimeType: 'application/json',
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        quote: {
                            type: Type.STRING,
                            description: "The philosophical quote that is relevant to the user's feeling."
                        },
                        author: {
                            type: Type.STRING,
                            description: "The name of the philosopher who authored the quote."
                        }
                    },
                    required: ['quote', 'author']
                },
                temperature: 0.7,
            }
        });

        const jsonString = response.text.trim();
        if (!jsonString) {
            throw new Error("Received an empty response from the AI.");
        }

        const parsedJson = JSON.parse(jsonString);
        if (parsedJson.quote && parsedJson.author) {
            return parsedJson as Quote;
        } else {
            throw new Error("Invalid JSON structure received from the AI.");
        }

    } catch (e) {
        console.error("Error generating philosophical quote:", e);
        throw new Error("The philosopher is deep in thought. Please try again.");
    }
};
