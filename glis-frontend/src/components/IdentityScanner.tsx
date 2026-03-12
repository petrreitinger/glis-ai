import React, { useState, useRef } from 'react';
import { API_BASE_URL } from '../config/api';

export const IdentityScanner = ({ onUnlock }: { onUnlock: () => void }) => {
    const [files, setFiles] = useState<{ front?: File; profile?: File; angle?: File }>({});
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleFileChange = (type: 'front' | 'profile' | 'angle', file: File) => {
        setFiles(prev => ({ ...prev, [type]: file }));
    };

    // Odeslání 3 fotek obličeje na backend pro uzamčení identity // Send 3 face photos to backend for identity lock
    const handleSync = async () => {
        if (!files.front || !files.profile || !files.angle) {
            setError("Identity Fragment Missing. Upload all 3 scans.");
            return;
        }

        setLoading(true);
        setError(null);

        const formData = new FormData();
        formData.append('front', files.front);
        formData.append('profile', files.profile);
        formData.append('angle', files.angle);

        try {
            const response = await fetch(`${API_BASE_URL}/api/identity/sync`, {
                method: 'POST',
                body: formData,
            });

            if (response.ok) {
                const data = await response.json();
                if (data.status === 'LOCKED') {
                    onUnlock();
                } else {
                    setError("Identity Verification Failed.");
                }
            } else {
                setError("Sync error: " + response.status);
            }
        } catch (err) {
            setError("Connection to Neural Net failed.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex flex-col items-center space-y-6 md:space-y-8 w-full max-w-4xl">
            <h2 className="text-lg md:text-2xl font-mono text-electric-violet tracking-widest uppercase text-center">
                Identity Scanner
            </h2>
            {/* Mřížka 3 slotů pro fotky obličeje – na mobilu pod sebou // Grid of 3 face photo slots – stacked on mobile */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6 w-full">
                <ScannerSlot label="Slot A: Front Face" file={files.front} onChange={(f) => handleFileChange('front', f)} />
                <ScannerSlot label="Slot B: Profile View" file={files.profile} onChange={(f) => handleFileChange('profile', f)} />
                <ScannerSlot label="Slot C: 45° Angle" file={files.angle} onChange={(f) => handleFileChange('angle', f)} />
            </div>

            {error && (
                <div className="text-red-500 font-mono bg-red-900/20 px-3 md:px-4 py-2 border border-red-500 rounded text-xs md:text-sm text-center">
                    [ERROR]: {error}
                </div>
            )}

            <button
                onClick={handleSync}
                disabled={loading}
                className={`w-full sm:w-auto px-8 py-3 rounded-none font-bold tracking-widest text-base md:text-lg uppercase transition-all duration-300 ${loading ? 'bg-gray-800 text-gray-500' : 'bg-obsidian border border-electric-violet text-electric-violet hover:bg-electric-violet hover:text-white shadow-[0_0_15px_rgba(139,92,246,0.3)]'}`}
            >
                {loading ? 'Syncing...' : 'Sync Identity'}
            </button>
        </div>
    );
};

const ScannerSlot = ({ label, file, onChange }: { label: string; file?: File; onChange: (file: File) => void; }) => {
    const inputRef = useRef<HTMLInputElement>(null);

    const handleClick = () => inputRef.current?.click();

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) onChange(e.target.files[0]);
    };

    return (
        <div
            onClick={handleClick}
            className={`relative h-48 sm:h-64 border-2 rounded-lg flex flex-col items-center justify-center cursor-pointer overflow-hidden transition-all duration-300 group ${file ? 'border-electric-violet bg-gray-900/50' : 'border-gray-800 bg-gray-900/20 hover:border-gray-600'}`}
        >
            <input type="file" ref={inputRef} className="hidden" accept="image/*" onChange={handleChange} />

            {file ? (
                <>
                    <img src={URL.createObjectURL(file)} alt={label} className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity" />
                    <div className="absolute bottom-0 w-full bg-black/80 py-2 text-center text-xs text-electric-violet font-mono uppercase tracking-wider backdrop-blur-sm">[LOCKED]</div>
                </>
            ) : (
                <div className="text-center p-4">
                    <div className="text-4xl mb-4 text-gray-700 group-hover:text-electric-violet">+</div>
                    <div className="text-gray-500 font-mono text-sm uppercase tracking-wider group-hover:text-white">{label}</div>
                </div>
            )}

            {/* Rohové akcenty při hoveru // Corner accents on hover */}
            <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-electric-violet opacity-0 group-hover:opacity-100" />
            <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-electric-violet opacity-0 group-hover:opacity-100" />
            <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-electric-violet opacity-0 group-hover:opacity-100" />
            <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-electric-violet opacity-0 group-hover:opacity-100" />
        </div>
    );
};
