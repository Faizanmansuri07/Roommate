import React, { useState, useEffect } from 'react';
import { CalendarDays, User2, MapPin, CheckCircle2 } from 'lucide-react';
import useFetch from '../../../Hooks/useFetch';
import { useUser } from '../../../Context/UserContext';

const JoinedEvents = () => {
  const { loading, error, fetchData } = useFetch();
  const { user } = useUser();
  const [events, setEvents] = useState([]);

  useEffect(() => {
    if (user) {
      getJoinedEvents();
    }
  }, [user]);

  async function getJoinedEvents() {
    const data = await fetchData("http://localhost:5000/event/getAllEvents", "post", { userId: user.id });
    if (data.success) {
      const joined = data.events.filter(event => 
        event.eventParticipants && 
        event.eventParticipants.some(p => p.status === 'approved')
      );
      setEvents(joined);
    }
  }

  return (
    <div className="animate-in slide-in-from-bottom-4 duration-500 max-w-7xl mx-auto">
      <div className="mb-8">
        <h2 className="text-2xl font-black text-slate-800">My Joined Events</h2>
        <p className="text-slate-500 font-medium">Events you are currently participating in.</p>
      </div>

      {loading ? (
        <div className="text-center py-20 text-slate-500">Loading your events...</div>
      ) : events.length === 0 ? (
        <div className="text-center py-20 bg-white border border-dashed border-slate-200 rounded-3xl">
          <CalendarDays size={48} className="mx-auto text-slate-300 mb-4" />
          <p className="text-slate-500 font-bold tracking-tight">You haven't joined any events yet.</p>
          <p className="text-slate-400 text-sm mt-1">Go to Explore Events to find something interesting!</p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.map((event) => {
            const initials = event.name.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2);
            return (
              <div key={event.id} className="bg-white border border-slate-200 rounded-2xl p-6 hover:shadow-lg transition-all flex flex-col relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-50 rounded-bl-full -z-0"></div>
                
                <div className="flex justify-between items-start mb-4 relative z-10">
                   <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center font-bold text-lg">
                      {initials}
                   </div>
                   <div className="flex items-center gap-1 bg-emerald-100 text-emerald-700 px-2 py-1 rounded-md text-xs font-bold">
                     <CheckCircle2 size={12} /> Joined
                   </div>
                </div>
                
                <h3 className="font-bold text-lg text-slate-800 mb-2 relative z-10">{event.name}</h3>
                <p className="text-sm text-slate-500 line-clamp-2 mb-4 flex-1 relative z-10">{event.description}</p>
                
                <div className="pt-4 border-t border-slate-100 mt-auto relative z-10">
                  <div className="flex items-center gap-2 text-xs font-medium text-slate-500 mb-2">
                    <User2 size={14} className="text-indigo-500" />
                    <span>Host: {event.creator?.name || 'Unknown'}</span>
                  </div>
                  <div className="flex justify-between items-center text-xs font-bold text-slate-600">
                    <span>{event.total_participants} / {event.participant_limit} Participants</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default JoinedEvents;
