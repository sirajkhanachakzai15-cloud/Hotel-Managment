import React, { useState } from 'react';
import { Save, Bell, Globe, DollarSign, Moon, Sun, Monitor } from 'lucide-react';
import { SystemSettings } from '../types';

export default function Settings() {
  const [settings, setSettings] = useState<SystemSettings>({
    hotelName: 'LuxStay Hotel & Spa',
    currency: 'USD',
    taxRate: 10,
    notifications: true,
    theme: 'Light'
  });

  const handleSave = () => {
    // Mock save functionality
    alert("Settings saved successfully!");
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">System Settings</h1>
          <p className="text-slate-500">Configure global preferences for your property.</p>
        </div>
        <button 
          onClick={handleSave}
          className="bg-slate-900 text-white px-6 py-2 rounded-lg font-medium hover:bg-slate-800 transition-colors flex items-center gap-2"
        >
          <Save size={18} />
          Save Changes
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Navigation Sidebar (Mock) */}
        <div className="col-span-1 space-y-2">
            <button className="w-full text-left px-4 py-2 rounded-lg bg-amber-50 text-amber-700 font-medium border-l-4 border-amber-500">General</button>
            <button className="w-full text-left px-4 py-2 rounded-lg text-slate-600 hover:bg-slate-50 font-medium">Notifications</button>
            <button className="w-full text-left px-4 py-2 rounded-lg text-slate-600 hover:bg-slate-50 font-medium">Integrations</button>
            <button className="w-full text-left px-4 py-2 rounded-lg text-slate-600 hover:bg-slate-50 font-medium">Security</button>
        </div>

        {/* Form Area */}
        <div className="col-span-1 md:col-span-2 space-y-6">
            
            {/* General Info Card */}
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                <h2 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                    <Globe size={20} className="text-slate-400" />
                    Property Information
                </h2>
                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Property Name</label>
                        <input 
                            type="text" 
                            value={settings.hotelName}
                            onChange={e => setSettings({...settings, hotelName: e.target.value})}
                            className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-amber-500/20"
                        />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                         <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Currency</label>
                            <div className="relative">
                                <DollarSign size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                                <select 
                                    value={settings.currency}
                                    onChange={e => setSettings({...settings, currency: e.target.value})}
                                    className="w-full pl-9 pr-4 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-amber-500/20 bg-white"
                                >
                                    <option>USD</option>
                                    <option>EUR</option>
                                    <option>GBP</option>
                                </select>
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Tax Rate (%)</label>
                            <input 
                                type="number" 
                                value={settings.taxRate}
                                onChange={e => setSettings({...settings, taxRate: Number(e.target.value)})}
                                className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-amber-500/20"
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* Appearance Card */}
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                <h2 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                    <Monitor size={20} className="text-slate-400" />
                    Appearance
                </h2>
                <div className="flex gap-4">
                    {['Light', 'Dark', 'System'].map(mode => (
                        <button
                            key={mode}
                            onClick={() => setSettings({...settings, theme: mode as any})}
                            className={`flex-1 p-4 rounded-xl border-2 flex flex-col items-center gap-2 transition-all ${
                                settings.theme === mode || (mode === 'System' && settings.theme !== 'Light' && settings.theme !== 'Dark')
                                ? 'border-amber-500 bg-amber-50 text-amber-700'
                                : 'border-slate-100 hover:border-slate-200 text-slate-500'
                            }`}
                        >
                            {mode === 'Light' ? <Sun size={24} /> : mode === 'Dark' ? <Moon size={24} /> : <Monitor size={24} />}
                            <span className="text-sm font-medium">{mode}</span>
                        </button>
                    ))}
                </div>
            </div>

            {/* Notifications Card */}
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                 <h2 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                    <Bell size={20} className="text-slate-400" />
                    Notifications
                </h2>
                <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
                    <div>
                        <p className="font-medium text-slate-900">Enable Email Alerts</p>
                        <p className="text-sm text-slate-500">Receive daily summary reports via email.</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                        <input 
                            type="checkbox" 
                            checked={settings.notifications}
                            onChange={e => setSettings({...settings, notifications: e.target.checked})}
                            className="sr-only peer" 
                        />
                        <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-amber-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-amber-500"></div>
                    </label>
                </div>
            </div>

        </div>
      </div>
    </div>
  );
}