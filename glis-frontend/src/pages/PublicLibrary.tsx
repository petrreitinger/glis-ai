import { Globe } from 'lucide-react';

// Placeholder stránka pro komunitní knihovnu // Placeholder page for community library
const PublicLibrary = () => {
    return (
        <div className="min-h-[50vh] flex flex-col items-center justify-center text-gray-500 px-4 text-center">
            <Globe size={48} className="mb-4 opacity-50 md:w-16 md:h-16" />
            <h2 className="text-xl md:text-2xl font-bold mb-2">Public Library</h2>
            <p className="text-sm md:text-base">Explore stories from the community.</p>
        </div>
    );
};

export default PublicLibrary;
