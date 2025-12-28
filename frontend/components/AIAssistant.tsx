import React, { useState } from 'react';
import { Sparkles, Loader2, ArrowRight } from 'lucide-react';
import { analyzeContent } from '../services/geminiService';
import { AIAnalysisResult } from '../types';

interface AIAssistantProps {
    contextText: string;
    contextLabel: string;
}

export const AIAssistant: React.FC<AIAssistantProps> = ({ contextText, contextLabel }) => {
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState<AIAnalysisResult | null>(null);
    const [isOpen, setIsOpen] = useState(false);

    const handleAnalyze = async () => {
        setLoading(true);
        setIsOpen(true);
        try {
            const analysis = await analyzeContent(contextText, contextLabel);
            setResult(analysis);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    if (!isOpen) {
        return (
            <button 
                onClick={handleAnalyze}
                className="inline-flex items-center px-3 py-1.5 bg-gradient-to-r from-violet-600 to-indigo-600 text-white text-xs font-medium rounded-full hover:shadow-lg hover:scale-105 transition-all duration-300"
            >
                <Sparkles className="w-3 h-3 mr-1.5" />
                Analyze with Gemini
            </button>
        );
    }

    return (
        <div className="mt-4 p-4 bg-white rounded-xl border border-indigo-100 shadow-sm relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-violet-500 to-indigo-500"></div>
            
            <div className="flex justify-between items-start mb-3">
                <div className="flex items-center text-indigo-900">
                    <Sparkles className="w-5 h-5 mr-2 text-indigo-500" />
                    <h4 className="font-semibold text-sm">AI Strategic Insights</h4>
                </div>
                <button onClick={() => setIsOpen(false)} className="text-slate-400 hover:text-slate-600">
                    <span className="text-xs">Close</span>
                </button>
            </div>

            {loading ? (
                <div className="flex flex-col items-center justify-center py-6">
                    <Loader2 className="w-8 h-8 text-indigo-500 animate-spin mb-2" />
                    <span className="text-xs text-indigo-600 font-medium animate-pulse">Processing Intelligence...</span>
                </div>
            ) : result ? (
                <div className="space-y-4">
                    <div className="bg-indigo-50/50 p-3 rounded-lg">
                        <p className="text-sm text-slate-700 leading-relaxed">{result.summary}</p>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider block mb-1">Sentiment</span>
                            <div className="flex items-center">
                                <div className={`h-2 flex-1 rounded-full mr-2 bg-slate-200 overflow-hidden`}>
                                    <div 
                                        className={`h-full ${result.sentimentScore > 0 ? 'bg-green-500' : 'bg-red-500'}`} 
                                        style={{ width: `${Math.abs(result.sentimentScore * 100)}%` }}
                                    ></div>
                                </div>
                                <span className={`text-xs font-bold ${result.sentimentScore > 0 ? 'text-green-600' : 'text-red-600'}`}>
                                    {Math.round(result.sentimentScore * 100)}%
                                </span>
                            </div>
                        </div>
                        <div>
                            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider block mb-1">Entities</span>
                            <div className="flex flex-wrap gap-1">
                                {result.keyEntities.slice(0, 3).map((ent, i) => (
                                    <span key={i} className="px-2 py-0.5 bg-slate-100 text-slate-600 text-[10px] rounded-md border border-slate-200">
                                        {ent}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div>
                        <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider block mb-2">Recommended Actions</span>
                        <ul className="space-y-2">
                            {result.actionableInsights.map((insight, idx) => (
                                <li key={idx} className="flex items-start text-xs text-slate-600">
                                    <ArrowRight className="w-3 h-3 text-indigo-400 mr-2 mt-0.5 flex-shrink-0" />
                                    {insight}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            ) : (
                <div className="text-red-500 text-sm">Failed to load analysis.</div>
            )}
        </div>
    );
};