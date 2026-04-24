import React, { useEffect, useState } from 'react';
import useFetch from '../../../Hooks/useFetch';
import { CalendarDays, CheckCircle2, XCircle, Clock, PlayCircle, Search } from 'lucide-react';
import TaskDetails from '../components/TaskDetails';

const MyTasks = () => {
  const { fetchData } = useFetch();
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState('All');
  
  // States for completion modal and details view
  const [selectedTaskId, setSelectedTaskId] = useState(null);
  const [completingTask, setCompletingTask] = useState(null);
  const [completionDescription, setCompletionDescription] = useState("");

  const selectedTask = selectedTaskId ? tasks.find(t => t.id === selectedTaskId) : null;

  useEffect(() => {
    getTasks();
  }, []);

  async function getTasks() {
    const data = await fetchData("http://localhost:5000/task/my-tasks", "get");
    if (data) {
      setTasks(data);
    }
  }

  async function updateStatus(taskAssignId, newStatus, desc = "") {
    const response = await fetchData(`http://localhost:5000/task/update-status/${taskAssignId}`, "put", {
      status: newStatus,
      description: desc
    });
    if (response && response.success) {
      setCompletingTask(null);
      setCompletionDescription("");
      getTasks(); // Refresh tasks
    }
  }

  const handleCompleteSubmit = (e) => {
    e.preventDefault();
    if (completingTask) {
      updateStatus(completingTask, 'completed', completionDescription);
    }
  };

  const filteredTasks = tasks?.filter(t => filter === 'All' || t.status === filter) || [];

  const getStatusConfig = (status) => {
    switch (status) {
      case 'pending': return { label: 'Pending', color: 'text-amber-600', bg: 'bg-amber-100', icon: Clock };
      case 'accepted': return { label: 'In Progress', color: 'text-blue-600', bg: 'bg-blue-100', icon: PlayCircle };
      case 'completed': return { label: 'Completed', color: 'text-green-600', bg: 'bg-green-100', icon: CheckCircle2 };
      case 'rejected': return { label: 'Rejected', color: 'text-red-600', bg: 'bg-red-100', icon: XCircle };
      default: return { label: 'Unknown', color: 'text-gray-600', bg: 'bg-gray-100', icon: Clock };
    }
  }

  // Completion Modal Component to be reused
  const renderCompletionModal = () => (
    completingTask && (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
        <div className="bg-surface rounded-3xl w-full max-w-md shadow-2xl overflow-hidden border border-surface-dark animate-in zoom-in-95 duration-200">
          <div className="px-6 py-4 border-b border-surface-dark bg-app-bg flex justify-between items-center">
            <h2 className="text-xl font-black text-text-main flex items-center gap-2">
              <CheckCircle2 className="text-emerald-500" /> Complete Task
            </h2>
            <button
              onClick={() => { setCompletingTask(null); setCompletionDescription(""); }}
              className="text-text-muted hover:text-text-main transition-colors p-1"
            >
              <XCircle size={24} />
            </button>
          </div>

          <form onSubmit={handleCompleteSubmit} className="p-6">
            <p className="text-sm text-text-muted mb-4">
              Please provide a brief description of what you did to complete this task.
            </p>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-bold text-text-main mb-2">Completion Note</label>
                <textarea
                  value={completionDescription}
                  onChange={(e) => setCompletionDescription(e.target.value)}
                  required
                  rows={4}
                  className="w-full bg-app-bg border border-surface-dark text-text-main rounded-xl px-4 py-3 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all resize-none"
                  placeholder="E.g., I have successfully setup the stage equipment and tested all the microphones."
                ></textarea>
              </div>
            </div>

            <div className="mt-8 flex gap-3">
              <button
                type="button"
                onClick={() => { setCompletingTask(null); setCompletionDescription(""); }}
                className="flex-1 py-3.5 rounded-xl font-bold text-text-muted hover:text-text-main bg-app-bg hover:bg-surface-dark transition-all"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-1 py-3.5 rounded-xl font-black text-white bg-emerald-500 hover:bg-emerald-600 shadow-lg shadow-emerald-500/20 active:scale-95 transition-all"
              >
                Submit & Complete
              </button>
            </div>
          </form>
        </div>
      </div>
    )
  );

  // If a task is selected, render the details view instead of the grid
  if (selectedTask) {
    return (
      <div className="p-6">
        <TaskDetails
          taskAssign={selectedTask}
          onBack={() => setSelectedTaskId(null)}
          onUpdateStatus={updateStatus}
          onComplete={(id) => setCompletingTask(id)}
        />
        {renderCompletionModal()}
      </div>
    );
  }

  return (
    <div className="animate-in fade-in duration-700 p-6 max-w-7xl mx-auto">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-black text-text-main tracking-tight">My Tasks</h1>
          <p className="text-text-muted font-medium mt-1">Manage and track your assigned responsibilities.</p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex gap-3 overflow-x-auto pb-6 mb-4 hide-scrollbar">
        {['All', 'pending', 'accepted', 'completed', 'rejected'].map(f => {
          const label = f === 'accepted' ? 'In Progress' : f;
          return (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-5 py-2.5 rounded-xl text-sm font-bold capitalize whitespace-nowrap transition-all ${filter === f
                  ? 'bg-primary text-white shadow-lg shadow-primary/20 scale-105'
                  : 'bg-surface border border-surface-dark text-text-muted hover:text-text-main hover:border-text-muted/30 hover:bg-app-bg'
                }`}
            >
              {label}
            </button>
          )
        })}
      </div>

      {/* Tasks Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredTasks.map((taskAssign) => {
          const task = taskAssign.task || {};
          const initials = task.name?.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2) || "TS";
          const statusConfig = getStatusConfig(taskAssign.status);
          const StatusIcon = statusConfig.icon;

          return (
            <div
              key={taskAssign.id}
              onClick={() => setSelectedTaskId(taskAssign.id)}
              className="bg-surface border border-surface-dark rounded-2xl flex flex-col hover:shadow-xl hover:shadow-primary/5 transition-all group overflow-hidden cursor-pointer"
            >

              {/* Card Body */}
              <div className="p-6 flex-1 flex flex-col pointer-events-none">
                <div className="flex items-start justify-between mb-4">
                  <div className="w-14 h-14 bg-app-bg text-primary border border-surface-dark flex items-center justify-center rounded-2xl font-black text-xl group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                    {initials}
                  </div>

                  <span className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold ${statusConfig.bg} ${statusConfig.color}`}>
                    <StatusIcon size={14} />
                    {statusConfig.label}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-text-main leading-tight mb-2 tracking-tight">
                  {task.name}
                </h3>
                <p className="text-sm text-text-muted line-clamp-3 mb-6 leading-relaxed flex-1">
                  {task.description || "No description provided."}
                </p>

                {/* Completion Note Info */}
                {taskAssign.status === 'completed' && taskAssign.description && (
                  <div className="mb-4 bg-app-bg rounded-lg p-3 border border-surface-dark/50">
                    <p className="text-xs font-bold text-text-muted mb-1 uppercase tracking-wider">Your Completion Note</p>
                    <p className="text-sm text-text-main italic line-clamp-2">"{taskAssign.description}"</p>
                  </div>
                )}

                {/* Metadata */}
                <div className="flex flex-col gap-3 pt-4 border-t border-surface-dark/50 mt-auto pointer-events-auto">
                  <div className="flex items-center gap-2 text-sm font-semibold text-text-muted">
                    <CalendarDays size={16} className="text-primary" />
                    <span>Deadline: <span className="text-text-main">{task.deadline || 'Not set'}</span></span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="px-6 pb-6 mt-auto">
                {taskAssign.status === 'pending' && (
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      onClick={(e) => { e.stopPropagation(); updateStatus(taskAssign.id, 'accepted'); }}
                      className="w-full py-3 flex items-center justify-center gap-2 rounded-xl font-bold text-sm tracking-wide transition-all bg-primary text-white hover:bg-primary-dark shadow-lg shadow-primary/20 active:scale-95 pointer-events-auto"
                    >
                      <CheckCircle2 size={16} />
                      ACCEPT
                    </button>
                    <button
                      onClick={(e) => { e.stopPropagation(); updateStatus(taskAssign.id, 'rejected'); }}
                      className="w-full py-3 flex items-center justify-center gap-2 rounded-xl font-bold text-sm tracking-wide transition-all bg-white border border-surface-dark text-rose-500 hover:bg-rose-50 hover:border-rose-200 active:scale-95 pointer-events-auto"
                    >
                      <XCircle size={16} />
                      DECLINE
                    </button>
                  </div>
                )}

                {taskAssign.status === 'accepted' && (
                  <button
                    onClick={(e) => { e.stopPropagation(); setCompletingTask(taskAssign.id); }}
                    className="w-full py-3 flex items-center justify-center gap-2 rounded-xl font-black text-sm tracking-wide transition-all bg-emerald-500 text-white hover:bg-emerald-600 shadow-lg shadow-emerald-500/20 active:scale-95 pointer-events-auto"
                  >
                    <CheckCircle2 size={16} />
                    COMPLETE TASK
                  </button>
                )}

                {taskAssign.status === 'completed' && (
                  <div className="w-full py-3 flex items-center justify-center gap-2 rounded-xl font-bold text-sm tracking-wide bg-emerald-50 text-emerald-600 border border-emerald-100 pointer-events-none">
                    <CheckCircle2 size={16} /> Task Completed
                  </div>
                )}

                {taskAssign.status === 'rejected' && (
                  <div className="w-full py-3 flex items-center justify-center gap-2 rounded-xl font-bold text-sm tracking-wide bg-rose-50 text-rose-600 border border-rose-100 pointer-events-none">
                    <XCircle size={16} /> Task Declined
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Empty State */}
      {filteredTasks.length === 0 && (
        <div className="text-center py-24 bg-surface border border-dashed border-surface-dark rounded-[2rem] mt-8">
          <Search size={48} className="mx-auto text-text-muted mb-4 opacity-20" />
          <p className="text-text-muted font-black text-xl tracking-tight">No Tasks Found</p>
          <p className="text-text-muted/60 text-sm mt-1">
            {filter === 'All' ? "You don't have any tasks assigned to you yet." : `You don't have any ${filter} tasks.`}
          </p>
        </div>
      )}

      {renderCompletionModal()}
    </div>
  );
};

export default MyTasks;