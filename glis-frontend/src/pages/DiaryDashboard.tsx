import { useState } from 'react';
import VoiceInput from '../components/VoiceInput';
import StyleSelector from '../components/StyleSelector';
import { PenLine, Mic, Sparkles } from 'lucide-react';
import { API_BASE_URL } from '../config/api';

// Deníková stránka: hlasový nebo textový vstup + generování scény // Diary page: voice or text input + scene generation
const DiaryDashboard = () => {
    const [inputMode, setInputMode] = useState<'voice' | 'text'>('text');
    const [selectedStyleId, setSelectedStyleId] = useState<string | null>(null);
    const [textContent, setTextContent] = useState('');
    const [isGenerating, setIsGenerating] = useState(false);
    const [directorResult, setDirectorResult] = useState<any>(null);

    const handleGenerate = async () => {
        if (!selectedStyleId || !textContent) return;
        setIsGenerating(true);
        try {
            const formData = new FormData();
            formData.append('text', textContent);
            formData.append('styleId', selectedStyleId);
            const res = await fetch(`${API_BASE_URL}/api/v1/input`, { method: 'POST', body: formData });
            const data = await res.json();
            setDirectorResult(data);
        } catch (_error) {
        } finally {
            setIsGenerating(false);
        }
    };

    // Společné tlačítko pro generování scény // Shared generate scene button
    const GenerateButton = () => (
        <button
            onClick={handleGenerate}
            disabled={!selectedStyleId || !textContent || isGenerating}
            className={`w-full lg:w-auto px-6 py-3 lg:py-2 rounded-full font-bold flex items-center justify-center gap-2 transition-all ${!selectedStyleId || !textContent || isGenerating
                ? 'bg-gray-700 text-gray-400 cursor-not-allowed'
                : 'bg-gradient-to-r from-electric-violet to-purple-600 text-white hover:scale-105 shadow-[0_0_20px_rgba(124,58,237,0.4)]'
            }`}
        >
            <Sparkles size={18} />
            {isGenerating ? 'Directing...' : 'Generate Scene'}
        </button>
    );

    return (
        <div className="flex flex-col gap-4 md:gap-6 max-w-5xl mx-auto pb-8 md:pb-12">
            <div className="bg-white/5 rounded-2xl md:rounded-3xl p-4 md:p-8 border border-white/5 flex flex-col relative overflow-hidden">
                {/* Hlavička: nadpis + přepínač – na mobilu pod sebou // Header: title + toggle – stacked on mobile */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6 md:mb-8 z-10">
                    <h2 className="text-2xl md:text-3xl font-bold">How was your day?</h2>
                    {/* Přepínač hlas/text // Voice/text toggle */}
                    <div className="flex bg-black/40 rounded-full p-1 border border-white/10 self-start sm:self-auto">
                        <button onClick={() => setInputMode('voice')} className={`px-3 md:px-4 py-2 rounded-full flex items-center gap-2 transition-all text-sm md:text-base ${inputMode === 'voice' ? 'bg-electric-violet text-white' : 'text-gray-400 hover:text-white'}`}>
                            <Mic size={16} /> Voice
                        </button>
                        <button onClick={() => setInputMode('text')} className={`px-3 md:px-4 py-2 rounded-full flex items-center gap-2 transition-all text-sm md:text-base ${inputMode === 'text' ? 'bg-electric-violet text-white' : 'text-gray-400 hover:text-white'}`}>
                            <PenLine size={16} /> Text
                        </button>
                    </div>
                </div>

                <div className="flex-1 flex flex-col items-center justify-center z-10 w-full gap-6 md:gap-8">
                    {inputMode === 'voice' ? (
                        <div className="w-full h-full flex flex-col gap-4">
                            <div className="flex-1 flex flex-col items-center justify-center">
                                <VoiceInput onTranscript={setTextContent} />
                            </div>
                            {/* Ovládání: styl + tlačítko – na mobilu pod sebou // Controls: style + button – stacked on mobile */}
                            <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-3 w-full">
                                <div className="w-full lg:w-1/2"><StyleSelector selectedStyleId={selectedStyleId} onSelect={setSelectedStyleId} /></div>
                                <GenerateButton />
                            </div>
                        </div>
                    ) : (
                        <div className="w-full h-full flex flex-col gap-4">
                            <textarea
                                className="w-full flex-1 min-h-[140px] md:min-h-[180px] bg-black/20 rounded-xl p-4 md:p-6 text-base md:text-lg focus:outline-none focus:ring-1 focus:ring-electric-violet/50 resize-none font-serif leading-relaxed text-gray-200"
                                placeholder="Write about your day..."
                                value={textContent}
                                onChange={(e) => setTextContent(e.target.value)}
                            />
                            {/* Ovládání: styl + tlačítko – na mobilu pod sebou // Controls: style + button – stacked on mobile */}
                            <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-3">
                                <div className="w-full lg:w-1/2"><StyleSelector selectedStyleId={selectedStyleId} onSelect={setSelectedStyleId} /></div>
                                <GenerateButton />
                            </div>
                        </div>
                    )}

                    {directorResult && (
                        <div className="w-full bg-black/40 rounded-xl border border-white/10 p-4 md:p-6">
                            <h3 className="text-signal-green text-xs font-bold uppercase mb-2">Director's Vision</h3>
                            <p className="text-gray-300 italic text-sm md:text-base">"{directorResult.visual_prompt}"</p>
                        </div>
                    )}
                </div>

                <div className="absolute top-0 right-0 w-64 md:w-96 h-64 md:h-96 bg-electric-violet/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
            </div>

            {/* Týdenní rekapitulace // Weekly recap */}
            <div className="h-auto bg-white/5 rounded-2xl md:rounded-3xl p-4 md:p-8 border border-white/5">
                <div className="flex justify-between items-end mb-4">
                    <h3 className="text-lg md:text-xl font-medium text-gray-200">Weekly Recap</h3>
                    <span className="text-signal-green font-bold text-sm md:text-base">3/7 Days Logged</span>
                </div>
                <div className="w-full bg-gray-800/50 h-3 md:h-4 rounded-full overflow-hidden">
                    <div className="bg-gradient-to-r from-electric-violet to-signal-green h-full rounded-full transition-all duration-1000 ease-out" style={{ width: '42%' }} />
                </div>
                <div className="mt-3 md:mt-4 flex justify-between text-xs md:text-sm text-gray-500">
                    <span>Mon</span><span>Tue</span><span className="text-white">Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
                </div>
            </div>
        </div>
    );
};

export default DiaryDashboard;
