import React, { useState } from 'react';
import GeneratorForm from './components/GeneratorForm';
import PagePreview from './components/PagePreview';
import Chatbot from './components/Chatbot';
import ChatIcon from './components/icons/ChatIcon';
import { generateColoringBookPages } from './services/geminiService';
import { createPdf } from './services/pdfService';

const App: React.FC = () => {
    const [theme, setTheme] = useState<string>('');
    const [name, setName] = useState<string>('');
    const [pages, setPages] = useState<string[]>([]);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);
    const [isChatOpen, setIsChatOpen] = useState<boolean>(false);

    const handleGenerate = async () => {
        setIsLoading(true);
        setError(null);
        setPages([]);
        try {
            const generatedPages = await generateColoringBookPages(theme, name);
            setPages(generatedPages);
        } catch (err) {
            console.error(err);
            setError('Oh no! Something went wrong while creating the pages. Please try a different theme.');
        } finally {
            setIsLoading(false);
        }
    };

    const handleDownload = () => {
        const fileName = `${name}_${theme}_coloring_book`.replace(/\s+/g, '_').toLowerCase();
        createPdf(pages, fileName);
    };

    return (
        <div className="min-h-screen bg-pink-50 text-gray-800">
            <div className="absolute top-0 left-0 w-full h-96 bg-gradient-to-br from-pink-200 via-purple-200 to-blue-200 opacity-30 z-0"></div>
            
            <main className="container mx-auto px-4 py-8 md:py-12 relative z-10">
                <header className="text-center mb-10">
                    <h1 className="text-4xl md:text-6xl font-bold text-pink-500 font-display tracking-wide">
                        My Little Coloring Book AI
                    </h1>
                    <p className="mt-4 text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
                        Bring your child's imagination to life! Enter a theme and name to create a personalized, printable coloring book in seconds.
                    </p>
                </header>

                <div className="max-w-2xl mx-auto">
                    <GeneratorForm 
                        theme={theme}
                        setTheme={setTheme}
                        name={name}
                        setName={setName}
                        onGenerate={handleGenerate}
                        isLoading={isLoading}
                    />
                    {error && <p className="mt-4 text-center text-red-500 bg-red-100 p-3 rounded-lg">{error}</p>}
                </div>
                
                <div className="mt-8">
                    <PagePreview 
                        pages={pages}
                        bookTitle={`${name}'s ${theme} Coloring Book`}
                        onDownload={handleDownload}
                        isLoading={isLoading}
                    />
                </div>
            </main>
            
            {!isChatOpen && (
                <button
                    onClick={() => setIsChatOpen(true)}
                    className="fixed bottom-4 right-4 sm:bottom-8 sm:right-8 bg-pink-500 text-white p-4 rounded-full shadow-lg hover:bg-pink-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-pink-500 transition-transform transform hover:scale-110 z-40"
                    aria-label="Open chat assistant"
                >
                    <ChatIcon />
                </button>
            )}
            
            <Chatbot isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />
        </div>
    );
};

export default App;
