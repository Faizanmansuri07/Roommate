import React, { useState } from 'react';
import { Search, User2, CalendarDays, Filter } from 'lucide-react';
import { useEffect } from 'react';
import useFetch from '../../../Hooks/useFetch';
import { useUser } from '../../../Context/UserContext';

const ExploreEvents = () => {
  const {loading,error,fetchData} = useFetch();
  const [searchTerm, setSearchTerm] = useState("");
  const {user} = useUser();
    const [events, setEvents] = useState([]);
  
  useEffect(() => {
    getAllEvents();
  },[user])

  useEffect(() => {
    getAllEvents()
  }, [])

  async function getAllEvents() {
    const data = await fetchData("http://localhost:5000/event/getAllEvents", "post", {userId : user.id})
    if(data.success) {
      setEvents(data.events)
    } else {
      alert("Problem in getting events")
    }
    
  }
  console.log(events);
  

  async function bookRequest(eventId) {
      const data = await fetchData("http://localhost:5000/event/request", "post" ,{eventId, userId : user.id})
      if(data.success) {
        getAllEvents()
      }
  }

  // Filter logic: Exclude rejected events & match search
  const filteredEvents = events.filter(event => {
    const isRejected = event.eventParticipants && event.eventParticipants[0]?.status === 'rejected';
    return !isRejected && event.name.toLowerCase().includes(searchTerm.toLowerCase());
  });

  return (
    <div className="animate-in slide-in-from-bottom-4 duration-500">
      {/* Header & Search Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h2 className="text-2xl font-black text-text-main">Explore Events</h2>
          <p className="text-text-muted text-sm font-medium">Find and join the best events happening near you.</p>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted group-focus-within:text-primary transition-colors" size={18} />
            <input 
              type="text" 
              placeholder="Search events..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2.5 w-full md:w-64 bg-surface border border-surface-dark rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all shadow-sm"
            />
          </div>
          <button className="p-2.5 bg-surface border border-surface-dark rounded-xl text-text-muted hover:text-primary hover:border-primary transition-all shadow-sm">
            <Filter size={20} />
          </button>
        </div>
      </div>

      {/* Events Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredEvents.map((event, index) => {
          const initials = event.name.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2);
          const isFull = event.total_participants >= event.participant_limit;
          const progress = (event.total_participants / event.participant_limit) * 100;
          

          return (
            <div key={index} className="bg-surface border border-surface-dark rounded-2xl flex flex-col hover:shadow-xl hover:shadow-primary/5 transition-all group overflow-hidden">
              {/* Card Body */}
              <div className="p-6 flex-1">
                <div className="flex items-start justify-between mb-4">
                  <div className="w-14 h-14 bg-app-bg text-primary border border-surface-dark flex items-center justify-center rounded-2xl font-black text-xl group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                    {initials}
                  </div>
                  <span className="text-[10px] font-bold text-text-muted bg-app-bg px-2 py-1 rounded uppercase tracking-wider border border-surface-dark">
                    Starts {event.created_at}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-text-main leading-tight mb-2">{event.name}</h3>
                <p className="text-sm text-text-muted line-clamp-2 mb-4 leading-relaxed">{event.description}</p>

                {/* Metadata: Created By & At */}
                <div className="flex flex-col gap-2 mb-6 pt-4 border-t border-surface-dark/50">
                  <div className="flex items-center gap-2 text-xs font-semibold text-text-muted">
                    <User2 size={14} className="text-primary" />
                    <span>Created by: <span className="text-text-main">{event.creator.name}</span></span>
                  </div>
                  <div className="flex items-center gap-2 text-xs font-semibold text-text-muted">
                    <CalendarDays size={14} className="text-primary" />
                    <span>Posted on: <span className="text-text-main">{event.created_at}</span></span>
                  </div>
                </div>

                {/* Participation Progress */}
                <div className="space-y-3">
                  <div className="flex justify-between text-xs font-bold uppercase tracking-tighter">
                    <span className="text-text-muted">Capacity Status</span>
                    <span className={isFull ? "text-rose-500" : "text-primary"}>
                        {event.total_participants} / {event.participant_limit} Joined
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

              {/* Action Button */}
              <div className="px-6 pb-6 mt-auto">
                <button 
                  disabled={isFull || event.eventParticipants?.[0]?.status === "pending" || event.eventParticipants?.[0]?.status === "approved"}
                  onClick={() => bookRequest(event.id)}
                  className={`w-full py-3 rounded-xl font-black text-sm tracking-wide transition-all ${
                    isFull || event.eventParticipants?.[0]?.status === "pending" || event.eventParticipants?.[0]?.status === "approved"
                    ? 'bg-app-bg text-text-muted cursor-not-allowed border border-surface-dark' 
                    : 'bg-primary text-white hover:bg-primary-dark shadow-lg shadow-primary/20 active:scale-95'
                  }`}
                >
                  {event.eventParticipants?.[0]?.status === "pending" ? "WAITING CONFIRMATION" : 
                   event.eventParticipants?.[0]?.status === "approved" ? "ALREADY JOINED" : 
                   isFull ? 'EVENT REACHED CAPACITY' : 'JOIN EVENT NOW'}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Empty State (if search finds nothing) */}
      {filteredEvents.length === 0 && (
        <div className="text-center py-20 bg-surface border border-dashed border-surface-dark rounded-3xl">
          <Search size={40} className="mx-auto text-text-muted mb-4 opacity-20" />
          <p className="text-text-muted font-bold tracking-tight">No events found matching "{searchTerm}"</p>
        </div>
      )}
    </div>
  );
};

export default ExploreEvents;