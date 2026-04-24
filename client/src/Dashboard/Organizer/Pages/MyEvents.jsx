import React, { useState, useEffect } from 'react';
import { Trash2, Plus, User2, CalendarDays, Search } from 'lucide-react';
import CreateEvent from '../Components/CreateEvent';
import useFetch from '../../../Hooks/useFetch';

const MyEvents = () => {
  const { error, loading, fetchData } = useFetch();
  const [toggleCreate, setToggleCreate] = useState(false);
  const [events, setEvents] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    discription: "",
    limit: ""
  });

  useEffect(() => {
    getEvents();
  }, []);

  async function getEvents() {
    const data = await fetchData("http://localhost:5000/event/getAll", "get");
    if (data.success) {
      setEvents(data.events);
    } else {
      console.error("Error fetching events");
    }
  }

  async function handleCreateEvent(e) {
    e.preventDefault();
    if (!formData.name || !formData.discription || !formData.limit) {
      alert("Enter valid values to create Event");
      return;
    }

    const data = await fetchData("http://localhost:5000/event/create", "POST", {
      name: formData.name,
      discription: formData.discription,
      limit: formData.limit
    });

    if (data.success) {
      setToggleCreate(false);
      setEvents((events) => [...events, data.event])
    }
  }

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this event?")) {
      const data = await fetchData(`http://localhost:5000/event/delete/${id}`, "DELETE");
      setEvents((events) => events.filter((event) => event.id !== id))
    }
  };

  if (toggleCreate) {
    return (
      <div className="p-6">
        <button 
          onClick={() => setToggleCreate(false)}
          className="mb-6 text-sm font-bold text-text-muted hover:text-primary flex items-center gap-2"
        >
          ← Back to My Events
        </button>
        <CreateEvent createEvent={handleCreateEvent} formData={formData} setFormData={setFormData} />
      </div>
    );
  }

  return (
    <div className="animate-in fade-in duration-700 p-6 max-w-7xl mx-auto">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-10">
        <div>
          <h1 className="text-3xl font-black text-text-main tracking-tight">My Events</h1>
          <p className="text-text-muted font-medium mt-1">Manage and track your hosted experiences.</p>
        </div>
        <button 
          onClick={() => setToggleCreate(true)}
          className="bg-primary text-white flex items-center gap-2 px-6 py-3.5 rounded-2xl font-bold hover:bg-primary-dark transition-all shadow-lg shadow-primary/20 active:scale-95"
        >
          <Plus size={20} /> Create New Event
        </button>
      </div>

      {/* Events Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {events.map((event) => {
          // Logic for Initials
          const initials = event.name?.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2) || "EE";
          
          // Logic for Progress Bar
          const joinedCount = event.total_participants || 0;
          const limitCount = event.participant_limit || event.limit || 1;
          const progress = Math.min((joinedCount / limitCount) * 100, 100);
          const isFull = joinedCount >= limitCount;

          return (
            <div key={event.id} className="bg-surface border border-surface-dark rounded-2xl flex flex-col hover:shadow-xl hover:shadow-primary/5 transition-all group overflow-hidden">
              
              {/* Card Body */}
              <div className="p-6 flex-1">
                <div className="flex items-start justify-between mb-4">
                  <div className="w-14 h-14 bg-app-bg text-primary border border-surface-dark flex items-center justify-center rounded-2xl font-black text-xl group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                    {initials}
                  </div>
                  <span className="text-[10px] font-bold text-text-muted bg-app-bg px-2 py-1 rounded uppercase tracking-wider border border-surface-dark">
                    {event.created_at || 'Upcoming'}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-text-main leading-tight mb-2 uppercase tracking-tight">
                  {event.name}
                </h3>
                <p className="text-sm text-text-muted line-clamp-2 mb-4 leading-relaxed">
                  {event.description || event.discription}
                </p>

                {/* Metadata */}
                <div className="flex flex-col gap-2 mb-6 pt-4 border-t border-surface-dark/50">
                  <div className="flex items-center gap-2 text-xs font-semibold text-text-muted">
                    <User2 size={14} className="text-primary" />
                    <span>Host: <span className="text-text-main">You</span></span>
                  </div>
                  <div className="flex items-center gap-2 text-xs font-semibold text-text-muted">
                    <CalendarDays size={14} className="text-primary" />
                    <span>Created: <span className="text-text-main">{event.created_at || 'Recent'}</span></span>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="space-y-3">
                  <div className="flex justify-between text-xs font-bold uppercase tracking-tighter">
                    <span className="text-text-muted">Capacity Status</span>
                    <span className={isFull ? "text-rose-500" : "text-primary"}>
                      {joinedCount} / {limitCount} Joined
                    </span>
                  </div>
                  <div className="w-full h-2 bg-app-bg rounded-full overflow-hidden">
                    <div 
                      className={`h-full transition-all duration-700 ease-out ${isFull ? 'bg-rose-500' : 'bg-primary'}`} 
                      style={{ width: `${progress}%` }} 
                    />
                  </div>
                </div>
              </div>

              {/* Action Button: DELETE */}
              <div className="px-6 pb-6 mt-auto">
                <button 
                  onClick={() => handleDelete(event.id)}
                  className="w-full py-3 flex items-center justify-center gap-2 rounded-xl font-black text-sm tracking-wide transition-all bg-white border border-surface-dark text-rose-500 hover:bg-rose-50 hover:border-rose-200 active:scale-95"
                >
                  <Trash2 size={16} />
                  DELETE EVENT
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Empty State */}
      {!loading && events.length === 0 && (
        <div className="text-center py-24 bg-surface border border-dashed border-surface-dark rounded-[2rem]">
          <Search size={48} className="mx-auto text-text-muted mb-4 opacity-20" />
          <p className="text-text-muted font-black text-xl tracking-tight">No Events Created Yet</p>
          <p className="text-text-muted/60 text-sm mt-1">Start by clicking the button in the top right.</p>
        </div>
      )}
    </div>
  );
};

export default MyEvents;