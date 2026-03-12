import React, { useEffect, useState } from 'react';
import { ChevronDown, Coffee, Laugh, Tv, Smile, Ghost, Film, Hash, Sparkles } from 'lucide-react';
import { API_BASE_URL } from '../config/api';

interface Style {
    id: string;
    name: string;
    prompt: string;
}

interface StyleSelectorProps {
    selectedStyleId: string | null;
    onSelect: (id: string) => void;
}

// Výchozí styly pokud backend neodpovídá // Default styles if backend is unavailable
const FALLBACK_STYLES: Style[] = [
    { id: 'lofi', name: 'Lo-Fi Chill', prompt: 'lo-fi aesthetic, warm tones, cozy atmosphere' },
    { id: 'caricature', name: 'Caricature', prompt: 'exaggerated cartoon style, bold outlines' },
    { id: '90s-anime', name: '90s Anime', prompt: '90s anime style, cel-shaded, vibrant colors' },
    { id: 'kids-animation', name: 'Kids Animation', prompt: 'friendly cartoon style, bright and playful' },
    { id: 'creepy-pasta', name: 'Creepy Pasta', prompt: 'dark horror atmosphere, unsettling mood' },
    { id: 'cinematic-realism', name: 'Cinematic Realism', prompt: 'photorealistic cinematic look, dramatic lighting' },
];

// Rozbalovací menu pro výběr vizuálního stylu z backendu // Dropdown menu for selecting visual style from backend
const StyleSelector: React.FC<StyleSelectorProps> = ({ selectedStyleId, onSelect }) => {
    const [styles, setStyles] = useState<Style[]>(FALLBACK_STYLES);
    const [isOpen, setIsOpen] = useState(false);

    // Načtení stylů z API, při selhání zachová fallback // Fetch styles from API, keeps fallback on failure
    useEffect(() => {
        fetch(`${API_BASE_URL}/api/styles`)
            .then(res => {
                if (!res.ok) throw new Error(`HTTP ${res.status}`);
                return res.json();
            })
            .then(data => {
                if (Array.isArray(data) && data.length > 0) setStyles(data);
            })
            .catch(() => {});
    }, []);

    const getStyleIcon = (id: string) => {
        switch (id) {
            case 'lofi': return <Coffee size={18} />;
            case 'caricature': return <Laugh size={18} />;
            case '90s-anime': return <Tv size={18} />;
            case 'kids-animation': return <Smile size={18} />;
            case 'creepy-pasta': return <Ghost size={18} />;
            case 'cinematic-realism': return <Film size={18} />;
            default: return <Hash size={18} />;
        }
    };

    const selectedStyle = styles.find(s => s.id === selectedStyleId);

    return (
        <div className="w-full relative min-w-[200px]">
            <button
                onClick={() => styles.length && setIsOpen(!isOpen)}
                disabled={!styles.length}
                className="w-full bg-black/20 border border-white/10 rounded-full py-2 px-4 flex items-center justify-between hover:bg-white/5 transition-all text-left group"
            >
                <div className="flex items-center gap-3">
                    {selectedStyle ? (
                        <>
                            <span className="text-electric-violet group-hover:scale-110 transition-transform">{getStyleIcon(selectedStyle.id)}</span>
                            <span className="font-bold text-white text-sm">{selectedStyle.name}</span>
                        </>
                    ) : (
                        <>
                            <Sparkles size={16} className="text-gray-500" />
                            <span className="text-gray-400 text-sm">Director's Style...</span>
                        </>
                    )}
                </div>
                <ChevronDown size={16} className={`text-white/50 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
            </button>

            {isOpen && (
                <div className="absolute top-full left-0 mt-2 w-64 bg-black/90 backdrop-blur-xl border border-white/10 rounded-xl overflow-hidden z-50 shadow-2xl">
                    <div className="max-h-64 overflow-y-auto">
                        <div className="p-2 sticky top-0 bg-black/90 border-b border-white/10 text-xs font-bold text-gray-500 uppercase tracking-wider backdrop-blur-md">
                            Select Aesthetic
                        </div>
                        {styles.map(style => (
                            <button
                                key={style.id}
                                onClick={() => { onSelect(style.id); setIsOpen(false); }}
                                className={`w-full p-3 flex items-center gap-3 hover:bg-white/10 transition-colors text-left border-b border-white/5 last:border-0 ${selectedStyleId === style.id ? 'bg-electric-violet/10' : ''}`}
                            >
                                <span className={selectedStyleId === style.id ? 'text-electric-violet' : 'text-gray-400'}>
                                    {getStyleIcon(style.id)}
                                </span>
                                <span className={`font-medium text-sm ${selectedStyleId === style.id ? 'text-white' : 'text-gray-300'}`}>
                                    {style.name}
                                </span>
                            </button>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

export default StyleSelector;
