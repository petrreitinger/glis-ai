import { Sparkles } from 'lucide-react';

// Placeholder stránka pro budoucí členský systém // Placeholder page for future membership system
const Membership = () => {
    return (
        <div className="min-h-[50vh] flex flex-col items-center justify-center text-yellow-500/50 px-4 text-center">
            <Sparkles size={48} className="mb-4 md:w-16 md:h-16" />
            <h2 className="text-xl md:text-2xl font-bold mb-2 text-yellow-500">Membership</h2>
            <p className="text-yellow-500/80 text-sm md:text-base">Upgrade to unlock premium features.</p>
        </div>
    );
};

export default Membership;
