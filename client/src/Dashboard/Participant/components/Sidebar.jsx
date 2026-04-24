import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, ClipboardList, Search, MessageSquare, User, LogOut, CheckCircle2 } from 'lucide-react';
import useFetch from '../../../Hooks/useFetch';

const Sidebar = () => {
  const menuItems = [
    { path: 'overview', name: 'Dashboard', icon: LayoutDashboard },
    { path: 'joined', name: 'Joined Events', icon: CheckCircle2 },
    { path: 'tasks', name: 'My Tasks', icon: ClipboardList },
    { path: 'explore', name: 'Explore Events', icon: Search },
    { path: 'chat', name: 'Event Chat', icon: MessageSquare },
    { path: 'profile', name: 'My Profile', icon: User },
  ];
  
  const { fetchData } = useFetch();
  const navigate = useNavigate();

  async function handleLogout() {
      const data = await fetchData("http://localhost:5000/api/user/logout" ,"post")
      if(data.success) {
        navigate("/")
      }
  }

  return (
    <aside className="w-[260px] h-full bg-white border-r border-slate-200 flex flex-col shrink-0">
      <div className="h-16 flex items-center px-6 border-b border-slate-200 shrink-0">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center shadow-sm">
            <span className="text-white font-black text-lg">R</span>
          </div>
          <span className="text-xl font-black text-slate-800 tracking-tight">ROOMMATE</span>
        </div>
      </div>

      <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
        <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4 px-3">Menu</div>
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={`/participantDashboard/${item.path}`}
            className={({ isActive }) => `
              flex items-center gap-3 px-3 py-2.5 rounded-lg font-medium transition-all duration-200 group
              ${isActive 
                ? 'bg-indigo-50 text-indigo-700' 
                : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'}
            `}
          >
            {({ isActive }) => (
              <>
                <item.icon size={18} className={isActive ? "text-indigo-600" : "text-slate-400 group-hover:text-slate-600"} />
                <span>{item.name}</span>
              </>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-200 shrink-0">
        <button 
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-3 py-2.5 text-slate-600 font-medium rounded-lg hover:bg-rose-50 hover:text-rose-600 transition-colors group"
        >
          <LogOut size={18} className="text-slate-400 group-hover:text-rose-500 transition-colors" />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;