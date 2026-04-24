import React from 'react';
import { ArrowLeft, CheckCircle2, XCircle, Calendar, Info, Clock, PlayCircle } from 'lucide-react';

const TaskDetails = ({ taskAssign, onBack, onUpdateStatus, onComplete }) => {
  const task = taskAssign.task || {};
  
  const getStatusConfig = (status) => {
    switch(status) {
      case 'pending': return { label: 'Pending', color: 'text-amber-600', bg: 'bg-amber-100', border: 'border-amber-200', icon: Clock };
      case 'accepted': return { label: 'In Progress', color: 'text-blue-600', bg: 'bg-blue-100', border: 'border-blue-200', icon: PlayCircle };
      case 'completed': return { label: 'Completed', color: 'text-green-600', bg: 'bg-green-100', border: 'border-green-200', icon: CheckCircle2 };
      case 'rejected': return { label: 'Rejected', color: 'text-red-600', bg: 'bg-red-100', border: 'border-red-200', icon: XCircle };
      default: return { label: 'Unknown', color: 'text-gray-600', bg: 'bg-gray-100', border: 'border-gray-200', icon: Clock };
    }
  }

  const statusConfig = getStatusConfig(taskAssign.status);
  const StatusIcon = statusConfig.icon;

  return (
    <div className="animate-in fade-in duration-500 max-w-6xl mx-auto">
      
      {/* 1. NAVIGATION HEADER */}
      <div className="flex justify-between items-center mb-6">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-text-muted hover:text-primary font-bold text-[11px] transition-all uppercase tracking-widest group"
        >
          <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
          Back to My Tasks
        </button>
        
        <div className="flex items-center gap-3">
          <span className="text-[10px] font-black text-text-muted uppercase tracking-widest italic">
            Task ID: #{task.id}
          </span>
          <div className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border flex items-center gap-1.5 ${statusConfig.bg} ${statusConfig.color} ${statusConfig.border}`}>
            <StatusIcon size={12} /> {statusConfig.label}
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
                <Calendar size={14} className="text-primary" /> {task.deadline || "Not set"}
              </div>
            </div>
            
            <div className="flex flex-col gap-1">
              <span className="text-[10px] font-black text-text-muted uppercase tracking-widest">Current Status</span>
              <div className="flex items-center gap-2 text-sm font-bold text-text-main">
                <StatusIcon size={14} className={statusConfig.color} /> {statusConfig.label}
              </div>
            </div>
          </div>
        </div>

        {/* 3. CONTENT GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12">
          
          {/* LEFT: INFORMATION SECTION (Col 8) */}
          <div className="lg:col-span-8 p-8 border-r border-surface-dark bg-surface space-y-10">
            
            {/* Description Block */}
            <section>
              <h4 className="text-[11px] font-black uppercase tracking-widest text-text-muted mb-4 flex items-center gap-2">
                <Info size={14} className="text-primary" /> Full Description
              </h4>
              <div className="relative">
                <p className="text-base text-text-main leading-relaxed bg-app-bg p-6 rounded-2xl border border-surface-dark italic relative z-10 whitespace-pre-line">
                  {task.description || "No description provided."}
                </p>
                <div className="absolute top-0 right-4 text-app-bg font-serif text-7xl -z-0 select-none">“</div>
              </div>
            </section>

            {/* Completion Note */}
            {taskAssign.status === 'completed' && taskAssign.description && (
              <section>
                <h4 className="text-[11px] font-black uppercase tracking-widest text-emerald-600 mb-4 flex items-center gap-2">
                  <CheckCircle2 size={14} /> Your Completion Note
                </h4>
                <div className="bg-emerald-50 border border-emerald-100 p-6 rounded-2xl">
                  <p className="text-sm text-emerald-800 italic">
                    "{taskAssign.description}"
                  </p>
                </div>
              </section>
            )}
          </div>

          {/* RIGHT: ACTION CENTER (Col 4) */}
          <div className="lg:col-span-4 p-8 bg-app-bg/40 flex flex-col justify-start gap-6">
            <div>
               <h4 className="text-[11px] font-black uppercase tracking-widest text-text-muted mb-4 flex items-center gap-2">
                  Actions
               </h4>
               <div className="flex flex-col gap-3">
                 {taskAssign.status === 'pending' && (
                    <>
                      <button 
                        onClick={(e) => { e.stopPropagation(); onUpdateStatus(taskAssign.id, 'accepted'); }}
                        className="w-full py-4 flex items-center justify-center gap-2 rounded-xl font-bold text-sm tracking-wide transition-all bg-primary text-white hover:bg-primary-dark shadow-lg shadow-primary/20 active:scale-95"
                      >
                        <CheckCircle2 size={16} /> ACCEPT
                      </button>
                      <button 
                        onClick={(e) => { e.stopPropagation(); onUpdateStatus(taskAssign.id, 'rejected'); }}
                        className="w-full py-4 flex items-center justify-center gap-2 rounded-xl font-bold text-sm tracking-wide transition-all bg-white border border-surface-dark text-rose-500 hover:bg-rose-50 hover:border-rose-200 active:scale-95"
                      >
                        <XCircle size={16} /> DECLINE
                      </button>
                    </>
                  )}

                  {taskAssign.status === 'accepted' && (
                    <button 
                      onClick={(e) => { e.stopPropagation(); onComplete(taskAssign.id); }}
                      className="w-full py-4 flex items-center justify-center gap-2 rounded-xl font-black text-sm tracking-wide transition-all bg-emerald-500 text-white hover:bg-emerald-600 shadow-lg shadow-emerald-500/20 active:scale-95"
                    >
                      <CheckCircle2 size={16} /> COMPLETE TASK
                    </button>
                  )}

                  {taskAssign.status === 'completed' && (
                    <div className="w-full py-4 flex items-center justify-center gap-2 rounded-xl font-bold text-sm tracking-wide bg-emerald-50 text-emerald-600 border border-emerald-100">
                      <CheckCircle2 size={16} /> Task Completed
                    </div>
                  )}

                  {taskAssign.status === 'rejected' && (
                    <div className="w-full py-4 flex items-center justify-center gap-2 rounded-xl font-bold text-sm tracking-wide bg-rose-50 text-rose-600 border border-rose-100">
                      <XCircle size={16} /> Task Declined
                    </div>
                  )}
               </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default TaskDetails;
