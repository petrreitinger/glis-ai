import { useState, useEffect, useRef } from 'react';
import StyleSelector from '../components/StyleSelector';
import { Sparkles, Clapperboard, Loader } from 'lucide-react';
import SockJS from 'sockjs-client';
import { Client } from '@stomp/stompjs';
import { API_BASE_URL } from '../config/api';

const StoryStudio = () => {
    const [selectedStyleId, setSelectedStyleId] = useState<string | null>(null);
    const [text, setText] = useState('');
    const [isGenerating, setIsGenerating] = useState(false);
    const [result, setResult] = useState<any>(null);
    const [videoUrl, setVideoUrl] = useState<string | null>(null);
    const [statusMessage, setStatusMessage] = useState<string>('');
    const [activeTaskId, setActiveTaskId] = useState<string | null>(null);
    const [selectedDurationId, setSelectedDurationId] = useState('master');

    const DURATION_OPTIONS = [
        { id: 'draft', label: '5s (Draft - Kling 1.0)', duration: 5, model: 'kling-v1', mode: 'std', enableAudio: false },
        { id: 'master', label: '10s (High - Kling 2.6)', duration: 10, model: 'kling-v2-6', mode: 'pro', enableAudio: true },
        { id: 'cinematic', label: '30s (Max - Kling 2.6)', duration: 30, model: 'kling-v2-6', mode: 'pro', enableAudio: true },
    ];

    const currentDuration = DURATION_OPTIONS.find(d => d.id === selectedDurationId) || DURATION_OPTIONS[1];
    const stompClientRef = useRef<Client | null>(null);

    // WebSocket připojení pro real-time notifikace o stavu videa // WebSocket connection for real-time video status notifications
    useEffect(() => {
        const client = new Client({
            webSocketFactory: () => new SockJS(`${API_BASE_URL}/ws-glis`),
            onConnect: () => {
                client.subscribe('/topic/video-status', (message) => {
                    const task = JSON.parse(message.body);
                    if (task.status === 'SUCCEEDED' || task.status === 'COMPLETED') {
                        setVideoUrl(task.videoUrl);
                        setIsGenerating(false);
                        setStatusMessage('Scene generated successfully!');
                    } else if (task.status === 'FAILED') {
                        setIsGenerating(false);
                        setStatusMessage('Generation failed.');
                    }
                });
            },
        });

        client.activate();
        stompClientRef.current = client;
        return () => { if (client) client.deactivate(); };
    }, []);

    // Záložní polling pokud WebSocket selže // Fallback polling if WebSocket fails
    useEffect(() => {
        if (!isGenerating || !activeTaskId) return;
        const interval = setInterval(() => {
            fetch(`${API_BASE_URL}/api/kling/tasks`)
                .then(res => res.json())
                .then(tasks => {
                    const task = tasks.find((t: any) => t.id === activeTaskId);
                    if (task && (task.status === 'SUCCEEDED' || task.status === 'COMPLETED')) {
                        setVideoUrl(task.videoUrl);
                        setIsGenerating(false);
                        setStatusMessage('Scene generated successfully!');
                    } else if (task && task.status === 'FAILED') {
                        setIsGenerating(false);
                        setStatusMessage('Generation failed.');
                    }
                })
                .catch(() => {});
        }, 5000);
        return () => clearInterval(interval);
    }, [isGenerating, activeTaskId]);

    const handleGenerate = async () => {
        if (!selectedStyleId || !text) return;

        setIsGenerating(true);
        setVideoUrl(null);
        setResult(null);
        setStatusMessage('Directing scene...');

        let visualPrompt = text;
        let stylePrompt = "";

        // Krok 1: AI režisér vytvoří vizuální prompt // Step 1: AI director creates visual prompt
        try {
            const formData = new FormData();
            formData.append('text', text);
            formData.append('styleId', selectedStyleId);

            const res = await fetch(`${API_BASE_URL}/api/v1/input`, { method: 'POST', body: formData });
            if (res.ok) {
                const data = await res.json();
                setResult(data);
                visualPrompt = data.visual_prompt;
                stylePrompt = data.style_prompt;
            }
        } catch (error) {
            setResult({ visual_prompt: text, negative_prompt: "Standard negative prompt (Fallback)" });
        }

        // Krok 2: Odeslání do Kling AI pro generování videa // Step 2: Send to Kling AI for video generation
        try {
            setStatusMessage('Sending to production (Kling AI)...');
            const klingRes = await fetch(`${API_BASE_URL}/api/kling/story`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    prompt: visualPrompt,
                    style: stylePrompt || "",
                    duration: currentDuration.duration,
                    model: currentDuration.model,
                    mode: (currentDuration as any).mode,
                    enableAudio: (currentDuration as any).enableAudio,
                }),
            });

            if (!klingRes.ok) throw new Error("Kling API returned " + klingRes.status);
            const klingData = await klingRes.json();
            if (klingData.taskId) {
                setActiveTaskId(klingData.taskId);
                setStatusMessage('Production in progress... This may take a few minutes.');
            } else {
                throw new Error("Failed to start video task");
            }
        } catch (error) {
            setIsGenerating(false);
            setStatusMessage('Error during generation.');
        }
    };

    return (
        <div className="flex flex-col max-w-6xl mx-auto gap-4 md:gap-6 pb-8 md:pb-12">
            <header>
                <h2 className="text-2xl md:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-electric-violet to-signal-green flex items-center gap-2 md:gap-3">
                    <Clapperboard className="text-electric-violet shrink-0" size={24} />
                    Story Studio
                </h2>
                <p className="text-gray-400 mt-1 text-sm md:text-base">Direct your scene with AI precision</p>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6 flex-1 min-h-0">
                {/* Vstupní sekce: text + styl + délka // Input section: text + style + duration */}
                <div className="lg:col-span-2 flex flex-col gap-4 md:gap-6">
                    <div className="flex-1 bg-white/5 rounded-2xl p-4 md:p-6 border border-white/5 shadow-2xl backdrop-blur-sm flex flex-col">
                        <textarea
                            className="w-full h-full min-h-[160px] md:min-h-[200px] bg-transparent text-base md:text-lg text-gray-200 focus:outline-none resize-none placeholder-gray-600 font-serif leading-relaxed"
                            placeholder="Describe the scene or paste your diary entry..."
                            value={text}
                            onChange={(e) => setText(e.target.value)}
                            spellCheck={false}
                        />
                        {/* Ovládací panel: styl, délka, tlačítko – na mobilu pod sebou // Controls: style, duration, button – stacked on mobile */}
                        <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-3 pt-4 border-t border-white/5 mt-4">
                            <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center w-full lg:w-2/3">
                                <div className="flex-1 min-w-0">
                                    <StyleSelector selectedStyleId={selectedStyleId} onSelect={setSelectedStyleId} />
                                </div>
                                <select
                                    value={selectedDurationId}
                                    onChange={(e) => setSelectedDurationId(e.target.value)}
                                    className="w-full sm:w-auto bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-sm text-gray-300 focus:outline-none focus:border-electric-violet/50 cursor-pointer"
                                >
                                    {DURATION_OPTIONS.map(opt => (
                                        <option key={opt.id} value={opt.id} className="bg-gray-900">{opt.label}</option>
                                    ))}
                                </select>
                            </div>
                            <button
                                onClick={handleGenerate}
                                disabled={!selectedStyleId || !text || isGenerating}
                                className={`w-full lg:w-auto px-6 lg:px-8 py-3 lg:py-2 rounded-full font-bold flex items-center justify-center gap-2 transition-all whitespace-nowrap ${!selectedStyleId || !text || isGenerating
                                    ? 'bg-gray-700 text-gray-400 cursor-not-allowed'
                                    : 'bg-gradient-to-r from-electric-violet to-purple-600 text-white hover:scale-105 shadow-[0_0_20px_rgba(124,58,237,0.4)]'
                                }`}
                            >
                                <Sparkles size={18} />
                                {isGenerating ? 'Directing...' : 'Generate Scene'}
                            </button>
                        </div>
                    </div>
                </div>

                {/* Monitor režiséra: výstup videa a promptů // Director's monitor: video and prompt output */}
                <div className="bg-black/40 rounded-2xl border border-white/10 p-4 md:p-6 flex flex-col overflow-hidden min-h-[200px]">
                    <h3 className="text-white/70 uppercase text-xs font-bold tracking-wider mb-4">Director's Monitor</h3>

                    {videoUrl ? (
                        <div className="flex-1 flex flex-col items-center justify-center">
                            <div className="relative w-full aspect-video bg-black rounded-lg overflow-hidden border border-white/10 shadow-lg">
                                <video src={videoUrl} className="w-full h-full object-cover" controls autoPlay loop />
                            </div>
                            <p className="mt-4 text-signal-green text-sm flex items-center gap-2">
                                <Sparkles size={14} /> Scene Generated Successfully
                            </p>
                        </div>
                    ) : (
                        <div className="flex-1 flex flex-col">
                            {isGenerating && (
                                <div className="flex-1 flex flex-col items-center justify-center text-center p-4 md:p-8 animate-pulse text-electric-violet">
                                    <Loader className="animate-spin mb-4" size={32} />
                                    <p className="text-sm font-medium">{statusMessage}</p>
                                </div>
                            )}
                            {!isGenerating && result && (
                                <div className="flex-1 overflow-y-auto space-y-4 md:space-y-6">
                                    <div className="bg-white/5 p-3 md:p-4 rounded-xl border border-white/5">
                                        <label className="text-signal-green text-xs font-bold uppercase block mb-2">Visual Prompt</label>
                                        <p className="text-gray-300 leading-relaxed text-sm">{result.visual_prompt}</p>
                                    </div>
                                    <div className="bg-white/5 p-3 md:p-4 rounded-xl border border-white/5">
                                        <label className="text-red-400 text-xs font-bold uppercase block mb-2">Negative Prompt</label>
                                        <p className="text-gray-400 text-sm">{result.negative_prompt || "Standard negative prompt"}</p>
                                    </div>
                                </div>
                            )}
                            {!isGenerating && !result && (
                                <div className="flex-1 flex flex-col items-center justify-center text-gray-600 text-center p-4 md:p-8">
                                    <Clapperboard size={48} className="mb-4 opacity-20" />
                                    <p className="text-sm">Select a style and input your story to generate a director's prompt and video.</p>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default StoryStudio;
