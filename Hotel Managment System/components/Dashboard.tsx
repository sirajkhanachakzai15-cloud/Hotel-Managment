import React, { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { DollarSign, Users, BedDouble, Utensils, Sparkles, RefreshCw } from 'lucide-react';
import { DashboardStats, Room } from '../types';
import { INITIAL_ROOMS, REVENUE_DATA, generateExecutiveSummary } from '../services/api';

const StatCard = ({ title, value, subtext, icon: Icon, color }: any) => (
  <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
    <div className="flex justify-between items-start">
      <div>
        <p className="text-sm font-medium text-slate-500 mb-1">{title}</p>
        <h3 className="text-2xl font-bold text-slate-800">{value}</h3>
        <p className={`text-xs mt-1 ${subtext.includes('+') ? 'text-green-500' : 'text-slate-400'}`}>{subtext}</p>
      </div>
      <div className={`p-3 rounded-lg ${color}`}>
        <Icon size={20} className="text-white" />
      </div>
    </div>
  </div>
);

export default function Dashboard() {
  const [stats, setStats] = useState<DashboardStats>({
    revenue: 12450,
    occupancyRate: 78,
    checkInsToday: 14,
    pendingOrders: 5
  });
  const [aiSummary, setAiSummary] = useState<string>("");
  const [loadingAi, setLoadingAi] = useState(false);

  useEffect(() => {
    // Simulate real-time data update
    const interval = setInterval(() => {
      setStats(prev => ({
        ...prev,
        revenue: prev.revenue + Math.floor(Math.random() * 100),
        pendingOrders: Math.max(0, prev.pendingOrders + (Math.random() > 0.5 ? 1 : -1))
      }));
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleGenerateSummary = async () => {
    setLoadingAi(true);
    const summary = await generateExecutiveSummary(stats, INITIAL_ROOMS);
    setAiSummary(summary);
    setLoadingAi(false);
  };

  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Dashboard Overview</h1>
        <p className="text-slate-500">Welcome back, here's what's happening at LuxStay today.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Total Revenue" 
          value={`$${stats.revenue.toLocaleString()}`} 
          subtext="+12% from yesterday" 
          icon={DollarSign} 
          color="bg-emerald-500" 
        />
        <StatCard 
          title="Occupancy Rate" 
          value={`${stats.occupancyRate}%`} 
          subtext="+4% increase" 
          icon={BedDouble} 
          color="bg-blue-500" 
        />
        <StatCard 
          title="New Check-ins" 
          value={stats.checkInsToday} 
          subtext="Expected: 22" 
          icon={Users} 
          color="bg-purple-500" 
        />
        <StatCard 
          title="Kitchen Orders" 
          value={stats.pendingOrders} 
          subtext="Pending preparation" 
          icon={Utensils} 
          color="bg-orange-500" 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Chart */}
        <div className="lg:col-span-2 bg-white p-6 rounded-xl border border-slate-100 shadow-sm">
          <h3 className="text-lg font-bold text-slate-800 mb-6">Revenue Analytics</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={REVENUE_DATA}>
                <defs>
                  <linearGradient id="colorHotel" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorRest" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#f59e0b" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b'}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b'}} tickFormatter={(val) => `$${val/1000}k`} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#fff', borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  itemStyle={{ color: '#1e293b' }}
                />
                <Area type="monotone" dataKey="hotel" stroke="#3b82f6" strokeWidth={2} fillOpacity={1} fill="url(#colorHotel)" name="Hotel Rooms" />
                <Area type="monotone" dataKey="restaurant" stroke="#f59e0b" strokeWidth={2} fillOpacity={1} fill="url(#colorRest)" name="Restaurant" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* AI Assistant Widget */}
        <div className="bg-gradient-to-br from-slate-900 to-slate-800 p-6 rounded-xl shadow-xl text-white relative overflow-hidden">
           <div className="absolute top-0 right-0 p-32 bg-amber-500/10 rounded-full blur-3xl -mr-16 -mt-16"></div>
           
           <div className="relative z-10 flex flex-col h-full">
              <div className="flex items-center space-x-2 mb-4">
                 <Sparkles className="text-amber-400" size={20} />
                 <h3 className="font-bold text-lg">AI Executive Summary</h3>
              </div>
              
              <div className="flex-1 bg-white/5 rounded-lg p-4 mb-4 text-sm leading-relaxed text-slate-200 border border-white/10 overflow-y-auto">
                 {loadingAi ? (
                   <div className="flex items-center justify-center h-full space-x-2 text-amber-400">
                      <RefreshCw className="animate-spin" size={16} />
                      <span>Analyzing data...</span>
                   </div>
                 ) : aiSummary ? (
                   aiSummary
                 ) : (
                   "Click generate to get a real-time AI analysis of today's hotel performance."
                 )}
              </div>

              <button 
                onClick={handleGenerateSummary}
                disabled={loadingAi}
                className="w-full py-2 bg-amber-500 hover:bg-amber-600 text-white rounded-lg font-medium transition-colors flex items-center justify-center space-x-2 disabled:opacity-50"
              >
                <span>Generate Report</span>
              </button>
           </div>
        </div>
      </div>
    </div>
  );
}