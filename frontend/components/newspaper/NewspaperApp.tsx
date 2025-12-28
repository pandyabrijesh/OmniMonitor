import React, { useState, useRef } from 'react';
import { NewspaperView, NewspaperUpload } from '../../types';
import { HomeDashboard } from '../HomeDashboard';
import { UploadCloud, FileText, CheckCircle, Loader, Scissors, Plus, X, Layers, Download, ScanEye } from 'lucide-react';
import { AIAssistant } from '../AIAssistant';
import { analyzeImage } from '../../services/geminiService';

interface NewspaperAppProps {
    view: NewspaperView;
}

export const NewspaperApp: React.FC<NewspaperAppProps> = ({ view }) => {
    const renderContent = () => {
        switch (view) {
            case NewspaperView.UPLOAD: return <UploadProcessor />;
            case NewspaperView.COLLECTION: return <CollectionViewer />;
            case NewspaperView.KEYWORDS: return <KeywordManager />;
            case NewspaperView.REPORTS: return <ReportGenerator />;
            case NewspaperView.DASHBOARD: 
            default: return <HomeDashboard />;
        }
    };
    return <div className="animate-fade-in">{renderContent()}</div>;
};

// --- Sub Components ---

const UploadProcessor = () => {
    const [files, setFiles] = useState<any[]>([]);
    const [processing, setProcessing] = useState(false);

    const handleUpload = () => {
        setProcessing(true);
        setTimeout(() => setProcessing(false), 3000); // Sim processing
    };

    return (
        <div className="max-w-4xl mx-auto space-y-8">
            <div className="bg-white p-8 rounded-xl border border-slate-200 shadow-sm">
                <h2 className="text-xl font-bold text-slate-800 mb-6">Upload E-Papers</h2>
                
                <div className="grid grid-cols-2 gap-6 mb-6">
                     <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Newspaper Source</label>
                        <select className="w-full p-3 border rounded-lg bg-slate-50 outline-none focus:ring-2 focus:ring-emerald-500">
                            <option>Sandesh</option>
                            <option>Divya Bhaskar</option>
                            <option>Gujarat Samachar</option>
                            <option>Times of India</option>
                            <option>Other</option>
                        </select>
                     </div>
                     <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Publication Date</label>
                        <input type="date" className="w-full p-3 border rounded-lg bg-slate-50 outline-none focus:ring-2 focus:ring-emerald-500" />
                     </div>
                </div>

                <div className="border-2 border-dashed border-slate-300 rounded-xl p-10 text-center hover:bg-slate-50 transition-colors cursor-pointer">
                    <UploadCloud className="w-12 h-12 text-emerald-500 mx-auto mb-4" />
                    <p className="text-slate-600 font-medium">Drag & drop PDF files here, or click to browse</p>
                    <p className="text-xs text-slate-400 mt-2">Supports multi-page PDFs up to 50MB</p>
                </div>

                {/* File List */}
                <div className="mt-6 space-y-3">
                    {['Sandesh_Ahd_28Oct.pdf', 'Divya_Ahd_28Oct.pdf'].map((f, i) => (
                        <div key={i} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg border border-slate-100">
                            <div className="flex items-center">
                                <FileText className="w-5 h-5 text-slate-400 mr-3" />
                                <span className="text-sm font-medium text-slate-700">{f}</span>
                            </div>
                            {processing ? (
                                <div className="flex items-center text-emerald-600 text-xs font-bold">
                                    <Loader className="w-4 h-4 mr-2 animate-spin" /> Processing...
                                </div>
                            ) : (
                                <button className="text-red-400 hover:text-red-600"><X className="w-4 h-4" /></button>
                            )}
                        </div>
                    ))}
                </div>

                <div className="mt-8 flex justify-end">
                    <button 
                        onClick={handleUpload}
                        disabled={processing}
                        className={`px-6 py-3 rounded-lg font-bold text-white flex items-center ${processing ? 'bg-slate-400' : 'bg-emerald-600 hover:bg-emerald-700'}`}
                    >
                        {processing ? 'Analyzing Keywords...' : 'Process All PDFs'}
                    </button>
                </div>
            </div>
        </div>
    );
};

const CollectionViewer = () => {
    const [selectedPage, setSelectedPage] = useState<number | null>(null);
    const [isCutting, setIsCutting] = useState(false);
    const [regionAnalysis, setRegionAnalysis] = useState<any>(null);
    const [analyzing, setAnalyzing] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

    // Mock functionality to "upload a region" since we can't easily crop in a mock
    const handleRegionUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setAnalyzing(true);
            const reader = new FileReader();
            reader.onloadend = async () => {
                const base64 = reader.result as string;
                const base64Data = base64.split(',')[1];
                const result = await analyzeImage(base64Data, file.type);
                setRegionAnalysis(result);
                setAnalyzing(false);
            };
            reader.readAsDataURL(file);
        }
    };

    return (
        <div className="flex flex-col h-[calc(100vh-140px)] gap-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold text-slate-800">Today's Collections</h2>
                    <p className="text-slate-500">28 Oct 2023 • 4 Newspapers • 12 Matches found</p>
                </div>
                <div className="flex space-x-2">
                    <button className="px-4 py-2 bg-emerald-50 text-emerald-700 rounded-lg text-sm font-bold">Refresh</button>
                </div>
            </div>

            <div className="flex flex-1 overflow-hidden gap-6">
                {/* PDF List */}
                <div className="w-64 bg-white rounded-xl border border-slate-200 overflow-y-auto">
                    <div className="p-4 bg-slate-50 border-b font-bold text-slate-700">Processed Files</div>
                    {['Sandesh', 'Divya Bhaskar', 'Gujarat Samachar'].map((paper, i) => (
                        <div key={i} className={`p-4 border-b hover:bg-slate-50 cursor-pointer ${i===0 ? 'bg-emerald-50 border-l-4 border-l-emerald-500' : ''}`}>
                            <h4 className="font-bold text-slate-800 text-sm">{paper}</h4>
                            <p className="text-xs text-slate-500 mt-1">4 Pages • 3 Keywords Hit</p>
                        </div>
                    ))}
                </div>

                {/* Page Grid */}
                <div className="flex-1 bg-white rounded-xl border border-slate-200 overflow-y-auto p-6">
                    <h3 className="font-bold text-lg mb-4">Detected Pages (Sandesh)</h3>
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                        {[1, 2, 3, 5, 8].map(page => (
                            <div key={page} className="group relative border border-slate-200 rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-all">
                                <img src="https://picsum.photos/400/600" className="w-full h-auto" />
                                {/* Red Keyword Hit Marker */}
                                <div className="absolute top-10 left-10 w-20 h-10 border-2 border-red-500 bg-red-500/20"></div>
                                
                                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-2">
                                    <button 
                                        onClick={() => setIsCutting(true)}
                                        className="px-4 py-2 bg-emerald-500 text-white rounded-lg font-bold text-sm flex items-center hover:bg-emerald-600"
                                    >
                                        <Scissors className="w-4 h-4 mr-2" /> Cut Region
                                    </button>
                                </div>
                                <div className="absolute bottom-0 inset-x-0 bg-white/90 p-2 text-center text-xs font-bold border-t">
                                    Page {page}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Mock Cutout Modal */}
            {isCutting && (
                <div className="fixed inset-0 bg-black/95 z-50 flex flex-col">
                    <div className="h-16 flex items-center justify-between px-6 bg-slate-900 text-white">
                        <span className="font-bold">Region Selector - Page 3</span>
                        <div className="flex items-center gap-4">
                            <button className="px-4 py-2 bg-emerald-600 rounded-lg text-sm font-bold">Save Regions</button>
                            <button onClick={() => { setIsCutting(false); setRegionAnalysis(null); }}><X /></button>
                        </div>
                    </div>
                    <div className="flex-1 flex gap-6 overflow-hidden p-6">
                        {/* Main Canvas Area */}
                        <div className="flex-1 bg-slate-800 relative shadow-2xl flex items-center justify-center p-10 cursor-crosshair rounded-xl border border-slate-700">
                             <img src="https://picsum.photos/600/900" className="max-h-full opacity-50" />
                             {/* Mock Draggable Region */}
                             <div className="absolute top-20 left-20 w-64 h-32 border-2 border-emerald-400 bg-emerald-400/30 flex items-center justify-center">
                                <div className="w-2 h-2 bg-white absolute top-0 left-0 -translate-x-1 -translate-y-1"></div>
                                <div className="w-2 h-2 bg-white absolute bottom-0 right-0 translate-x-1 translate-y-1"></div>
                             </div>
                             
                             <div className="absolute top-4 left-4 bg-black/70 p-3 rounded text-white text-xs max-w-xs pointer-events-none">
                                Drag to select a region (e.g., a Gujarati Article).
                             </div>
                        </div>

                        {/* Analysis Sidebar inside Modal */}
                        <div className="w-96 bg-white rounded-xl flex flex-col overflow-hidden">
                            <div className="p-4 border-b bg-slate-50 font-bold text-slate-700">Region Intelligence</div>
                            <div className="flex-1 p-4 overflow-y-auto space-y-4">
                                {!regionAnalysis && !analyzing && (
                                    <div className="text-center py-10">
                                        <ScanEye className="w-12 h-12 mx-auto text-slate-300 mb-2" />
                                        <p className="text-slate-500 text-sm mb-4">Select a region to analyze text, sentiment, and summary.</p>
                                        
                                        <button 
                                            onClick={() => fileInputRef.current?.click()}
                                            className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-lg border border-slate-300"
                                        >
                                            Simulate Cut & Analyze (Upload Image)
                                        </button>
                                        <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={handleRegionUpload} />
                                    </div>
                                )}

                                {analyzing && (
                                    <div className="text-center py-10 text-emerald-600">
                                        <Loader className="w-8 h-8 mx-auto animate-spin mb-2" />
                                        <span className="text-xs font-bold">Extracting Gujarati Text...</span>
                                    </div>
                                )}

                                {regionAnalysis && (
                                    <div className="space-y-4 animate-fade-in">
                                        <div>
                                            <span className="text-[10px] font-bold text-slate-400 uppercase">Extracted Text (OCR)</span>
                                            <div className="mt-1 p-2 bg-slate-50 border rounded text-xs text-slate-800 font-medium">
                                                {regionAnalysis.ocrText}
                                            </div>
                                        </div>
                                        <div>
                                            <span className="text-[10px] font-bold text-slate-400 uppercase">English Summary</span>
                                            <p className="mt-1 text-sm text-slate-600">{regionAnalysis.summary}</p>
                                        </div>
                                        <div>
                                            <span className="text-[10px] font-bold text-slate-400 uppercase">Sentiment</span>
                                            <div className="flex items-center mt-1">
                                                <div className={`h-2 flex-1 rounded-full mr-2 ${regionAnalysis.sentimentScore > 0 ? 'bg-green-500' : 'bg-red-500'}`}></div>
                                                <span className="text-xs font-bold">{Math.round(regionAnalysis.sentimentScore * 100)}%</span>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

const KeywordManager = () => (
    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm max-w-2xl">
        <h3 className="font-bold text-lg mb-4">Monitoring Keywords</h3>
        <div className="flex gap-2 mb-6">
            <input className="flex-1 p-2 border rounded-lg outline-none focus:ring-2 focus:ring-emerald-500" placeholder="Add new keyword..." />
            <button className="px-4 py-2 bg-emerald-600 text-white rounded-lg"><Plus /></button>
        </div>
        <div className="flex flex-wrap gap-2">
            {['Government', 'Protest', 'Inauguration', 'Scam', 'Election', 'Pollution'].map(k => (
                <span key={k} className="px-3 py-1 bg-slate-100 text-slate-700 rounded-full text-sm flex items-center border border-slate-200">
                    {k} <button className="ml-2 hover:text-red-500"><X className="w-3 h-3" /></button>
                </span>
            ))}
        </div>
    </div>
);

const ReportGenerator = () => (
    <div className="bg-white p-8 rounded-xl border border-slate-200 shadow-sm text-center max-w-3xl mx-auto mt-10">
        <Layers className="w-16 h-16 text-emerald-500 mx-auto mb-4" />
        <h2 className="text-2xl font-bold text-slate-800 mb-2">Generate Press Clipping Report</h2>
        <p className="text-slate-500 mb-8 max-w-lg mx-auto">Compiles all saved cutouts from today's collections into a structured PDF with AI summaries and sentiment analysis.</p>
        <button className="px-8 py-3 bg-emerald-600 text-white rounded-xl font-bold hover:bg-emerald-700 transition shadow-lg shadow-emerald-500/20 flex items-center mx-auto">
            <Download className="w-5 h-5 mr-2" /> Generate PDF Report
        </button>
    </div>
);