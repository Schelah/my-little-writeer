import { Chat } from "@google/genai";

export interface Message {
  sender: 'user' | 'bot';
  text: string;
}

export interface ChatbotProps {
  isOpen: boolean;
  onClose: () => void;
}

export type ChatSession = Chat;
