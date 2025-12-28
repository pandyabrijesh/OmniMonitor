import React from 'react';
import { FileText, Bookmark, Share2, Printer, MapPin } from 'lucide-react';
import { MediaItem } from '../types';
import { AIAssistant } from './AIAssistant';

const MOCK_ARTICLES: MediaItem[] = [
    {
        id: 'n1',
        title: 'City Council Approves New Transit Infrastructure Bill',
        source: 'The Daily Chronicle',
        date: '2023-10-28',
        snippet: 'In a landmark decision late Tuesday evening, the City Council voted 12-3 to approve the $500M transit expansion plan. This includes 3 new subway lines and bus rapid transit updates.',
        sentiment: 'Positive',
        tags: ['Infrastructure', 'Local Gov', 'Transport'],
        imageUrl: 'https://picsum.photos/100/100?random=4'
    },
    {
        id: 'n2',
        title: 'Market Volatility Continues Amidst Global Uncertainty',
        source: 'Financial Times Weekly',
        date: '2023-10-28',
        snippet: 'Stock markets faced another week of turbulence as investors reacted to new trade tariffs and energy price fluctuations. Major indices closed down 2% on average.',
        sentiment: 'Negative',
        tags: ['Economy', 'Markets', 'Trade'],
        imageUrl: 'https://picsum.photos/100/100?random=5'
    },
     {
        id: 'n3',
        title: 'Local Charity Gala Raises Record Funds',
        source: 'Metro Lifestyle',
        date: '2023-10-27',
        snippet: 'The annual "Hope for All" gala exceeded expectations, raising over $2 million for homeless shelters in the district. Celebrities and local leaders attended the black-tie event.',
        sentiment: 'Positive',
        tags: ['Community', 'Charity', 'Lifestyle'],
        imageUrl: 'https://picsum.photos/100/100?random=6'
    }
];

export const NewsPaperModule: React.FC = () => {
    return (
        <div className="flex flex-col h-full space-y-6">
            <div className="flex justify-between items-end">
                <div>
                    <h2 className="text-2xl font-bold text-slate-800">E-Newspapers</h2>
                    <p className="text-slate-500 mt-1">Digitized Print Media & Online Publications</p>
                </div>
                <div className="flex space-x-2">
                    <button className="px-4 py-2 bg-white border border-slate-300 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-50 transition">
                        Filter by Region
                    </button>
                    <button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition shadow-sm">
                        Export Clippings
                    </button>
                </div>
            </div>

            <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-6">
                {/* Left Column: Article List */}
                <div className="lg:col-span-8 space-y-4">
                    {MOCK_ARTICLES.map((article) => (
                        <div key={article.id} className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-all">
                            <div className="flex items-start">
                                <div className="flex-shrink-0 mr-4">
                                     <img src={article.imageUrl} alt="" className="w-24 h-24 object-cover rounded-lg border border-slate-100 shadow-sm" />
                                </div>
                                <div className="flex-1">
                                    <div className="flex items-center justify-between mb-2">
                                        <span className="text-xs font-semibold text-blue-600 uppercase tracking-wide">{article.source}</span>
                                        <span className="text-xs text-slate-400">{article.date}</span>
                                    </div>
                                    <h3 className="text-lg font-bold text-slate-800 mb-2">{article.title}</h3>
                                    <p className="text-sm text-slate-600 leading-relaxed mb-4">{article.snippet}</p>
                                    
                                    <div className="flex items-center justify-between">
                                        <div className="flex gap-2">
                                            {article.tags.map(tag => (
                                                <span key={tag} className="text-xs px-2 py-1 bg-slate-100 text-slate-600 rounded">#{tag}</span>
                                            ))}
                                        </div>
                                        <div className="flex items-center space-x-3 text-slate-400">
                                            <button className="hover:text-blue-600"><Bookmark className="w-4 h-4" /></button>
                                            <button className="hover:text-blue-600"><Share2 className="w-4 h-4" /></button>
                                            <button className="hover:text-blue-600"><Printer className="w-4 h-4" /></button>
                                        </div>
                                    </div>

                                    {/* AI Integration Section */}
                                    <div className="mt-4 pt-4 border-t border-slate-100">
                                         <AIAssistant contextText={`${article.title}. ${article.snippet}`} contextLabel="News Clipping Analysis" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Right Column: Sidebar Widgets */}
                <div className="lg:col-span-4 space-y-6">
                    <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
                        <h4 className="font-bold text-slate-800 mb-4 flex items-center">
                            <MapPin className="w-4 h-4 mr-2 text-blue-500" />
                            Regional Coverage
                        </h4>
                        <div className="space-y-3">
                            {['North America', 'Europe', 'Asia Pacific', 'Latin America'].map((region, idx) => (
                                <div key={idx} className="flex items-center justify-between p-2 hover:bg-slate-50 rounded-lg cursor-pointer transition">
                                    <span className="text-sm text-slate-600">{region}</span>
                                    <span className="text-xs font-semibold bg-slate-100 text-slate-500 px-2 py-1 rounded-full">
                                        {Math.floor(Math.random() * 100) + 20}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="bg-gradient-to-br from-slate-900 to-slate-800 p-5 rounded-xl shadow-lg text-white">
                        <h4 className="font-bold mb-2">Daily Digest</h4>
                        <p className="text-sm text-slate-300 mb-4">Generate a consolidated PDF report of today's top headlines.</p>
                        <button className="w-full py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-sm font-medium transition">
                            Generate Report
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};