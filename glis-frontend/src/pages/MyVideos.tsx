import { useEffect, useState } from 'react';
import { Film, Calendar, AlertCircle } from 'lucide-react';
import { API_BASE_URL } from '../config/api';

interface Task {
    id: string;
    prompt: string;
    videoUrl: string | null;
    status: string;
    createdAt: string;
}

// Galerie vygenerovaných videí s indikátorem stavu // Gallery of generated videos with status indicator
const MyVideos = () => {
    const [tasks, setTasks] = useState<Task[]>([]);
    const [loading, setLoading] = useState(true);

    // Načtení seznamu úloh z backendu // Fetch task list from backend
    useEffect(() => {
        fetch(`${API_BASE_URL}/api/kling/tasks`)
            .then(res => res.json())
            .then(data => { setTasks(data); setLoading(false); })
            .catch(() => setLoading(false));
    }, []);

    if (loading) return <div className="min-h-[50vh] flex items-center justify-center text-gray-500">Loading library...</div>;

    if (tasks.length === 0) {
        return (
            <div className="min-h-[50vh] flex flex-col items-center justify-center text-gray-500 px-4 text-center">
                <Film size={48} className="mb-4 opacity-50 md:w-16 md:h-16" />
                <h2 className="text-xl md:text-2xl font-bold mb-2">My Videos</h2>
                <p className="text-sm md:text-base">No videos generated yet. Go to Story Studio to create one!</p>
            </div>
        );
    }

    return (
        <div className="pb-8">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-6 md:mb-8 flex items-center gap-2 md:gap-3">
                <Film className="text-electric-violet shrink-0" size={24} /> My Videos
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
                {tasks.map(task => (
                    <div key={task.id} className="bg-white/5 rounded-xl border border-white/10 overflow-hidden hover:border-electric-violet/50 transition-colors group">
                        <div className="aspect-video bg-black relative">
                            {task.videoUrl ? (
                                <video src={task.videoUrl} className="w-full h-full object-cover" controls />
                            ) : (
                                <div className="w-full h-full flex flex-col items-center justify-center text-gray-500 bg-gray-900/50">
                                    {task.status === 'FAILED' ? (
                                        <><AlertCircle className="mb-2 text-red-500" /><span className="text-red-400 text-sm">Generation Failed</span></>
                                    ) : (
                                        <><div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-electric-violet mb-2" /><span className="text-xs uppercase tracking-wider">{task.status}</span></>
                                    )}
                                </div>
                            )}
                        </div>
                        <div className="p-3 md:p-4">
                            <p className="text-gray-300 text-sm line-clamp-2 mb-2 font-medium" title={task.prompt}>{task.prompt}</p>
                            <div className="flex justify-between items-center text-xs text-gray-500">
                                <span className="flex items-center gap-1">
                                    <Calendar size={12} />
                                    {Array.isArray(task.createdAt)
                                        ? new Date((task.createdAt as any)[0], (task.createdAt as any)[1] - 1, (task.createdAt as any)[2]).toLocaleDateString()
                                        : "Recent"}
                                </span>
                                <span className={`px-2 py-0.5 rounded-full ${task.status === 'SUCCEEDED' || task.status === 'COMPLETED' ? 'bg-green-500/20 text-green-400' : task.status === 'FAILED' ? 'bg-red-500/20 text-red-400' : 'bg-yellow-500/20 text-yellow-400'}`}>
                                    {task.status}
                                </span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default MyVideos;
