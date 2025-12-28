import React from 'react';
import { Activity, Users, AlertTriangle, FileText, ArrowUpRight } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Mon', electronic: 4000, social: 2400, print: 2400 },
  { name: 'Tue', electronic: 3000, social: 1398, print: 2210 },
  { name: 'Wed', electronic: 2000, social: 9800, print: 2290 },
  { name: 'Thu', electronic: 2780, social: 3908, print: 2000 },
  { name: 'Fri', electronic: 1890, social: 4800, print: 2181 },
  { name: 'Sat', electronic: 2390, social: 3800, print: 2500 },
  { name: 'Sun', electronic: 3490, social: 4300, print: 2100 },
];

const StatCard = ({ title, value, change, icon: Icon, color }: any) => (
    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
        <div className="flex justify-between items-start mb-4">
            <div className={`p-3 rounded-lg ${color} bg-opacity-10`}>
                <Icon className={`w-6 h-6 ${color.replace('bg-', 'text-')}`} />
            </div>
            <span className={`flex items-center text-xs font-bold ${change >= 0 ? 'text-green-600' : 'text-red-600'} bg-green-50 px-2 py-1 rounded-full`}>
                {change > 0 ? '+' : ''}{change}%
                <ArrowUpRight className="w-3 h-3 ml-1" />
            </span>
        </div>
        <h3 className="text-slate-500 text-sm font-medium">{title}</h3>
        <p className="text-2xl font-bold text-slate-800 mt-1">{value}</p>
    </div>
);

export const HomeDashboard: React.FC = () => {
    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-2xl font-bold text-slate-800">Executive Overview</h1>
                <p className="text-slate-500">Real-time cross-channel media intelligence</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard title="Total Mentions" value="124.5K" change={12} icon={Activity} color="text-blue-600 bg-blue-600" />
                <StatCard title="Social Reach" value="4.2M" change={8.5} icon={Users} color="text-indigo-600 bg-indigo-600" />
                <StatCard title="Critical Alerts" value="14" change={-5} icon={AlertTriangle} color="text-red-600 bg-red-600" />
                <StatCard title="Total Articles" value="856" change={2.1} icon={FileText} color="text-emerald-600 bg-emerald-600" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                    <h3 className="font-bold text-slate-800 mb-6">Media Volume Trends</h3>
                    <div className="h-72">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={data}>
                                <defs>
                                    <linearGradient id="colorSocial" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#6366f1" stopOpacity={0.1}/>
                                        <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                                    </linearGradient>
                                    <linearGradient id="colorElec" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1}/>
                                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                                <Tooltip contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}} />
                                <Area type="monotone" dataKey="social" stroke="#6366f1" strokeWidth={2} fillOpacity={1} fill="url(#colorSocial)" />
                                <Area type="monotone" dataKey="electronic" stroke="#3b82f6" strokeWidth={2} fillOpacity={1} fill="url(#colorElec)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                    <h3 className="font-bold text-slate-800 mb-4">Top Sources</h3>
                    <div className="space-y-4">
                        {[
                            { name: 'YouTube', val: 78, color: 'bg-red-500' },
                            { name: 'Twitter / X', val: 64, color: 'bg-black' },
                            { name: 'Online News', val: 45, color: 'bg-blue-500' },
                            { name: 'LinkedIn', val: 32, color: 'bg-blue-700' },
                        ].map((item) => (
                            <div key={item.name}>
                                <div className="flex justify-between text-sm mb-1">
                                    <span className="font-medium text-slate-700">{item.name}</span>
                                    <span className="text-slate-500">{item.val}%</span>
                                </div>
                                <div className="w-full bg-slate-100 rounded-full h-2">
                                    <div className={`h-2 rounded-full ${item.color}`} style={{ width: `${item.val}%` }}></div>
                                </div>
                            </div>
                        ))}
                    </div>
                    
                    <div className="mt-8 pt-6 border-t border-slate-100">
                        <div className="p-4 bg-indigo-50 rounded-lg border border-indigo-100">
                             <h4 className="text-sm font-bold text-indigo-900 mb-2">AI Insight</h4>
                             <p className="text-xs text-indigo-800 leading-relaxed">
                                Social volume spiked on Wednesday due to a viral tech review. Sentiment remains largely positive across electronic media channels.
                             </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};