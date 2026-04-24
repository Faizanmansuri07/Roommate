import React, { useState, useEffect } from 'react';
import { Users, CheckSquare, Clock, UserPlus, BarChart3 } from 'lucide-react';
import useFetch from '../../../Hooks/useFetch';

const Overview = () => {
  const { fetchData, loading } = useFetch();
  const [data, setData] = useState({ stats: null, graphData: [] });

  useEffect(() => {
    getOverviewData();
  }, []);

  async function getOverviewData() {
    const res = await fetchData("http://localhost:5000/dashboard/organizer", "get");
    if (res && res.stats) {
      setData(res);
    }
  }

  const stats = [
    { label: "Total Participants", value: data.stats?.totalParticipants || 0, icon: Users, color: "text-blue-600", bg: "bg-blue-50" },
    { label: "Active Tasks", value: data.stats?.activeTasks || 0, icon: Clock, color: "text-amber-600", bg: "bg-amber-50" },
    { label: "Completed Tasks", value: data.stats?.completedTasks || 0, icon: CheckSquare, color: "text-emerald-600", bg: "bg-emerald-50" },
    { label: "Pending Requests", value: data.stats?.pendingRequests || 0, icon: UserPlus, color: "text-rose-600", bg: "bg-rose-50" },
  ];

  const SimpleBarChart = ({ chartData }) => {
    if (!chartData || chartData.length === 0) return <p className="text-text-muted flex items-center justify-center h-full">No events created yet.</p>;
    
    const maxLimit = Math.max(...chartData.map(d => Math.max(d.limit, d.participants, 1)));

    return (
      <div className="flex h-56 w-full items-end gap-6 overflow-x-auto pb-2">
        {chartData.map((item, i) => {
          const heightPercent = `${(item.participants / maxLimit) * 100}%`;
          const limitHeightPercent = `${(item.limit / maxLimit) * 100}%`;
          return (
            <div key={i} className="flex flex-col items-center gap-2 group w-16 relative h-full justify-end flex-shrink-0">
              {/* Tooltip */}
              <div className="absolute -top-12 bg-surface-dark text-white text-[10px] py-1.5 px-3 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10 pointer-events-none shadow-xl font-bold">
                {item.name} <br/>
                <span className="text-primary font-black">{item.participants}</span> Joined / {item.limit} Limit
              </div>
              
              {/* Bars container */}
              <div className="relative w-full h-[80%] flex items-end justify-center">
                 {/* Limit Bar (Background) */}
                 <div 
                   className="absolute bottom-0 w-8 bg-slate-100 rounded-t-md transition-all duration-1000" 
                   style={{ height: limitHeightPercent }}
                 />
                 {/* Participant Bar (Foreground) */}
                 <div 
                   className="absolute bottom-0 w-8 bg-primary rounded-t-md hover:bg-primary-dark transition-all duration-1000" 
                   style={{ height: heightPercent }}
                 />
              </div>
              <span className="text-[10px] font-bold text-text-muted text-center line-clamp-1 w-full" title={item.name}>{item.name}</span>
            </div>
          )
        })}
      </div>
    );
  };

  return (
    <div className="animate-in fade-in duration-700">
      <header className="mb-8">
        <h1 className="text-3xl font-black text-text-main tracking-tight">Organizer Dashboard</h1>
        <p className="text-text-muted font-medium">Control center for all your events and teams.</p>
      </header>

      {loading ? (
         <div className="py-20 text-center text-text-muted font-bold animate-pulse">Loading data...</div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {stats.map((stat, i) => (
              <div key={i} className="bg-surface p-6 rounded-2xl border border-surface-dark shadow-sm hover:shadow-md transition-all group">
                <div className={`w-12 h-12 ${stat.bg} ${stat.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <stat.icon size={24} />
                </div>
                <p className="text-text-muted text-[11px] font-black uppercase tracking-widest">{stat.label}</p>
                <h3 className="text-3xl font-black text-text-main mt-1">{stat.value}</h3>
              </div>
            ))}
          </div>

          {/* Analytics Mini-Preview */}
          <div className="bg-surface border border-surface-dark rounded-3xl p-8 flex flex-col">
            <h3 className="text-lg font-black text-text-main mb-6 flex items-center gap-2 uppercase tracking-tight">
              <BarChart3 className="text-primary" size={20} /> Event Engagement
            </h3>
            <SimpleBarChart chartData={data.graphData} />
          </div>
        </>
      )}
    </div>
  );
};

export default Overview;