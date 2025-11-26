import React, { useState } from 'react';
import { Search, Plus, Filter, MoreVertical, Edit3, Trash2, CheckCircle, Clock, AlertTriangle, XCircle, Sparkles, Loader2 } from 'lucide-react';
import { Room, RoomStatus, RoomType } from '../types';
import { INITIAL_ROOMS, generateRoomDescription } from '../services/api';

const StatusBadge = ({ status }: { status: RoomStatus }) => {
  const styles = {
    [RoomStatus.AVAILABLE]: 'bg-green-100 text-green-700 border-green-200',
    [RoomStatus.OCCUPIED]: 'bg-blue-100 text-blue-700 border-blue-200',
    [RoomStatus.CLEANING]: 'bg-orange-100 text-orange-700 border-orange-200',
    [RoomStatus.MAINTENANCE]: 'bg-red-100 text-red-700 border-red-200',
  };
  return (
    <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium border ${styles[status]}`}>
      {status}
    </span>
  );
};

export default function RoomManager() {
  const [rooms, setRooms] = useState<Room[]>(INITIAL_ROOMS);
  const [filterStatus, setFilterStatus] = useState<string>('All');
  const [isEditing, setIsEditing] = useState<Room | null>(null); // For AI modal
  const [aiLoading, setAiLoading] = useState(false);
  const [generatedDesc, setGeneratedDesc] = useState("");

  const filteredRooms = filterStatus === 'All' 
    ? rooms 
    : rooms.filter(r => r.status === filterStatus);

  const handleGenerateDesc = async (room: Room) => {
    setAiLoading(true);
    const desc = await generateRoomDescription(room.type, ["Ocean View", "King Bed", "Mini Bar", "Smart TV"]);
    setGeneratedDesc(desc);
    setAiLoading(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
           <h1 className="text-2xl font-bold text-slate-900">Room Management</h1>
           <p className="text-slate-500">Manage availability, pricing, and housekeeping.</p>
        </div>
        <button className="bg-slate-900 hover:bg-slate-800 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors shadow-lg shadow-slate-900/20">
          <Plus size={18} />
          <span>Add New Room</span>
        </button>
      </div>

      {/* Filters & Search */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col md:flex-row gap-4 items-center">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
          <input 
            type="text" 
            placeholder="Search room number or guest..." 
            className="w-full pl-10 pr-4 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-amber-500/50"
          />
        </div>
        <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0">
          {['All', ...Object.values(RoomStatus)].map((status) => (
            <button
              key={status}
              onClick={() => setFilterStatus(status)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                filterStatus === status 
                  ? 'bg-slate-900 text-white' 
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {/* Room Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredRooms.map((room) => (
          <div key={room.id} className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-all group">
            <div className="relative h-48 overflow-hidden">
               <img src={room.imageUrl} alt={`Room ${room.number}`} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
               <div className="absolute top-3 right-3">
                 <StatusBadge status={room.status} />
               </div>
               <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/70 to-transparent p-4">
                  <h3 className="text-white font-bold text-lg">Room {room.number}</h3>
                  <p className="text-white/80 text-sm">{room.type}</p>
               </div>
            </div>
            
            <div className="p-5">
              <div className="flex justify-between items-center mb-4">
                 <span className="text-2xl font-bold text-slate-900">${room.price}<span className="text-sm font-normal text-slate-400">/night</span></span>
                 <div className="flex gap-1">
                    <button className="p-2 hover:bg-slate-100 rounded-full text-slate-500 transition-colors" title="Edit">
                        <Edit3 size={18} />
                    </button>
                    <button 
                        className="p-2 hover:bg-amber-50 rounded-full text-amber-500 transition-colors" 
                        title="AI Description"
                        onClick={() => setIsEditing(room)}
                    >
                        <Sparkles size={18} />
                    </button>
                 </div>
              </div>

              {room.guestName && (
                <div className="bg-slate-50 p-3 rounded-lg border border-slate-100 mb-4">
                   <p className="text-xs text-slate-400 uppercase font-semibold mb-1">Current Guest</p>
                   <div className="flex items-center justify-between">
                      <span className="text-slate-700 font-medium">{room.guestName}</span>
                      <span className="text-xs text-slate-400">Checkout: {room.checkOutDate || 'TBD'}</span>
                   </div>
                </div>
              )}

              <div className="grid grid-cols-2 gap-2 mt-2">
                {room.status === RoomStatus.AVAILABLE ? (
                  <button className="col-span-2 w-full py-2 rounded-lg bg-slate-900 text-white font-medium hover:bg-slate-800 transition-colors">
                    Book Now
                  </button>
                ) : (
                   <>
                    <button className="py-2 rounded-lg border border-slate-200 text-slate-600 font-medium hover:bg-slate-50 transition-colors">
                        Check Out
                    </button>
                    <button className="py-2 rounded-lg border border-slate-200 text-slate-600 font-medium hover:bg-slate-50 transition-colors">
                        Service
                    </button>
                   </>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

       {/* AI Modal */}
       {isEditing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
           <div className="bg-white rounded-2xl w-full max-w-lg shadow-2xl p-6 relative animate-fade-in">
              <button onClick={() => { setIsEditing(null); setGeneratedDesc(""); }} className="absolute top-4 right-4 text-slate-400 hover:text-slate-600">
                  <XCircle size={24} />
              </button>
              <h2 className="text-xl font-bold mb-2 flex items-center gap-2">
                 <Sparkles className="text-amber-500" />
                 AI Room Marketing
              </h2>
              <p className="text-slate-500 mb-4">Generate compelling descriptions for Room {isEditing.number} ({isEditing.type}).</p>
              
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 min-h-[100px] mb-4">
                  {aiLoading ? (
                      <div className="flex items-center justify-center h-full text-slate-400 gap-2">
                          <Loader2 className="animate-spin" /> Generating...
                      </div>
                  ) : generatedDesc ? (
                      <p className="text-slate-700 leading-relaxed">{generatedDesc}</p>
                  ) : (
                      <p className="text-slate-400 italic">Description will appear here...</p>
                  )}
              </div>

              <div className="flex gap-3">
                 <button 
                    onClick={() => handleGenerateDesc(isEditing)}
                    className="flex-1 bg-amber-500 hover:bg-amber-600 text-white py-2.5 rounded-lg font-medium transition-colors"
                 >
                    Generate with AI
                 </button>
                 {generatedDesc && (
                     <button className="flex-1 border border-slate-200 hover:bg-slate-50 text-slate-700 py-2.5 rounded-lg font-medium transition-colors">
                        Save Description
                     </button>
                 )}
              </div>
           </div>
        </div>
      )}
    </div>
  );
}