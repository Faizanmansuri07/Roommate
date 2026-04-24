import React, { useState, useEffect, useMemo } from 'react';
import { Plus, Calendar, ArrowRight } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import CreateTask from '../Components/CreateTask';
import TaskDetails from '../Components/TaskDetails'; 
import useFetch from '../../../Hooks/useFetch';

const ManageTasks = () => {
  // --- States ---
  const [selectedTask, setSelectedTask] = useState(null);
  const [showTaskTab, setShowTaskTab] = useState(false);
  const [tasks, setTasks] = useState([]);
  const [events, setEvents] = useState([]);
  
  // --- Filter States ---
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedEventId, setSelectedEventId] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");

  const { loading, fetchData } = useFetch();

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    assignedTo: "",
    eventId: "",
    date: "",
  });

  // --- Effects ---
  useEffect(() => {
    getEvents();
    getAllTasks();
  }, []);

  // --- API Calls ---
  async function getEvents() {
    const data = await fetchData("http://localhost:5000/event/getAll", "get");
    if (data?.success) setEvents(data.events);
  }

  async function getAllTasks() {
    const data = await fetchData("http://localhost:5000/task/getAllTasks", "post");
    if (data?.tasks) {
      setTasks(data.tasks);
    }
  }

  async function createTask(e) {
    e.preventDefault();
    const data = await fetchData("http://localhost:5000/task/assign", "post", { formData });
    if (data?.success) {
      setShowTaskTab(false);
      getAllTasks();
    }
  }

  // --- Filtering Logic ---
  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      // 1. Search Filter (Matches Name or Description)
      const matchesSearch = task.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            task.description.toLowerCase().includes(searchQuery.toLowerCase());
      
      // 2. Event Dropdown Filter
      const matchesEvent = selectedEventId === "all" || task.eventId === selectedEventId;
      
      // 3. Status Button Filter
      const matchesStatus = statusFilter === "all" || task.status.toLowerCase() === statusFilter.toLowerCase();

      return matchesSearch && matchesEvent && matchesStatus;
    });
  }, [tasks, searchQuery, selectedEventId, statusFilter]);

  // --- UI Components ---
  const AvatarStack = ({ users = [] }) => (
    <div className="flex -space-x-2">
      {users.slice(0, 3).map((user, i) => (
        <div 
          key={i} 
          title={user.name}
          className="w-8 h-8 rounded-full border-2 border-white bg-primary text-white flex items-center justify-center text-[10px] font-bold shadow-sm"
        >
          {user.name ? user.name.substring(0, 2).toUpperCase() : "??"}
        </div>
      ))}
      {users.length > 3 && (
        <div className="w-8 h-8 rounded-full border-2 border-white bg-slate-200 text-slate-600 flex items-center justify-center text-[10px] font-bold shadow-sm">
          +{users.length - 3}
        </div>
      )}
    </div>
  );

  // --- Conditional Renders (Tabs) ---
  if (showTaskTab) {
    return <CreateTask events={events} formData={formData} setFormData={setFormData} createTask={createTask} onBack={() => setShowTaskTab(false)} />;
  }

  if (selectedTask) {
    return <TaskDetails task={selectedTask} onBack={() => setSelectedTask(null)} />;
  }

  return (
    <div className="p-6 animate-in fade-in duration-500 bg-app-bg min-h-screen">
      
      {/* 1. Header with Search and Event Filter */}
      <SectionHeader 
        title="Manage Tasks" 
        events={events} 
        onSearch={(val) => setSearchQuery(val)} 
        onFilter={(val) => setSelectedEventId(val)}
      />

      <div className=" flex md:flex-row justify-between items-center gap-6 mb-8">
        {/* 2. Status Filter Buttons */}
        <div className=" bg-white p-1.5 rounded-2xl border border-surface-dark shadow-sm w-[50%] md:w-auto">
          {['all', 'pending', 'completed', 'rejected'].map((status) => (
            <button
              key={status}
              onClick={() => setStatusFilter(status)}
              className={`flex-1 md:flex-none px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${
                statusFilter === status 
                ? 'bg-primary text-white shadow-md' 
                : 'text-slate-400 hover:bg-slate-50'
              }`}
            >
              {status}
            </button>
          ))}
        </div>

        {/* 3. Create Button */}
        <button 
          onClick={() => setShowTaskTab(true)}
          className="w-[50%] md:w-auto bg-primary text-white flex items-center justify-center gap-2 px-8 py-3.5 rounded-2xl font-bold hover:scale-105 transition-all shadow-lg shadow-primary/20"
        >
          <Plus size={18} /> Create Task
        </button>
      </div>

      {/* 4. Task Grid */}
      {loading ? (
        <div className="flex justify-center py-20 text-slate-400 font-bold uppercase tracking-widest animate-pulse">Loading Tasks...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTasks.length > 0 ? (
            filteredTasks.map((task) => (
              <div 
                key={task.id || task._id}
                onClick={() => setSelectedTask(task)}
                className="bg-white border border-surface-dark rounded-3xl p-6 hover:shadow-xl hover:border-primary/30 transition-all cursor-pointer group relative overflow-hidden"
              >
                {/* Dynamic Left Border Color */}
                <div className={`absolute top-0 left-0 w-1.5 h-full ${
                  task.status === 'completed' ? 'bg-emerald-400' : 
                  task.status === 'rejected' ? 'bg-rose-400' : 'bg-amber-400'
                }`} />
                
                <div className="flex justify-between items-start mb-4">
                  <span className={`text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded-lg ${
                    task.status === 'completed' ? 'bg-emerald-50 text-emerald-600' : 
                    task.status === 'rejected' ? 'bg-rose-50 text-rose-600' : 'bg-amber-50 text-amber-600'
                  }`}>
                    {task.status}
                  </span>
                  <div className="flex items-center gap-1.5 text-slate-400 text-[11px] font-bold">
                    <Calendar size={14} /> 
                    {task.deadline || task.date} 
                  </div>
                </div>

                <h3 className="font-black text-slate-800 text-lg mb-2 group-hover:text-primary transition-colors line-clamp-1">
                  {task.name}
                </h3>
                <p className="text-sm text-slate-500 line-clamp-2 mb-6 leading-relaxed italic">
                  {task.description}
                </p>

                <div className="flex justify-between items-center pt-5 border-t border-slate-50">
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Assignees</p>
                    <AvatarStack users={task.assignedUsers || []} />
                  </div>
                  <div className="p-3 bg-slate-50 rounded-xl text-slate-400 group-hover:bg-primary group-hover:text-white transition-all">
                    <ArrowRight size={18} />
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full py-20 text-center bg-white rounded-3xl border border-dashed border-slate-200">
                <p className="text-slate-400 font-bold uppercase tracking-widest">No tasks found matching your criteria</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default ManageTasks;