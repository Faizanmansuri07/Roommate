import React, { useState } from 'react';
import { ArrowLeft, MessageSquare, Check, X, Calendar, Users, Info, Clock } from 'lucide-react';

const TaskDetails = ({ task, onBack }) => {
  const [feedback, setFeedback] = useState("");

  return (
    <div className="animate-in fade-in duration-500 max-w-6xl mx-auto">
      
      {/* 1. NAVIGATION HEADER */}
      <div className="flex justify-between items-center mb-6">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-text-muted hover:text-primary font-bold text-[11px] transition-all uppercase tracking-widest group"
        >
          <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
          Back to Manage Tasks
        </button>
        
        <div className="flex items-center gap-3">
          <span className="text-[10px] font-black text-text-muted uppercase tracking-widest italic">
            Task ID: #{task.id}
          </span>
          <div className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border ${
            task.status === 'completed' 
            ? 'bg-emerald-100 text-emerald-700 border-emerald-200' 
            : 'bg-amber-100 text-amber-700 border-amber-200'
          }`}>
            {task.status}
          </div>
        </div>
      </div>

      {/* 2. MAIN CARD */}
      <div className="bg-surface border border-surface-dark rounded-3xl overflow-hidden shadow-sm">
        
        {/* TASK TITLE AREA */}
        <div className="p-8 bg-app-bg/20 border-b border-surface-dark">
          <h1 className="text-3xl font-black text-text-main tracking-tight uppercase mb-6">
            {task.name}
          </h1>
          
          {/* HORIZONTAL INFO BAR */}
          <div className="flex flex-wrap gap-8">
            <div className="flex flex-col gap-1">
              <span className="text-[10px] font-black text-text-muted uppercase tracking-widest">Deadline</span>
              <div className="flex items-center gap-2 text-sm font-bold text-text-main">
                <Calendar size={14} className="text-primary" /> {task.deadline}
              </div>
            </div>
            
            <div className="flex flex-col gap-1">
              <span className="text-[10px] font-black text-text-muted uppercase tracking-widest">Current Status</span>
              <div className="flex items-center gap-2 text-sm font-bold text-text-main">
                <Clock size={14} className="text-primary" /> {task.status}
              </div>
            </div>

            <div className="flex flex-col gap-1">
              <span className="text-[10px] font-black text-text-muted uppercase tracking-widest">Team Size</span>
              <div className="flex items-center gap-2 text-sm font-bold text-text-main">
                <Users size={14} className="text-primary" /> {task.assignedUsers?.length || 0} Members
              </div>
            </div>
          </div>
        </div>

        {/* 3. CONTENT GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12">
          
          {/* LEFT: INFORMATION SECTION (Col 7) */}
          <div className="lg:col-span-7 p-8 border-r border-surface-dark bg-surface space-y-10">
            
            {/* Description Block */}
            <section>
              <h4 className="text-[11px] font-black uppercase tracking-widest text-text-muted mb-4 flex items-center gap-2">
                <Info size={14} className="text-primary" /> Full Description
              </h4>
              <div className="relative">
                <p className="text-base text-text-main leading-relaxed bg-app-bg p-6 rounded-2xl border border-surface-dark italic relative z-10">
                  "{task.description}"
                </p>
                <div className="absolute top-0 right-4 text-app-bg font-serif text-7xl -z-0 select-none">“</div>
              </div>
            </section>

            {/* Team List Block */}
            <section>
              <h4 className="text-[11px] font-black uppercase tracking-widest text-text-muted mb-4 flex items-center gap-2">
                <Users size={14} className="text-primary" /> Assigned Team
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {task.assignedUsers?.map((user, i) => (
                  <div key={i} className="flex items-center gap-3 p-3 bg-app-bg border border-surface-dark rounded-xl hover:border-primary/30 transition-colors">
                    <div className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center text-xs font-bold shadow-sm">
                      {user.name.substring(0, 2).toUpperCase()}
                    </div>
                    <div className="flex flex-col overflow-hidden">
                      <span className="text-sm font-bold text-text-main truncate">{user.name}</span>
                      <span className="text-[9px] font-black uppercase text-primary/70">{user.status}</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* RIGHT: ACTION CENTER (Col 5) */}
          <div className="lg:col-span-5 p-8 bg-app-bg/40 flex flex-col justify-between">
            <div>
              <h4 className="text-[11px] font-black uppercase tracking-widest text-text-muted mb-4 flex items-center gap-2">
                <MessageSquare size={14} className="text-primary" /> Action Center
              </h4>
              
              <div className="bg-surface p-5 rounded-2xl border border-surface-dark shadow-inner">
                <label className="text-[10px] font-bold text-text-muted uppercase mb-3 block">
                  Completion Feedback / Report
                </label>
                <textarea 
                  value={feedback}
                  onChange={(e) => setFeedback(e.target.value)}
                  className="w-full h-56 p-4 bg-app-bg border border-surface-dark rounded-xl focus:ring-1 focus:ring-primary outline-none text-sm text-text-main transition-all resize-none placeholder:italic placeholder:text-text-muted/50"
                  placeholder="Enter specific details about the completion or rejection reason..."
                />
              </div>
            </div>

            <div className="mt-8 flex gap-3">
              <button className="w-[15%] py-4 bg-primary text-white font-black uppercase tracking-widest text-xs rounded-2xl hover:bg-primary-dark transition-all shadow-lg shadow-primary/20 flex items-center justify-center gap-2 active:scale-95">
                <Check size={18} /> Approve 
              </button>
              <button className="w-[15%] py-4 bg-surface border border-surface-dark text-text-muted font-black uppercase tracking-widest text-xs rounded-2xl hover:bg-red-50 hover:text-red-500 hover:border-red-200 transition-all flex items-center justify-center gap-2 active:scale-95">
                <X size={16} />Reject
              </button>
            </div>
          </div>

        </div>
      </div>

      {/* FOOTER HINT */}
      <p className="text-center mt-6 text-[10px] text-text-muted font-medium italic opacity-60">
        Reviewing this task will notify all assigned team members.
      </p>
    </div>
  );
};

export default TaskDetails;