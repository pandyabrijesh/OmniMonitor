import React from 'react';
import { SocialView } from '../../types';
import { HomeDashboard } from '../HomeDashboard';
import { SocialModule } from '../SocialModule';
import { Settings, Save } from 'lucide-react';

interface SocialAppProps {
    view: SocialView;
}

export const SocialApp: React.FC<SocialAppProps> = ({ view }) => {
    const renderContent = () => {
        switch (view) {
            case SocialView.LIVE_FEED: return <SocialModule />;
            case SocialView.SETTINGS: return <SocialConfig />;
            case SocialView.DASHBOARD: 
            default: return <HomeDashboard />;
        }
    };
    return <div className="animate-fade-in">{renderContent()}</div>;
};

const SocialConfig = () => (
    <div className="max-w-3xl mx-auto space-y-8">
        <div className="bg-white p-8 rounded-xl border border-slate-200 shadow-sm">
            <div className="flex items-center mb-6">
                <Settings className="w-6 h-6 text-violet-600 mr-3" />
                <h2 className="text-xl font-bold text-slate-800">Monitoring Configuration</h2>
            </div>
            
            <div className="space-y-6">
                <div>
                    <h3 className="text-sm font-bold text-slate-900 mb-3">Active Platforms</h3>
                    <div className="flex gap-4">
                        {['Twitter / X', 'Facebook', 'Instagram', 'LinkedIn'].map(p => (
                            <label key={p} className="flex items-center space-x-2 cursor-pointer p-3 border rounded-lg hover:bg-slate-50">
                                <input type="checkbox" defaultChecked className="w-4 h-4 text-violet-600 rounded focus:ring-violet-500" />
                                <span className="text-sm font-medium text-slate-700">{p}</span>
                            </label>
                        ))}
                    </div>
                </div>

                <div>
                    <h3 className="text-sm font-bold text-slate-900 mb-3">Tracked Hashtags & Keywords</h3>
                    <textarea 
                        className="w-full p-4 border rounded-xl outline-none focus:ring-2 focus:ring-violet-500 min-h-[120px]"
                        defaultValue="#TechNews, #GlobalEconomy, @MyBrand, #CrisisAlert"
                    ></textarea>
                    <p className="text-xs text-slate-500 mt-2">Separate keywords with commas.</p>
                </div>

                <div>
                    <h3 className="text-sm font-bold text-slate-900 mb-3">Account Watchlist</h3>
                    <input 
                        className="w-full p-3 border rounded-lg outline-none focus:ring-2 focus:ring-violet-500"
                        placeholder="@Competitor1, @InfluencerX" 
                    />
                </div>

                <div className="pt-6 border-t flex justify-end">
                    <button className="px-6 py-2 bg-violet-600 text-white rounded-lg font-bold hover:bg-violet-700 flex items-center">
                        <Save className="w-4 h-4 mr-2" /> Save Configuration
                    </button>
                </div>
            </div>
        </div>
    </div>
);