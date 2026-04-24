import React, { useState, useEffect } from 'react';
import { ClipboardList, CheckCircle, Clock, AlertCircle } from 'lucide-react';
import useFetch from '../../../Hooks/useFetch';

const Overview = () => {
  const { fetchData, loading } = useFetch();
  const [data, setData] = useState(null);

  useEffect(() => {
    getOverviewData();
  }, []);

  async function getOverviewData() {
    const res = await fetchData("http://localhost:5000/dashboard/participant", "get");
    if (res && res.stats) {
      setData(res.stats);
    }
  }

  const stats = [
    { label: "Tasks Assigned", value: data?.tasksAssigned || 0, icon: ClipboardList, color: "text-blue-600", bg: "bg-blue-50" },
    { label: "Pending Tasks", value: data?.pendingTasks || 0, icon: Clock, color: "text-amber-600", bg: "bg-amber-50" },
    { label: "Active Tasks", value: data?.activeTasks || 0, icon: AlertCircle, color: "text-rose-600", bg: "bg-rose-50" },
    { label: "Tasks Completed", value: data?.tasksCompleted || 0, icon: CheckCircle, color: "text-emerald-600", bg: "bg-emerald-50" },
  ];

  return (
    <div className="animate-in fade-in duration-500">
      <header className="mb-8">
        <h1 className="text-3xl font-black text-text-main">Participant Dashboard</h1>
        <p className="text-text-muted mt-1">Welcome back! Here's what's happening today.</p>
      </header>

      {loading ? (
        <div className="py-20 text-center text-text-muted font-bold animate-pulse">Loading data...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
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
      )}
    </div>
  );
};

export default Overview;