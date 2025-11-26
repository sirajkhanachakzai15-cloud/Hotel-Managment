import React, { useState } from 'react';
import { Search, Plus, Mail, Phone, Calendar, Star, MoreHorizontal, Shield, User } from 'lucide-react';
import { INITIAL_STAFF, INITIAL_GUESTS } from '../services/api';

export default function UserManagement() {
  const [activeTab, setActiveTab] = useState<'staff' | 'guests'>('staff');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredStaff = INITIAL_STAFF.filter(s => s.name.toLowerCase().includes(searchTerm.toLowerCase()));
  const filteredGuests = INITIAL_GUESTS.filter(g => g.name.toLowerCase().includes(searchTerm.toLowerCase()));

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
           <h1 className="text-2xl font-bold text-slate-900">User Management</h1>
           <p className="text-slate-500">Manage staff roles and guest profiles.</p>
        </div>
        <div className="flex gap-2">
            <button 
                onClick={() => setActiveTab('staff')}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${activeTab === 'staff' ? 'bg-slate-900 text-white' : 'bg-white text-slate-600 hover:bg-slate-50'}`}
            >
                Staff
            </button>
            <button 
                onClick={() => setActiveTab('guests')}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${activeTab === 'guests' ? 'bg-slate-900 text-white' : 'bg-white text-slate-600 hover:bg-slate-50'}`}
            >
                Guests
            </button>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        {/* Toolbar */}
        <div className="p-4 border-b border-slate-100 flex flex-col md:flex-row gap-4 justify-between items-center">
             <div className="relative w-full md:w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input 
                    type="text" 
                    placeholder={`Search ${activeTab}...`} 
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/50"
                />
             </div>
             <button className="flex items-center gap-2 bg-amber-500 hover:bg-amber-600 text-white px-4 py-2 rounded-lg transition-colors text-sm font-medium">
                <Plus size={16} />
                <span>Add {activeTab === 'staff' ? 'Staff' : 'Guest'}</span>
             </button>
        </div>

        {/* Content */}
        <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
                <thead>
                    <tr className="bg-slate-50 text-slate-500 text-xs uppercase tracking-wider border-b border-slate-100">
                        <th className="px-6 py-4 font-semibold">Name</th>
                        <th className="px-6 py-4 font-semibold">{activeTab === 'staff' ? 'Role' : 'Contact'}</th>
                        <th className="px-6 py-4 font-semibold">{activeTab === 'staff' ? 'Schedule' : 'Status'}</th>
                        <th className="px-6 py-4 font-semibold">{activeTab === 'staff' ? 'Status' : 'Loyalty'}</th>
                        <th className="px-6 py-4 font-semibold text-right">Actions</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                    {activeTab === 'staff' ? (
                        filteredStaff.map(staff => (
                            <tr key={staff.id} className="hover:bg-slate-50/50 transition-colors">
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-3">
                                        <img src={staff.avatar} alt={staff.name} className="w-10 h-10 rounded-full object-cover" />
                                        <div>
                                            <p className="font-medium text-slate-900">{staff.name}</p>
                                            <p className="text-xs text-slate-400">ID: {staff.id}</p>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-4 text-slate-600">
                                    <div className="flex items-center gap-2">
                                        <Shield size={14} className="text-slate-400" />
                                        {staff.role}
                                    </div>
                                </td>
                                <td className="px-6 py-4 text-slate-600">
                                    <div className="flex items-center gap-2">
                                        <Calendar size={14} className="text-slate-400" />
                                        {staff.schedule}
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                                        staff.status === 'Active' ? 'bg-green-100 text-green-700' :
                                        staff.status === 'On Leave' ? 'bg-yellow-100 text-yellow-700' :
                                        'bg-slate-100 text-slate-600'
                                    }`}>
                                        {staff.status}
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <button className="text-slate-400 hover:text-slate-600 p-1">
                                        <MoreHorizontal size={20} />
                                    </button>
                                </td>
                            </tr>
                        ))
                    ) : (
                        filteredGuests.map(guest => (
                            <tr key={guest.id} className="hover:bg-slate-50/50 transition-colors">
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center text-amber-600 font-bold">
                                            {guest.name.charAt(0)}
                                        </div>
                                        <div>
                                            <p className="font-medium text-slate-900">{guest.name}</p>
                                            <p className="text-xs text-slate-400">Last Visit: {guest.lastVisit}</p>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <div className="flex flex-col text-sm text-slate-600">
                                        <span className="flex items-center gap-1"><Mail size={12}/> {guest.email}</span>
                                        <span className="flex items-center gap-1"><Phone size={12}/> {guest.phone}</span>
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                     <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                                        guest.status === 'Checked In' ? 'bg-blue-100 text-blue-700' :
                                        guest.status === 'Checked Out' ? 'bg-slate-100 text-slate-600' :
                                        'bg-purple-100 text-purple-700'
                                    }`}>
                                        {guest.status}
                                    </span>
                                </td>
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-1 text-amber-500 font-medium">
                                        <Star size={14} fill="currentColor" />
                                        {guest.loyaltyPoints} pts
                                    </div>
                                    <p className="text-xs text-slate-400 mt-0.5">Spent: ${guest.totalSpent}</p>
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <button className="text-slate-400 hover:text-slate-600 p-1">
                                        <MoreHorizontal size={20} />
                                    </button>
                                </td>
                            </tr>
                        ))
                    )}
                </tbody>
            </table>
        </div>
      </div>
    </div>
  );
}