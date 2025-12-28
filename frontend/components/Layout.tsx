import React, { useState } from 'react';
import { 
    LayoutDashboard, Tv, Newspaper, Share2, Bell, Search, Menu, X, 
    Settings, LogOut, FileText, Upload, Layers, List, PlayCircle, AlertTriangle
} from 'lucide-react';
import { AppModule, ElectronicView, NewspaperView, SocialView } from '../types';

// Helper Components
const NavItem = ({ label, icon: Icon, isActive, onClick }: any) => (
    <button
        onClick={onClick}
        className={`flex items-center w-full px-3 py-2.5 mb-1 rounded-lg transition-all duration-200 group ${
            isActive 
            ? 'bg-blue-50 text-blue-700 font-medium' 
            : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
        }`}
    >
        <Icon className={`w-4 h-4 mr-3 ${isActive ? 'text-blue-600' : 'text-slate-400 group-hover:text-slate-600'}`} />
        <span className="text-sm">{label}</span>
    </button>
);

const AppTooltip = ({ children, label }: { children?: React.ReactNode, label: string }) => (
    <div className="relative group flex justify-center w-full">
        {children}
        <div className="absolute left-full ml-4 top-1/2 -translate-y-1/2 px-2 py-1 bg-slate-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity whitespace-nowrap z-50">
            {label}
            {/* Tiny arrow */}
            <div className="absolute right-full top-1/2 -translate-y-1/2 border-4 border-transparent border-r-slate-800"></div>
        </div>
    </div>
);

interface LayoutProps {
    children: React.ReactNode;
    activeModule: AppModule;
    onModuleChange: (module: AppModule) => void;
    // Sub-navigation props
    currentView: string;
    onViewChange: (view: any) => void;
}

export const Layout: React.FC<LayoutProps> = ({ 
    children, 
    activeModule, 
    onModuleChange,
    currentView,
    onViewChange
}) => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    // Sidebar Content Config based on Active Module
    const renderSidebarContent = () => {
        switch (activeModule) {
            case AppModule.ELECTRONIC:
                return (
                    <>
                        <div className="px-6 mb-2">
                            <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Electronic Media</h3>
                        </div>
                        <NavItem label="Dashboard" icon={LayoutDashboard} isActive={currentView === ElectronicView.DASHBOARD} onClick={() => onViewChange(ElectronicView.DASHBOARD)} />
                        <NavItem label="Channel Config" icon={Settings} isActive={currentView === ElectronicView.CHANNELS} onClick={() => onViewChange(ElectronicView.CHANNELS)} />
                        <NavItem label="Live Monitor" icon={PlayCircle} isActive={currentView === ElectronicView.LIVE_MONITOR} onClick={() => onViewChange(ElectronicView.LIVE_MONITOR)} />
                        <NavItem label="Incidents" icon={AlertTriangle} isActive={currentView === ElectronicView.INCIDENTS} onClick={() => onViewChange(ElectronicView.INCIDENTS)} />
                        <NavItem label="Reports" icon={FileText} isActive={currentView === ElectronicView.REPORTS} onClick={() => onViewChange(ElectronicView.REPORTS)} />
                    </>
                );
            case AppModule.NEWSPAPER:
                return (
                    <>
                         <div className="px-6 mb-2">
                            <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider">E-Newspaper</h3>
                        </div>
                        <NavItem label="Dashboard" icon={LayoutDashboard} isActive={currentView === NewspaperView.DASHBOARD} onClick={() => onViewChange(NewspaperView.DASHBOARD)} />
                        <NavItem label="Keywords" icon={List} isActive={currentView === NewspaperView.KEYWORDS} onClick={() => onViewChange(NewspaperView.KEYWORDS)} />
                        <NavItem label="Upload & Process" icon={Upload} isActive={currentView === NewspaperView.UPLOAD} onClick={() => onViewChange(NewspaperView.UPLOAD)} />
                        <NavItem label="Collections" icon={Layers} isActive={currentView === NewspaperView.COLLECTION} onClick={() => onViewChange(NewspaperView.COLLECTION)} />
                        <NavItem label="Reports" icon={FileText} isActive={currentView === NewspaperView.REPORTS} onClick={() => onViewChange(NewspaperView.REPORTS)} />
                    </>
                );
            case AppModule.SOCIAL:
                return (
                    <>
                        <div className="px-6 mb-2">
                            <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Social Media</h3>
                        </div>
                        <NavItem label="Dashboard" icon={LayoutDashboard} isActive={currentView === SocialView.DASHBOARD} onClick={() => onViewChange(SocialView.DASHBOARD)} />
                        <NavItem label="Live Feed" icon={List} isActive={currentView === SocialView.LIVE_FEED} onClick={() => onViewChange(SocialView.LIVE_FEED)} />
                        <NavItem label="Configuration" icon={Settings} isActive={currentView === SocialView.SETTINGS} onClick={() => onViewChange(SocialView.SETTINGS)} />
                    </>
                );
            default:
                return null;
        }
    };

    return (
        <div className="flex h-screen bg-slate-50 overflow-hidden font-inter">
            {/* App Switcher (Leftmost Slim Bar) */}
            <aside className="hidden md:flex flex-col w-20 bg-slate-900 border-r border-slate-800 z-30 items-center py-6 space-y-6">
                 <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20 mb-4">
                    <span className="text-white font-bold text-xl">O</span>
                </div>
                
                <AppTooltip label="Electronic Media">
                    <button 
                        onClick={() => onModuleChange(AppModule.ELECTRONIC)}
                        className={`p-3 rounded-xl transition-all duration-300 ${activeModule === AppModule.ELECTRONIC ? 'bg-blue-600 text-white shadow-lg' : 'text-slate-400 hover:bg-slate-800 hover:text-white'}`}
                    >
                        <Tv className="w-6 h-6" />
                    </button>
                </AppTooltip>

                <AppTooltip label="E-Newspaper">
                    <button 
                        onClick={() => onModuleChange(AppModule.NEWSPAPER)}
                        className={`p-3 rounded-xl transition-all duration-300 ${activeModule === AppModule.NEWSPAPER ? 'bg-emerald-600 text-white shadow-lg' : 'text-slate-400 hover:bg-slate-800 hover:text-white'}`}
                    >
                        <Newspaper className="w-6 h-6" />
                    </button>
                </AppTooltip>

                <AppTooltip label="Social Media">
                    <button 
                        onClick={() => onModuleChange(AppModule.SOCIAL)}
                        className={`p-3 rounded-xl transition-all duration-300 ${activeModule === AppModule.SOCIAL ? 'bg-violet-600 text-white shadow-lg' : 'text-slate-400 hover:bg-slate-800 hover:text-white'}`}
                    >
                        <Share2 className="w-6 h-6" />
                    </button>
                </AppTooltip>

                <div className="mt-auto pb-4">
                    <button className="p-3 text-slate-500 hover:text-white transition-colors">
                        <LogOut className="w-6 h-6" />
                    </button>
                </div>
            </aside>

            {/* Context Sidebar */}
            <aside className="hidden md:flex flex-col w-64 bg-white border-r border-slate-200 z-20">
                <div className="px-6 py-6 border-b border-slate-100 mb-4">
                    <h2 className="text-xl font-bold text-slate-800 tracking-tight">
                        {activeModule === AppModule.ELECTRONIC && 'Electronic Media'}
                        {activeModule === AppModule.NEWSPAPER && 'E-Newspaper'}
                        {activeModule === AppModule.SOCIAL && 'Social Listening'}
                    </h2>
                    <p className="text-xs text-slate-500 mt-1">OmniMonitor Suite v2.0</p>
                </div>

                <nav className="flex-1 px-4 overflow-y-auto space-y-1">
                    {renderSidebarContent()}
                </nav>

                <div className="p-4 border-t border-slate-100">
                    <div className="flex items-center p-3 rounded-lg bg-slate-50 border border-slate-100">
                        <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center text-slate-600 font-bold text-xs">
                            JD
                        </div>
                        <div className="ml-3">
                            <p className="text-sm font-medium text-slate-700">John Doe</p>
                            <p className="text-xs text-slate-500">Super Admin</p>
                        </div>
                    </div>
                </div>
            </aside>

            {/* Main Content Area */}
            <div className="flex-1 flex flex-col h-screen overflow-hidden relative bg-slate-50/50">
                {/* Header */}
                <header className="flex items-center justify-between px-8 py-4 bg-white/80 backdrop-blur-md border-b border-slate-200 z-10 sticky top-0">
                    <div className="flex items-center md:hidden">
                        <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="p-2 text-slate-600">
                            <Menu />
                        </button>
                    </div>

                    <div className="hidden md:flex items-center flex-1 max-w-xl">
                        <div className="relative w-full">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                            <input 
                                type="text" 
                                placeholder="Global search across all modules..." 
                                className="w-full pl-10 pr-4 py-2 bg-slate-100 border-none rounded-lg text-sm focus:ring-2 focus:ring-blue-500/20 focus:bg-white transition-all outline-none"
                            />
                        </div>
                    </div>

                    <div className="flex items-center space-x-6">
                        <button className="relative text-slate-500 hover:text-slate-700 transition-colors">
                            <Bell className="w-5 h-5" />
                            <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"></span>
                        </button>
                        <div className="h-6 w-px bg-slate-200"></div>
                        <button className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">
                            Help & Support
                        </button>
                    </div>
                </header>

                {/* Mobile Menu */}
                {isMobileMenuOpen && (
                    <div className="fixed inset-0 bg-slate-900/95 z-50 p-6 md:hidden">
                        <div className="flex justify-between mb-8">
                            <span className="text-white font-bold text-xl">OmniMonitor</span>
                            <button onClick={() => setIsMobileMenuOpen(false)} className="text-white"><X /></button>
                        </div>
                        {/* Mobile nav implementation simplified for brevity */}
                        <div className="text-white">Use desktop for full experience</div>
                    </div>
                )}

                <main className="flex-1 overflow-y-auto p-8 relative">
                    <div className="max-w-7xl mx-auto">
                        {children}
                    </div>
                </main>
            </div>
        </div>
    );
};