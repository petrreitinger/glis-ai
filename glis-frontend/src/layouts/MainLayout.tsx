import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Menu } from 'lucide-react';
import Sidebar from '../components/Sidebar';

// Hlavní layout: mobilní horní lišta + sidebar + obsah stránky // Main layout: mobile top bar + sidebar + page content
const MainLayout = () => {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

    return (
        <div className="flex min-h-screen bg-onyx text-white">
            <Sidebar
                isOpen={sidebarOpen}
                setIsOpen={setSidebarOpen}
                isCollapsed={sidebarCollapsed}
                setIsCollapsed={setSidebarCollapsed}
            />

            <div className="flex-1 flex flex-col min-w-0">
                {/* Mobilní horní lišta s hamburger menu // Mobile top bar with hamburger menu */}
                <header className="md:hidden flex items-center gap-3 p-4 border-b border-white/5 bg-onyx">
                    <button
                        onClick={() => setSidebarOpen(true)}
                        className="p-2 hover:bg-white/5 rounded-lg text-gray-400 hover:text-white transition-colors"
                    >
                        <Menu size={24} />
                    </button>
                    <h1 className="text-xl font-bold bg-gradient-to-r from-electric-violet to-signal-green bg-clip-text text-transparent">
                        GLIS
                    </h1>
                </header>

                <main className="flex-1 overflow-y-auto">
                    <div className="p-4 md:p-8 max-w-7xl mx-auto h-full">
                        <Outlet />
                    </div>
                </main>
            </div>
        </div>
    );
};

export default MainLayout;
