import React, { useState, useRef, useEffect } from 'react';
import type { ChatbotProps, Message, ChatSession } from '../types';
import { createChatSession, sendMessageToBot } from '../services/geminiService';
import CloseIcon from './icons/CloseIcon';
import SendIcon from './icons/SendIcon';

const Chatbot: React.FC<ChatbotProps> = ({ isOpen, onClose }) => {
    const [messages, setMessages] = useState<Message[]>([
        { sender: 'bot', text: 'Hi there! How can I help you create a fun coloring book today?' }
    ]);
    const [inputValue, setInputValue] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const chatSession = useRef<ChatSession | null>(null);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (isOpen && !chatSession.current) {
            chatSession.current = createChatSession();
        }
    }, [isOpen]);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    const handleSendMessage = async () => {
        if (!inputValue.trim() || isLoading) return;

        const userMessage: Message = { sender: 'user', text: inputValue };
        setMessages(prev => [...prev, userMessage]);
        setInputValue('');
        setIsLoading(true);

        try {
            if (chatSession.current) {
                const botResponseText = await sendMessageToBot(chatSession.current, userMessage.text);
                const botMessage: Message = { sender: 'bot', text: botResponseText };
                setMessages(prev => [...prev, botMessage]);
            }
        } catch (error) {
            console.error("Chatbot error:", error);
            const errorMessage: Message = { sender: 'bot', text: "Oops! Something went wrong. Please try again." };
            setMessages(prev => [...prev, errorMessage]);
        } finally {
            setIsLoading(false);
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed bottom-4 right-4 sm:bottom-8 sm:right-8 w-[calc(100%-2rem)] sm:w-96 h-[70vh] sm:h-[60vh] bg-white rounded-2xl shadow-2xl flex flex-col z-50 border-2 border-pink-200 animate-fade-in-up">
            <header className="flex items-center justify-between p-4 bg-pink-400 text-white rounded-t-xl">
                <h3 className="font-bold text-lg font-display">Coloring Assistant</h3>
                <button onClick={onClose} className="p-1 rounded-full hover:bg-pink-500">
                    <CloseIcon />
                </button>
            </header>

            <div className="flex-1 p-4 overflow-y-auto bg-pink-50">
                {messages.map((msg, index) => (
                    <div key={index} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'} mb-3`}>
                        <div className={`max-w-xs lg:max-w-md px-4 py-2 rounded-2xl ${msg.sender === 'user' ? 'bg-blue-400 text-white rounded-br-none' : 'bg-gray-200 text-gray-800 rounded-bl-none'}`}>
                            <p className="text-sm">{msg.text}</p>
                        </div>
                    </div>
                ))}
                {isLoading && (
                    <div className="flex justify-start mb-3">
                         <div className="bg-gray-200 text-gray-800 rounded-2xl rounded-bl-none px-4 py-2">
                             <div className="flex items-center space-x-1">
                                <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                                <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                                <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce"></div>
                            </div>
                         </div>
                    </div>
                )}
                <div ref={messagesEndRef} />
            </div>

            <div className="p-4 border-t border-gray-200 bg-white rounded-b-xl">
                <div className="flex items-center space-x-2">
                    <input
                        type="text"
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                        placeholder="Ask a question..."
                        className="flex-1 p-3 border border-gray-300 rounded-full focus:ring-pink-400 focus:border-pink-400"
                        disabled={isLoading}
                    />
                    <button onClick={handleSendMessage} disabled={isLoading || !inputValue.trim()} className="bg-pink-400 text-white p-3 rounded-full hover:bg-pink-500 disabled:bg-gray-300 transition-colors">
                        <SendIcon />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Chatbot;
