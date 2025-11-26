import React, { useState } from 'react';
import { LayoutDashboard, BedDouble, UtensilsCrossed, Users, Settings, LogOut, Menu, X, Bell, Package } from 'lucide-react';
import { useLocation, Link, useNavigate } from 'react-router-dom';

const SidebarItem = ({ icon: Icon, label, path, active, onClick }: any) => (
  <Link
    to={path}
    onClick={onClick}
    className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 group ${
      active 
        ? 'bg-amber-500 text-white shadow-lg shadow-amber-500/30' 
        : 'text-slate-400 hover:bg-slate-800 hover:text-white'
    }`}
  >
    <Icon size={20} className={active ? 'text-white' : 'text-slate-400 group-hover:text-white'} />
    <span className="font-medium">{label}</span>
  </Link>
);

export default function Layout({ children }: { children: React.ReactNode }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);

  const handleLogout = () => {
    localStorage.removeItem('isAuthenticated');
    localStorage.removeItem('userEmail');
    navigate('/login');
  };

  const navItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
    { icon: BedDouble, label: 'Room Management', path: '/rooms' },
    { icon: UtensilsCrossed, label: 'Restaurant & POS', path: '/restaurant' },
    { icon: Package, label: 'Inventory & Stock', path: '/inventory' },
    { icon: Users, label: 'Staff & Guests', path: '/users' },
    { icon: Settings, label: 'Settings', path: '/settings' },
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex overflow-hidden">
      {/* Sidebar for Desktop */}
      <aside className="hidden lg:flex flex-col w-64 bg-slate-900 border-r border-slate-800 shadow-2xl z-20 print:hidden">
        <div className="p-6 flex items-center space-x-2">
          <div className="w-8 h-8 bg-gradient-to-tr from-amber-400 to-orange-600 rounded-lg flex items-center justify-center shadow-lg shadow-amber-500/20">
            <span className="text-white font-bold text-lg">L</span>
          </div>
          <span className="text-2xl font-bold text-white tracking-tight">LuxStay</span>
        </div>

        <nav className="flex-1 px-4 py-4 space-y-2">
          {navItems.map((item) => (
            <SidebarItem 
              key={item.path} 
              {...item} 
              active={location.pathname === item.path}
            />
          ))}
        </nav>

        <div className="p-4 border-t border-slate-800">
          <button 
            onClick={handleLogout}
            className="flex items-center space-x-3 px-4 py-3 text-slate-400 hover:text-red-400 transition-colors w-full"
          >
            <LogOut size={20} />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Mobile Sidebar Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-black/50 lg:hidden" onClick={toggleMobileMenu}>
          <div className="absolute left-0 top-0 h-full w-64 bg-slate-900 shadow-2xl p-4 flex flex-col" onClick={e => e.stopPropagation()}>
             <div className="flex justify-between items-center mb-8">
                <span className="text-2xl font-bold text-white">LuxStay</span>
                <button onClick={toggleMobileMenu} className="text-slate-400"><X size={24}/></button>
             </div>
             <nav className="space-y-2 flex-1">
              {navItems.map((item) => (
                <SidebarItem 
                  key={item.path} 
                  {...item} 
                  active={location.pathname === item.path}
                  onClick={toggleMobileMenu}
                />
              ))}
            </nav>
            <div className="border-t border-slate-800 pt-4">
                <button 
                    onClick={handleLogout}
                    className="flex items-center space-x-3 px-4 py-3 text-slate-400 hover:text-red-400 transition-colors w-full"
                >
                    <LogOut size={20} />
                    <span>Sign Out</span>
                </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden relative">
        {/* Top Header */}
        <header className="h-16 glass-panel border-b border-slate-200 flex items-center justify-between px-6 z-10 print:hidden">
          <button onClick={toggleMobileMenu} className="lg:hidden text-slate-600">
            <Menu size={24} />
          </button>
          
          <div className="flex items-center space-x-4 ml-auto">
             <div className="relative">
                <Bell size={20} className="text-slate-600 hover:text-slate-800 cursor-pointer" />
                <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span>
             </div>
             <div className="flex items-center space-x-3 border-l border-slate-200 pl-4">
                <div className="text-right hidden md:block">
                   <p className="text-sm font-semibold text-slate-800">Admin User</p>
                   <p className="text-xs text-slate-500">General Manager</p>
                </div>
                <div className="w-9 h-9 rounded-full bg-slate-200 overflow-hidden border border-white shadow-sm">
                   <img src="https://picsum.photos/100/100" alt="Avatar" className="w-full h-full object-cover" />
                </div>
             </div>
          </div>
        </header>

        {/* Scrollable Content Area */}
        <div className="flex-1 overflow-auto p-4 md:p-8 relative">
           {children}
        </div>
      </main>
    </div>
  );
}