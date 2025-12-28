import React from 'react';
import { MessageCircle, ThumbsUp, Repeat, TrendingUp, Twitter, Facebook, Linkedin } from 'lucide-react';
import { MediaItem } from '../types';
import { AIAssistant } from './AIAssistant';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const MOCK_SOCIAL_POSTS: MediaItem[] = [
    {
        id: 's1',
        title: 'Gujarati News Update',
        source: 'Twitter',
        date: '10m ago',
        snippet: 'ગાંધીનગરમાં આજે મુખ્યમંત્રીશ્રીએ નવી સોલાર પોલિસીની જાહેરાત કરી છે. આનાથી ખેડૂતોને મોટો ફાયદો થશે. #Gujarat #SolarPolicy',
        sentiment: 'Positive',
        metrics: { views: 5200, likes: 850, shares: 320 },
        tags: ['Gujarat', 'Solar', 'Policy']
    },
    {
        id: 's2',
        title: 'User Post',
        source: 'Twitter',
        date: '2h ago',
        snippet: 'Just tried the new @OmniTech gadget and it is a game changer! The battery life is insane. #TechReview #Gadgets',
        sentiment: 'Positive',
        metrics: { views: 1200, likes: 450, shares: 89 },
        tags: ['TechReview', 'Gadgets']
    },
    {
        id: 's3',
        title: 'Complaint',
        source: 'Facebook',
        date: '3h ago',
        snippet: 'શહેરના પશ્ચિમ વિસ્તારમાં પીવાના પાણીની સમસ્યા ગંભીર બની રહી છે. મ્યુનિસિપલ કોર્પોરેશન કોઈ ધ્યાન આપતું નથી. #Ahmedabad #WaterCrisis',
        sentiment: 'Negative',
        metrics: { views: 3400, likes: 210, shares: 120 },
        tags: ['Ahmedabad', 'WaterCrisis']
    },
    {
        id: 's4',
        title: 'User Post',
        source: 'LinkedIn',
        date: '5h ago',
        snippet: 'Concerned about the recent privacy policy updates from major data providers. We need more transparency in AI training data. #Privacy #AI',
        sentiment: 'Negative',
        metrics: { views: 1400, likes: 110, shares: 50 },
        tags: ['Privacy', 'AI']
    }
];

const SENTIMENT_DATA = [
    { name: 'Positive', value: 65, color: '#22c55e' },
    { name: 'Neutral', value: 25, color: '#94a3b8' },
    { name: 'Negative', value: 10, color: '#ef4444' },
];

export const SocialModule: React.FC = () => {
    return (
        <div className="space-y-6">
            <div className="flex justify-between items-end">
                <div>
                    <h2 className="text-2xl font-bold text-slate-800">Social Listening</h2>
                    <p className="text-slate-500 mt-1">Real-time tracking of brand mentions (English & Gujarati)</p>
                </div>
                <div className="flex space-x-2">
                    <button className="flex items-center px-3 py-2 bg-blue-50 text-blue-700 rounded-lg text-sm font-medium">
                        <Twitter className="w-4 h-4 mr-2" /> Twitter
                    </button>
                    <button className="flex items-center px-3 py-2 bg-slate-50 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-100">
                        <Linkedin className="w-4 h-4 mr-2" /> LinkedIn
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Feed Section */}
                <div className="lg:col-span-2 space-y-4">
                    {MOCK_SOCIAL_POSTS.map((post) => (
                        <div key={post.id} className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
                            <div className="flex items-start justify-between mb-3">
                                <div className="flex items-center">
                                    <div className={`w-10 h-10 rounded-full flex items-center justify-center mr-3 ${
                                        post.source === 'Twitter' ? 'bg-sky-100 text-sky-500' :
                                        post.source === 'LinkedIn' ? 'bg-blue-100 text-blue-700' :
                                        'bg-indigo-100 text-indigo-600'
                                    }`}>
                                        {post.source === 'Twitter' ? <Twitter className="w-5 h-5" /> : 
                                         post.source === 'LinkedIn' ? <Linkedin className="w-5 h-5" /> : 
                                         <Facebook className="w-5 h-5" />}
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-sm text-slate-800">@{post.source}User</h4>
                                        <span className="text-xs text-slate-400">{post.date}</span>
                                    </div>
                                </div>
                                <span className={`px-2 py-1 rounded text-xs font-semibold ${
                                    post.sentiment === 'Positive' ? 'bg-green-50 text-green-600' : 
                                    post.sentiment === 'Negative' ? 'bg-red-50 text-red-600' : 
                                    'bg-slate-50 text-slate-600'
                                }`}>
                                    {post.sentiment}
                                </span>
                            </div>

                            <p className="text-slate-700 text-sm mb-4 font-medium">
                                {post.snippet}
                            </p>

                            <div className="flex items-center justify-between pt-3 border-t border-slate-50">
                                <div className="flex space-x-4 text-slate-400 text-xs font-medium">
                                    <span className="flex items-center hover:text-blue-500 cursor-pointer"><MessageCircle className="w-3.5 h-3.5 mr-1" /> 24</span>
                                    <span className="flex items-center hover:text-green-500 cursor-pointer"><Repeat className="w-3.5 h-3.5 mr-1" /> {post.metrics?.shares}</span>
                                    <span className="flex items-center hover:text-red-500 cursor-pointer"><ThumbsUp className="w-3.5 h-3.5 mr-1" /> {post.metrics?.likes}</span>
                                </div>
                            </div>
                            
                            <AIAssistant contextText={post.snippet} contextLabel={`Social Post (${post.source})`} />
                        </div>
                    ))}
                </div>

                {/* Analytics Section */}
                <div className="space-y-6">
                    <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
                        <h3 className="font-bold text-slate-800 mb-4 flex items-center">
                            <TrendingUp className="w-4 h-4 mr-2 text-indigo-500" />
                            Sentiment Overview
                        </h3>
                        <div className="h-48 w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={SENTIMENT_DATA}>
                                    <XAxis dataKey="name" tick={{fontSize: 12}} axisLine={false} tickLine={false} />
                                    <YAxis hide />
                                    <Tooltip 
                                        cursor={{fill: 'transparent'}}
                                        contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                    />
                                    <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                                        {SENTIMENT_DATA.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={entry.color} />
                                        ))}
                                    </Bar>
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
                        <h3 className="font-bold text-slate-800 mb-3">Trending Hashtags</h3>
                        <div className="flex flex-wrap gap-2">
                            {['#Gujarat', '#SolarPolicy', '#Ahmedabad', '#Innovation', '#TechTrends', '#AI'].map(tag => (
                                <span key={tag} className="px-3 py-1 bg-slate-50 hover:bg-slate-100 text-slate-600 text-xs font-medium rounded-full cursor-pointer transition border border-slate-100">
                                    {tag}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};