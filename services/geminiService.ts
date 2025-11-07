import { GoogleGenAI, Chat } from "@google/genai";
import type { ChatSession } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  // In a real app, you might want to handle this more gracefully.
  // For this context, we assume the key is present.
  console.warn("API_KEY environment variable is not set. The app will not function correctly.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY! });

const generateImage = async (prompt: string): Promise<string> => {
    const response = await ai.models.generateImages({
        model: 'imagen-4.0-generate-001',
        prompt: prompt,
        config: {
            numberOfImages: 1,
            outputMimeType: 'image/jpeg',
            aspectRatio: '3:4', 
        },
    });

    if (response.generatedImages && response.generatedImages.length > 0) {
        const base64ImageBytes = response.generatedImages[0].image.imageBytes;
        return `data:image/jpeg;base64,${base64ImageBytes}`;
    }
    throw new Error('Image generation failed to produce an image.');
};

export const generateColoringBookPages = async (theme: string, name: string): Promise<string[]> => {
    const prompts = [
        `coloring book cover page, for a child named '${name}', about '${theme}'. Thick black outlines, no colors, simple and cute. The name '${name}' should be written in large, fun, blocky letters that can be colored in.`,
        `simple coloring book page for a child, thick black outlines, no colors, cute and fun, related to the theme: '${theme}'. A happy character from the theme.`,
        `simple coloring book page for a child, thick black outlines, no colors, cute and fun, related to the theme: '${theme}'. A group of items from the theme.`,
        `simple coloring book page for a child, thick black outlines, no colors, cute and fun, related to the theme: '${theme}'. A scenic view from the theme's world.`,
        `simple coloring book page for a child, thick black outlines, no colors, cute and fun, related to the theme: '${theme}'. A playful character doing an activity related to the theme.`,
        `simple coloring book page for a child, thick black outlines, no colors, cute and fun, related to the theme: '${theme}'. A pattern of objects from the theme.`,
    ];

    const imagePromises = prompts.map(prompt => generateImage(prompt));
    const images = await Promise.all(imagePromises);
    return images;
};

export const createChatSession = (): ChatSession => {
    const chat: Chat = ai.chats.create({
        model: 'gemini-2.5-flash',
        config: {
            systemInstruction: 'You are a friendly and cheerful chatbot helping users create children\'s coloring books. Keep your answers short and fun!',
        },
    });
    return chat;
};

export const sendMessageToBot = async (chat: ChatSession, message: string): Promise<string> => {
    const response = await chat.sendMessage({ message });
    return response.text;
};
