import { useState } from 'react';
import { useReactMediaRecorder } from 'react-media-recorder';
import { Mic } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { API_BASE_URL } from '../config/api';

interface VoiceInputProps {
    onTranscript?: (text: string) => void;
}

// Nahrávání hlasu s vizuálním zpětným odezvy a odesláním na AI // Voice recording with visual feedback and AI submission
const VoiceInput: React.FC<VoiceInputProps> = ({ onTranscript }) => {
    const [mood, setMood] = useState<string | null>(null);
    const [isProcessing, setIsProcessing] = useState(false);

    const { status, startRecording, stopRecording } = useReactMediaRecorder({
        audio: true,
        onStop: async (_blobUrl, blob) => {
            if (blob) await handleStop(blob);
        }
    });

    // Odeslání nahrávky na backend pro přepis a analýzu nálady // Send recording to backend for transcription and mood analysis
    const handleStop = async (blob: Blob) => {
        setIsProcessing(true);
        setMood(null);

        const formData = new FormData();
        formData.append('file', blob, 'voice_entry.wav');

        try {
            const response = await fetch(`${API_BASE_URL}/api/voice/process`, {
                method: 'POST',
                body: formData,
            });

            if (response.ok) {
                const data = await response.json();
                setMood(data.mood);
                if (data.transcript && onTranscript) onTranscript(data.transcript);
            }
        } catch (error) {
            console.error("Error sending voice data:", error);
        } finally {
            setIsProcessing(false);
        }
    };

    const isRecording = status === "recording";

    return (
        <div className="flex flex-col items-center justify-center space-y-6">
            <div className="relative">
                {/* Animovaný kroužek při zpracování // Animated ring during processing */}
                <AnimatePresence>
                    {isProcessing && (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1.2, rotate: 360 }}
                            exit={{ opacity: 0, scale: 0.8 }}
                            transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                            className="absolute inset-0 rounded-full border-4 border-t-electric-violet border-r-electric-violet/50 border-b-transparent border-l-transparent w-24 h-24 -m-2 pointer-events-none"
                        />
                    )}
                </AnimatePresence>

                {/* Pulzující efekt při nahrávání // Pulsing effect during recording */}
                <AnimatePresence>
                    {isRecording && (
                        <motion.div
                            initial={{ scale: 1, opacity: 0.5 }}
                            animate={{ scale: 1.5, opacity: 0 }}
                            transition={{ repeat: Infinity, duration: 1.5 }}
                            className="absolute inset-0 bg-red-500 rounded-full -z-10"
                        />
                    )}
                </AnimatePresence>

                <button
                    onClick={isRecording ? stopRecording : startRecording}
                    disabled={isProcessing}
                    className={`w-20 h-20 rounded-full flex items-center justify-center transition-all duration-300
                        ${isRecording ? 'bg-red-500 text-white shadow-[0_0_20px_rgba(239,68,68,0.5)]' : ''}
                        ${!isRecording && !isProcessing ? 'bg-white text-black hover:scale-105 active:scale-95' : ''}
                        ${isProcessing ? 'bg-gray-800 text-gray-500 cursor-not-allowed' : ''}
                    `}
                >
                    <Mic className={`w-8 h-8 ${isRecording ? 'animate-pulse' : ''}`} />
                </button>
            </div>

            <div className="h-8 text-center">
                <AnimatePresence mode="wait">
                    {isRecording && (
                        <motion.p key="recording" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="text-red-400 font-medium tracking-wide">
                            LISTENING...
                        </motion.p>
                    )}
                    {isProcessing && (
                        <motion.p key="processing" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="text-electric-violet font-medium tracking-wide animate-pulse">
                            PROCESSING VIBE...
                        </motion.p>
                    )}
                    {mood && (
                        <motion.div key="mood" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="bg-gray-900/50 px-6 py-2 rounded-full border border-white/10 backdrop-blur-md">
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-electric-violet to-signal-green font-bold text-lg">{mood}</span>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
};

export default VoiceInput;
