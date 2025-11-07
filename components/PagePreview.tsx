import React from 'react';

interface PagePreviewProps {
    pages: string[];
    bookTitle: string;
    onDownload: () => void;
    isLoading: boolean;
}

const PagePreview: React.FC<PagePreviewProps> = ({ pages, bookTitle, onDownload, isLoading }) => {
    if (isLoading) {
        return (
            <div className="text-center p-8 bg-white/70 backdrop-blur-sm rounded-2xl shadow-lg mt-12">
                <h2 className="text-2xl font-bold font-display text-pink-500 mb-4">Crafting your masterpiece!</h2>
                <p className="text-gray-600 mb-6">Our little art robots are drawing as fast as they can...</p>
                <div className="flex justify-center items-center">
                    <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-pink-400"></div>
                </div>
            </div>
        );
    }

    if (pages.length === 0) {
        return null;
    }

    return (
        <div className="mt-12">
            <h2 className="text-3xl font-bold text-center text-gray-800 font-display mb-8">Your Coloring Book is Ready!</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {pages.map((page, index) => (
                    <div key={index} className="bg-white p-4 rounded-2xl shadow-lg border border-gray-200 transform hover:scale-105 hover:shadow-2xl transition-all duration-300">
                        <p className="text-center font-bold font-display mb-2 text-gray-600">{index === 0 ? 'Cover Page' : `Page ${index}`}</p>
                        <img src={page} alt={`Coloring page ${index}`} className="w-full h-auto rounded-lg object-contain bg-gray-50" />
                    </div>
                ))}
            </div>
            <div className="mt-12 text-center">
                <button
                    onClick={onDownload}
                    className="inline-flex items-center py-4 px-12 border border-transparent rounded-full shadow-lg text-xl font-bold text-white bg-green-500 hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transition-transform transform hover:scale-105"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                    </svg>
                    Download as PDF
                </button>
            </div>
        </div>
    );
};

export default PagePreview;
