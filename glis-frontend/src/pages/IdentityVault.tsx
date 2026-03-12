import { IdentityScanner } from '../components/IdentityScanner';

// Správa identity uživatele: nahrání fotek obličeje pro AI referenci // User identity management: upload face photos for AI reference
const IdentityVault = () => {
    return (
        <div className="flex flex-col items-center py-4 md:py-8 max-w-6xl mx-auto">
            <div className="mb-6 md:mb-8 text-center">
                <h2 className="text-2xl md:text-3xl font-bold font-mono tracking-wider text-white mb-2">THE VAULT</h2>
                <p className="text-gray-500 font-mono text-xs md:text-sm uppercase">Identity Management System v1.0</p>
            </div>
            <IdentityScanner onUnlock={() => alert("Identity Synced Successfully")} />
        </div>
    );
};

export default IdentityVault;
