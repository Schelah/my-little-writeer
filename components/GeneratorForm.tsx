import React from 'react';

interface GeneratorFormProps {
    theme: string;
    setTheme: (theme: string) => void;
    name: string;
    setName: (name: string) => void;
    onGenerate: () => void;
    isLoading: boolean;
}

const GeneratorForm: React.FC<GeneratorFormProps> = ({ theme, setTheme, name, setName, onGenerate, isLoading }) => {
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onGenerate();
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6 bg-white p-8 rounded-2xl shadow-lg border border-gray-100">
            <div>
                <label htmlFor="theme" className="block text-lg font-medium text-gray-700 font-display">
                    Coloring Book Theme
                </label>
                <div className="mt-2">
                    <input
                        type="text"
                        name="theme"
                        id="theme"
                        value={theme}
                        onChange={(e) => setTheme(e.target.value)}
                        className="block w-full rounded-md border-gray-300 shadow-sm focus:border-pink-500 focus:ring-pink-500 sm:text-sm p-3"
                        placeholder="e.g., Magical Unicorns in Space"
                        required
                        disabled={isLoading}
                    />
                </div>
            </div>
            <div>
                <label htmlFor="name" className="block text-lg font-medium text-gray-700 font-display">
                    Child's Name
                </label>
                <div className="mt-2">
                    <input
                        type="text"
                        name="name"
                        id="name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="block w-full rounded-md border-gray-300 shadow-sm focus:border-pink-500 focus:ring-pink-500 sm:text-sm p-3"
                        placeholder="e.g., Lily"
                        required
                        disabled={isLoading}
                    />
                </div>
            </div>
            <button
                type="submit"
                disabled={isLoading || !theme || !name}
                className="w-full flex justify-center py-4 px-4 border border-transparent rounded-full shadow-lg text-lg font-bold text-white bg-pink-500 hover:bg-pink-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-pink-500 disabled:bg-gray-300 disabled:cursor-not-allowed transition-transform transform hover:scale-105"
            >
                {isLoading ? 'Creating Magic...' : 'Generate Coloring Book'}
            </button>
        </form>
    );
};

export default GeneratorForm;
