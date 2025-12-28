import React from 'react';
import { Play, Calendar, Eye, Clock } from 'lucide-react';
import { MediaItem } from '../types';
import { AIAssistant } from './AIAssistant';

const MOCK_VIDEOS: MediaItem[] = [
    {
        id: 'v1',
        title: 'Breaking: Technology Sector Q3 Growth Analysis',
        source: 'Tech News Daily',
        date: '2023-10-27T10:30:00',
        snippet: 'Analysts discuss the surprising surge in semiconductor demand and its impact on global supply chains during the third quarter.',
        sentiment: 'Positive',
        imageUrl: 'https://picsum.photos/400/225?random=1',
        metrics: { views: 15420, likes: 3400 },
        tags: ['Tech', 'Economy', 'Semiconductors']
    },
    {
        id: 'v2',
        title: 'Political Debate Highlights: Education Reform',
        source: 'National Network',
        date: '2023-10-26T18:45:00',
        snippet: 'Key moments from last night\'s debate focusing on proposed changes to the public education funding model.',
        sentiment: 'Neutral',
        imageUrl: 'https://picsum.photos/400/225?random=2',
        metrics: { views: 89000, likes: 1200 },
        tags: ['Politics', 'Education']
    },
    {
        id: 'v3',
        title: 'Environmental Crisis: River Pollution Levels Rising',
        source: 'EcoWatch Global',
        date: '2023-10-27T08:15:00',
        snippet: 'Investigative report on industrial waste dumping in major waterways affecting local wildlife and water quality.',
        sentiment: 'Negative',
        imageUrl: 'https://picsum.photos/400/225?random=3',
        metrics: { views: 4500, likes: 980 },
        tags: ['Environment', 'Pollution']
    }
];

export const ElectronicModule: React.FC = () => {
    return (
        <div className="space-y-6">
            <div className="flex justify-between items-end">
                <div>
                    <h2 className="text-2xl font-bold text-slate-800">Electronic Media</h2>
                    <p className="text-slate-500 mt-1">Monitoring TV Broadcasts, Digital News, and Video Platforms</p>
                </div>
                <div className="flex space-x-2">
                     <select className="bg-white border border-slate-300 text-slate-700 text-sm rounded-lg p-2.5 focus:ring-blue-500 focus:border-blue-500 shadow-sm">
                        <option>All Channels</option>
                        <option>News Networks</option>
                        <option>YouTube</option>
                        <option>Podcasts</option>
                    </select>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {MOCK_VIDEOS.map((video) => (
                    <div key={video.id} className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-md transition-shadow">
                        <div className="relative group aspect-video bg-slate-100">
                            <img src={video.imageUrl} alt={video.title} className="w-full h-full object-cover" />
                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                <button className="p-3 bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-white/40 transition-colors">
                                    <Play className="w-8 h-8 fill-current" />
                                </button>
                            </div>
                            <span className="absolute bottom-2 right-2 px-2 py-1 bg-black/70 text-white text-xs font-medium rounded">
                                12:45
                            </span>
                            <span className={`absolute top-2 left-2 px-2 py-1 text-xs font-bold rounded-full border shadow-sm ${
                                video.sentiment === 'Positive' ? 'bg-green-100 text-green-700 border-green-200' :
                                video.sentiment === 'Negative' ? 'bg-red-100 text-red-700 border-red-200' :
                                'bg-slate-100 text-slate-700 border-slate-200'
                            }`}>
                                {video.sentiment}
                            </span>
                        </div>

                        <div className="p-5">
                            <div className="flex items-center text-xs text-slate-500 mb-3 space-x-4">
                                <span className="flex items-center">
                                    <Calendar className="w-3 h-3 mr-1" />
                                    {new Date(video.date).toLocaleDateString()}
                                </span>
                                <span className="flex items-center">
                                    <Eye className="w-3 h-3 mr-1" />
                                    {video.metrics?.views?.toLocaleString()}
                                </span>
                            </div>
                            
                            <h3 className="font-bold text-lg text-slate-800 leading-tight mb-2 hover:text-blue-600 cursor-pointer">
                                {video.title}
                            </h3>
                            <p className="text-sm text-slate-600 mb-4 line-clamp-2">
                                {video.snippet}
                            </p>

                            <div className="flex flex-wrap gap-2 mb-4">
                                {video.tags.map(tag => (
                                    <span key={tag} className="text-[10px] px-2 py-1 bg-slate-100 text-slate-600 rounded-full font-medium">
                                        #{tag}
                                    </span>
                                ))}
                            </div>

                            <div className="pt-4 border-t border-slate-100">
                                <AIAssistant contextText={video.snippet} contextLabel="Video Transcript Analysis" />
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};