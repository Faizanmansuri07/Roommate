import React, { useEffect } from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import Sidebar from "./Sidebar"
import { useUser } from '../../../Context/UserContext';
import { Bell, Search } from 'lucide-react';

const OrganizerLayout = () => {
    const {user} = useUser()
    const navigate = useNavigate()
    const location = useLocation()
    
    useEffect(() => {
      if(!user) {
        navigate("/")
      }
    },[])

    const getPageTitle = () => {
      const path = location.pathname.split('/').pop();
      if (!path || path === 'organizer') return 'Dashboard';
      return path.charAt(0).toUpperCase() + path.slice(1).replace('-', ' ');
    }

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden font-sans">
      <Sidebar />
      
      <div className="flex-1 flex flex-col overflow-hidden w-full">
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 shrink-0 z-10 shadow-sm shadow-slate-100/50">
          <div className="flex items-center gap-4">
            <h1 className="text-xl font-bold text-slate-800">{getPageTitle()}</h1>
          </div>
          
          <div className="flex items-center gap-6">
            <div className="relative hidden md:block">
              <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input 
                type="text" 
                placeholder="Search..." 
                className="pl-10 pr-4 py-2 bg-slate-100 border-none rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 w-64 transition-all"
              />
            </div>
            
            <button className="relative p-2 text-slate-500 hover:text-indigo-600 transition-colors bg-slate-50 hover:bg-indigo-50 rounded-full">
              <Bell size={20} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 rounded-full border border-white"></span>
            </button>
            
            <div className="h-8 w-px bg-slate-200 mx-1 hidden sm:block"></div>
            
            <div className="flex items-center gap-3">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-bold text-slate-700 leading-none">{user?.name || 'Organizer'}</p>
                <p className="text-xs text-slate-500 mt-1">{user?.email || 'Admin Account'}</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold border border-indigo-200 shadow-sm">
                {user?.name?.charAt(0).toUpperCase() || 'O'}
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-8 relative">
          <div className="max-w-7xl mx-auto">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

export default OrganizerLayout;