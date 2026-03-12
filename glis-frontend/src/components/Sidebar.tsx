import { NavLink } from 'react-router-dom';
import { PenTool, Book, ScanFace, Film, Globe, Sparkles, ChevronLeft, ChevronRight, LogOut, X } from 'lucide-react';

interface SidebarProps {
    isOpen: boolean;
    setIsOpen: (open: boolean) => void;
    isCollapsed: boolean;
    setIsCollapsed: (collapsed: boolean) => void;
}

// Postranní navigace – mobilní overlay + desktopové sbalení // Sidebar navigation – mobile overlay + desktop collapse
const Sidebar = ({ isOpen, setIsOpen, isCollapsed, setIsCollapsed }: SidebarProps) => {
    const navItems = [
        { name: 'Story Studio', icon: PenTool, path: '/' },
        { name: 'My Diary', icon: Book, path: '/diary' },
        { name: 'The Vault', icon: ScanFace, path: '/vault' },
        { name: 'My Videos', icon: Film, path: '/videos' },
        { name: 'Public Library', icon: Globe, path: '/library' },
    ];

    // Zavření sidebaru při kliknutí na odkaz (pouze mobil) // Close sidebar on link click (mobile only)
    const handleNavClick = () => {
        if (window.innerWidth < 768) setIsOpen(false);
    };

    return (
        <>
            {/* Mobilní backdrop overlay // Mobile backdrop overlay */}
            {isOpen && (
                <div
                    className="fixed inset-0 bg-black/60 z-40 md:hidden"
                    onClick={() => setIsOpen(false)}
                />
            )}

            <aside className={`
                fixed md:relative z-50 h-screen bg-onyx border-r border-white/5 flex flex-col transition-all duration-300
                ${isOpen ? 'translate-x-0' : '-translate-x-full'}
                md:translate-x-0
                ${isCollapsed ? 'md:w-20' : 'md:w-64'}
                w-64
            `}>
                <div className="p-6 flex items-center justify-between">
                    <h1 className={`text-2xl font-bold bg-gradient-to-r from-electric-violet to-signal-green bg-clip-text text-transparent ${isCollapsed ? 'md:hidden' : ''}`}>
                        GLIS
                    </h1>
                    <div className="flex items-center gap-2">
                        {/* Zavírací tlačítko na mobilu // Close button on mobile */}
                        <button
                            onClick={() => setIsOpen(false)}
                            className="p-2 hover:bg-white/5 rounded-lg text-gray-400 hover:text-white transition-colors md:hidden"
                        >
                            <X size={20} />
                        </button>
                        {/* Sbalení/rozbalení na desktopu // Collapse/expand on desktop */}
                        <button
                            onClick={() => setIsCollapsed(!isCollapsed)}
                            className="p-2 hover:bg-white/5 rounded-lg text-gray-400 hover:text-white transition-colors hidden md:block"
                        >
                            {isCollapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
                        </button>
                    </div>
                </div>

                <nav className="flex-1 px-4 py-4 space-y-2">
                    {navItems.map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            onClick={handleNavClick}
                            className={({ isActive }) => `flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-200 group ${isActive ? 'bg-white/10 text-white' : 'text-gray-400 hover:bg-white/5 hover:text-white'}`}
                        >
                            <item.icon size={24} className="min-w-[24px]" />
                            <span className={`font-medium whitespace-nowrap ${isCollapsed ? 'md:hidden' : ''}`}>{item.name}</span>
                        </NavLink>
                    ))}

                    {/* Speciální položka pro členství // Special membership item */}
                    <NavLink
                        to="/membership"
                        onClick={handleNavClick}
                        className={({ isActive }) => `flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-200 group mt-8 ${isActive ? 'bg-yellow-500/10 text-yellow-500' : 'text-yellow-500/70 hover:bg-yellow-500/10 hover:text-yellow-500'}`}
                    >
                        <Sparkles size={24} className="min-w-[24px]" />
                        <span className={`font-medium whitespace-nowrap ${isCollapsed ? 'md:hidden' : ''}`}>Membership</span>
                    </NavLink>
                </nav>

                <div className="p-4 border-t border-white/5">
                    <button className={`flex items-center gap-4 w-full px-4 py-3 rounded-xl text-gray-400 hover:bg-white/5 hover:text-white transition-all ${isCollapsed ? 'md:justify-center' : ''}`}>
                        <LogOut size={24} />
                        <span className={`${isCollapsed ? 'md:hidden' : ''}`}>Sign Out</span>
                    </button>
                </div>
            </aside>
        </>
    );
};

export default Sidebar;
