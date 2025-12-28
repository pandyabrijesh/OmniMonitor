import React, { useState, useRef } from 'react';
import { ElectronicView, TVChannel } from '../../types';
import { HomeDashboard } from '../HomeDashboard';
import { Plus, X, Maximize, Target, Activity, Play, Pause, Save, FileText, Upload, Loader2, Camera } from 'lucide-react';
import { AIAssistant } from '../AIAssistant';
import { analyzeImage } from '../../services/geminiService';

interface ElectronicAppProps {
    view: ElectronicView;
}

const MOCK_CHANNELS: TVChannel[] = [
    { id: '1', name: 'CNN Global', url: 'https://youtube.com/cnn', status: 'Active', regions: [{ id: 'r1', x: 10, y: 80, width: 80, height: 15, name: 'Ticker' }] },
    { id: '2', name: 'Sandesh News (Guj)', url: 'https://youtube.com/sandesh', status: 'Active', regions: [] },
];

export const ElectronicApp: React.FC<ElectronicAppProps> = ({ view }) => {
    const [channels, setChannels] = useState<TVChannel[]>(MOCK_CHANNELS);
    
    const renderContent = () => {
        switch (view) {
            case ElectronicView.CHANNELS: return <ChannelConfig channels={channels} setChannels={setChannels} />;
            case ElectronicView.LIVE_MONITOR: return <LiveMonitor channels={channels} />;
            case ElectronicView.INCIDENTS: return <IncidentLog />;
            case ElectronicView.REPORTS: return <ReportsView />;
            case ElectronicView.DASHBOARD: 
            default: return <HomeDashboard />;
        }
    };

    return <div className="animate-fade-in">{renderContent()}</div>;
};

// --- Sub Components ---

const ChannelConfig: React.FC<{ channels: TVChannel[], setChannels: any }> = ({ channels, setChannels }) => {
    const [isAdding, setIsAdding] = useState(false);
    const [newChannel, setNewChannel] = useState({ name: '', url: '' });
    const [editingRegion, setEditingRegion] = useState<string | null>(null);

    const handleAdd = () => {
        if (newChannel.name && newChannel.url) {
            setChannels([...channels, { id: Date.now().toString(), ...newChannel, status: 'Active', regions: [] }]);
            setIsAdding(false);
            setNewChannel({ name: '', url: '' });
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-slate-800">Channel Configuration</h2>
                <button onClick={() => setIsAdding(true)} className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
                    <Plus className="w-4 h-4 mr-2" /> Add Channel
                </button>
            </div>

            {isAdding && (
                <div className="bg-white p-6 rounded-xl border border-blue-100 shadow-lg mb-6 animate-slide-down">
                    <h3 className="font-semibold text-lg mb-4">Add New YouTube Source</h3>
                    <div className="grid grid-cols-2 gap-4 mb-4">
                        <input 
                            placeholder="Channel Name" 
                            className="p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                            value={newChannel.name} onChange={e => setNewChannel({...newChannel, name: e.target.value})}
                        />
                        <input 
                            placeholder="YouTube Live URL" 
                            className="p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                            value={newChannel.url} onChange={e => setNewChannel({...newChannel, url: e.target.value})}
                        />
                    </div>
                    <div className="flex justify-end space-x-3">
                        <button onClick={() => setIsAdding(false)} className="px-4 py-2 text-slate-500 hover:bg-slate-50 rounded-lg">Cancel</button>
                        <button onClick={handleAdd} className="px-4 py-2 bg-blue-600 text-white rounded-lg">Save Channel</button>
                    </div>
                </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {channels.map(channel => (
                    <div key={channel.id} className="bg-white rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-all">
                        <div className="aspect-video bg-slate-900 relative group">
                            {/* Mock Thumbnail */}
                            <div className="absolute inset-0 flex items-center justify-center text-slate-500">
                                <span className="text-xs">Live Stream Preview</span>
                            </div>
                            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center space-y-2">
                                <button 
                                    onClick={() => setEditingRegion(channel.id)}
                                    className="px-4 py-2 bg-white/20 hover:bg-white/30 text-white rounded-full backdrop-blur-sm flex items-center text-sm"
                                >
                                    <Target className="w-4 h-4 mr-2" /> Configure Regions
                                </button>
                            </div>
                        </div>
                        <div className="p-4">
                            <div className="flex justify-between items-start">
                                <div>
                                    <h3 className="font-bold text-slate-800">{channel.name}</h3>
                                    <p className="text-xs text-slate-500 truncate max-w-[200px]">{channel.url}</p>
                                </div>
                                <span className={`px-2 py-1 text-[10px] font-bold uppercase rounded-full ${channel.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-500'}`}>
                                    {channel.status}
                                </span>
                            </div>
                            <div className="mt-4 flex items-center text-xs text-slate-500">
                                <Maximize className="w-3 h-3 mr-1" />
                                {channel.regions.length} Regions monitored
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Region Editor Modal (Mock) */}
            {editingRegion && (
                <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-8">
                    <div className="bg-white rounded-xl w-full max-w-5xl h-[80vh] flex flex-col overflow-hidden">
                        <div className="flex justify-between items-center p-4 border-b">
                            <h3 className="font-bold text-lg">Region Configuration</h3>
                            <button onClick={() => setEditingRegion(null)}><X className="w-6 h-6" /></button>
                        </div>
                        <div className="flex-1 bg-slate-100 relative overflow-hidden flex items-center justify-center">
                            <div className="w-[800px] h-[450px] bg-slate-800 relative shadow-2xl">
                                <img src="https://picsum.photos/800/450" className="w-full h-full object-cover opacity-50" />
                                {/* Mock Overlay Regions */}
                                <div className="absolute top-[350px] left-0 right-0 h-[80px] border-2 border-dashed border-yellow-400 bg-yellow-400/20 flex items-center justify-center">
                                    <span className="text-yellow-400 font-bold bg-black/50 px-2 rounded">Ticker Region (Drag to resize)</span>
                                </div>
                            </div>
                        </div>
                        <div className="p-4 border-t flex justify-between items-center bg-slate-50">
                            <p className="text-sm text-slate-500">Draw boxes around areas you want to OCR (Tickers, Headlines, Logos).</p>
                            <button onClick={() => setEditingRegion(null)} className="px-6 py-2 bg-blue-600 text-white rounded-lg flex items-center">
                                <Save className="w-4 h-4 mr-2" /> Save Regions
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

const LiveMonitor: React.FC<{ channels: TVChannel[] }> = ({ channels }) => {
    const [selectedChannel, setSelectedChannel] = useState(channels[0]);
    const [isMonitoring, setIsMonitoring] = useState(false);
    const [capturedImage, setCapturedImage] = useState<string | null>(null);
    const [analysis, setAnalysis] = useState<any | null>(null);
    const [analyzing, setAnalyzing] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

    // Simulate "Capturing a frame" by letting user upload a screenshot for testing
    const handleCaptureFrame = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setAnalyzing(true);
            const reader = new FileReader();
            reader.onloadend = async () => {
                const base64 = reader.result as string;
                setCapturedImage(base64);
                // Extract pure base64
                const base64Data = base64.split(',')[1];
                const result = await analyzeImage(base64Data, file.type);
                setAnalysis(result);
                setAnalyzing(false);
            };
            reader.readAsDataURL(file);
        }
    };

    return (
        <div className="h-[calc(100vh-140px)] flex flex-col md:flex-row gap-6">
            <div className="flex-1 flex flex-col space-y-4">
                <div className="flex justify-between items-center">
                     <select 
                        className="p-2 border rounded-lg bg-white font-medium text-slate-700"
                        value={selectedChannel?.id}
                        onChange={(e) => setSelectedChannel(channels.find(c => c.id === e.target.value) || channels[0])}
                    >
                        {channels.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                    </select>

                    <div className="flex items-center space-x-2">
                        <button 
                            onClick={() => fileInputRef.current?.click()}
                            className="flex items-center px-4 py-2 bg-slate-800 text-white rounded-lg text-sm font-medium hover:bg-slate-700"
                        >
                            <Camera className="w-4 h-4 mr-2" /> Sim. Capture Frame
                        </button>
                        <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={handleCaptureFrame} />
                        
                        <button 
                            onClick={() => setIsMonitoring(!isMonitoring)}
                            className={`flex items-center px-6 py-2 rounded-lg font-bold text-white transition-all ${isMonitoring ? 'bg-red-500 hover:bg-red-600 animate-pulse' : 'bg-green-600 hover:bg-green-700'}`}
                        >
                            {isMonitoring ? <><Pause className="w-4 h-4 mr-2" /> Stop Monitoring</> : <><Play className="w-4 h-4 mr-2" /> Start Monitoring</>}
                        </button>
                    </div>
                </div>

                <div className="flex-1 bg-black rounded-2xl overflow-hidden relative shadow-2xl border border-slate-800">
                    {capturedImage ? (
                        <img src={capturedImage} className="w-full h-full object-contain" />
                    ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center text-slate-600 bg-slate-900">
                            <Activity className="w-16 h-16 mb-4 opacity-20" />
                            <p>Stream Offline. Start Monitoring or Simulate Capture.</p>
                        </div>
                    )}
                    
                    {isMonitoring && (
                        <div className="absolute top-4 right-4 flex items-center space-x-2 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10">
                            <div className="w-2 h-2 bg-red-500 rounded-full animate-ping"></div>
                            <span className="text-xs font-mono text-white">LIVE REC</span>
                        </div>
                    )}
                </div>
            </div>

            <div className="w-full md:w-96 bg-white rounded-2xl border border-slate-200 shadow-sm flex flex-col overflow-hidden">
                <div className="p-4 border-b bg-slate-50 font-bold text-slate-700 flex items-center">
                    <Activity className="w-4 h-4 mr-2 text-blue-500" />
                    Live Analysis Stream
                </div>
                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                    {analyzing ? (
                        <div className="flex flex-col items-center justify-center h-40">
                            <Loader2 className="w-8 h-8 text-blue-500 animate-spin mb-2" />
                            <span className="text-xs text-blue-600">Performing OCR & Analysis...</span>
                        </div>
                    ) : analysis ? (
                        <>
                            <div className="bg-slate-50 p-3 rounded-lg border border-slate-100">
                                <span className="text-[10px] text-slate-400 font-mono">OCR DETECTED</span>
                                <p className="text-sm font-medium text-slate-800 mt-1 italic">"{analysis.ocrText}"</p>
                            </div>
                            
                            <div className="bg-slate-50 p-3 rounded-lg border border-slate-100">
                                <span className="text-[10px] text-slate-400 font-mono">AI SUMMARY</span>
                                <p className="text-sm text-slate-600 mt-1">{analysis.summary}</p>
                            </div>

                            <div className={`p-3 rounded-lg border ${analysis.sentimentScore > 0 ? 'bg-green-50 border-green-100 text-green-700' : 'bg-red-50 border-red-100 text-red-700'}`}>
                                <div className="flex justify-between items-center mb-1">
                                    <span className="text-xs font-bold uppercase">Sentiment Score</span>
                                    <span className="font-bold">{analysis.sentimentScore.toFixed(2)}</span>
                                </div>
                                <div className="w-full h-1.5 bg-black/10 rounded-full overflow-hidden">
                                    <div 
                                        className={`h-full ${analysis.sentimentScore > 0 ? 'bg-green-500' : 'bg-red-500'}`} 
                                        style={{ width: `${Math.abs(analysis.sentimentScore) * 100}%` }}
                                    ></div>
                                </div>
                            </div>

                            <div className="bg-slate-50 p-3 rounded-lg border border-slate-100">
                                <span className="text-[10px] text-slate-400 font-mono">ENTITIES</span>
                                <div className="flex flex-wrap gap-1 mt-1">
                                    {analysis.keyEntities.map((e: string, i: number) => (
                                        <span key={i} className="text-[10px] px-1.5 py-0.5 bg-white border rounded text-slate-600">{e}</span>
                                    ))}
                                </div>
                            </div>
                        </>
                    ) : (
                        <div className="h-full flex flex-col items-center justify-center text-slate-400 text-sm text-center px-8">
                            <Upload className="w-8 h-8 mb-2 opacity-30" />
                            <p>Capture a frame or upload a screenshot (with English or Gujarati text) to see real-time OCR analysis.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

const IncidentLog = () => (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-6 border-b flex justify-between items-center">
            <h2 className="text-lg font-bold text-slate-800">Captured Incidents</h2>
            <button className="text-blue-600 text-sm font-medium">Export CSV</button>
        </div>
        <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-slate-500 font-medium">
                <tr>
                    <th className="px-6 py-4">Time</th>
                    <th className="px-6 py-4">Channel</th>
                    <th className="px-6 py-4">Detected Text</th>
                    <th className="px-6 py-4">Type</th>
                    <th className="px-6 py-4">Sentiment</th>
                    <th className="px-6 py-4">Action</th>
                </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
                {[1, 2, 3].map(i => (
                    <tr key={i} className="hover:bg-slate-50 transition">
                        <td className="px-6 py-4 text-slate-500">10:{30 + i} AM</td>
                        <td className="px-6 py-4 font-medium">CNN Global</td>
                        <td className="px-6 py-4 max-w-xs truncate">Breaking: Protests erupt in downtown square over new policy...</td>
                        <td className="px-6 py-4"><span className="px-2 py-1 bg-red-100 text-red-700 rounded text-xs font-bold">CRITICAL</span></td>
                        <td className="px-6 py-4 text-red-600 font-bold">Negative</td>
                        <td className="px-6 py-4"><button className="text-blue-600 hover:underline">View</button></td>
                    </tr>
                ))}
            </tbody>
        </table>
    </div>
);

const ReportsView = () => (
    <div className="max-w-4xl mx-auto space-y-8">
        <div className="bg-white p-8 rounded-xl border border-slate-200 shadow-sm text-center">
            <FileText className="w-16 h-16 text-blue-500 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-slate-800 mb-2">Daily Electronic Media Report</h2>
            <p className="text-slate-500 mb-8">Generate a comprehensive PDF including all captured incidents, sentiment analysis, and channel coverage stats for today.</p>
            <button className="px-8 py-3 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition shadow-lg shadow-blue-500/20">
                Generate & Download PDF
            </button>
        </div>
    </div>
);