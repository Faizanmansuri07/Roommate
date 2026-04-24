import React, { useState, useMemo, useEffect } from 'react';
import { UserMinus, Search, ChevronDown } from 'lucide-react';
import SectionHeader from '../components/SectionHeader'; // Adjust path if necessary
import useFetch from '../../../Hooks/useFetch';

const ParticipantsList = () => {
  const { loading, error, fetchData } = useFetch();
  const [participants, setParticipants] = useState([]);
  
  // 1. Filter & Search State
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');

  useEffect(() => {
    getParticipants();
  }, []);

  async function getParticipants() {
    const data = await fetchData("http://localhost:5000/event/getParticipants", "post");
    if (data.success) {
      setParticipants(data.approvedParticipants);
    }
  }

  // 2. Extract unique events from participants for the Dropdown
  const uniqueEvents = useMemo(() => {
    const eventsMap = {};
    participants.forEach(p => {
      if (p.Event) {
        eventsMap[p.Event.id] = { id: p.Event.id, name: p.Event.name };
      }
    });
    return Object.values(eventsMap);
  }, [participants]);

  // 3. Logic: Combined Filter and Search
  const filteredParticipants = useMemo(() => {
    return participants.filter(p => {
      const name = p.User?.name || "";
      const eventId = p.Event?.id || "";
      
      const matchesSearch = name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesFilter = activeFilter === 'all' || String(eventId) === String(activeFilter);
      
      return matchesSearch && matchesFilter;
    });
  }, [searchQuery, activeFilter, participants]);

    async function removeUser(e,eventId, userId, tableId) {
      const outcome = e.target.value;
      console.log(outcome);
      
      const data = await fetchData("http://localhost:5000/event/outcome", "post", {outcome, eventId, userId, tableId})
      if(data.success) {
        getParticipants()
      }
      
  }

  return (
    <div className="animate-in fade-in duration-700">
      {/* 4. Implement SectionHeader */}
      <SectionHeader 
        title="Participants" 
        events={uniqueEvents} 
        onSearch={setSearchQuery} 
        onFilter={setActiveFilter} 
      />

      <p className="text-text-muted font-medium mb-6 -mt-4">
        Manage roles and monitor the performance of all event members.
      </p>

      {/* Table Section */}
      <div className="bg-surface border border-surface-dark rounded-3xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-app-bg border-b border-surface-dark">
              <tr>
                <th className="px-8 py-5 text-[10px] font-black text-text-muted uppercase tracking-widest">User Details</th>
                <th className="px-8 py-5 text-[10px] font-black text-text-muted uppercase tracking-widest">Event</th>
                <th className="px-8 py-5 text-[10px] font-black text-text-muted uppercase tracking-widest">Role</th>
                <th className="px-8 py-5 text-[10px] font-black text-text-muted uppercase tracking-widest">Email</th>
                <th className="px-8 py-5 text-[10px] font-black text-text-muted uppercase tracking-widest text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-dark">
              {loading ? (
                <tr>
                  <td colSpan="5" className="px-8 py-10 text-center text-text-muted font-medium">Loading participants...</td>
                </tr>
              ) : filteredParticipants.length > 0 ? (
                filteredParticipants.map(user => (
                  <tr key={user.id} className="hover:bg-app-bg/30 transition-colors group">
                    <td className="px-8 py-5">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center font-black text-xs">
                          {user.User?.name?.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <p className="font-bold text-text-main text-sm">{user.User?.name}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-5 text-sm font-medium text-text-muted">{user.Event?.name}</td>
                    <td className="px-8 py-5">
                      <span className={`px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-tight ${
                        user.role === 'Coordinator' 
                        ? 'bg-primary text-white' 
                        : 'bg-surface-dark text-text-muted'
                      }`}>
                        {user.role || "Participant"}
                      </span>
                    </td>
                    <td className="px-8 py-5">
                        <p className="text-xs text-text-muted">{user.User?.name?.replace(/\s+/g, '').toLowerCase()}@gmail.com</p>
                    </td>
                    <td className="px-8 py-5 text-right">
                      <div className="flex justify-end gap-2">
                        <button 
                        onClick={(e) => removeUser(e,user.event_id,user.User.id,user.id)}
                        value="Reject" className="p-2 text-rose-500 hover:bg-rose-50 rounded-lg transition-colors">
                          remove
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="px-8 py-20 text-center text-text-muted font-medium bg-white">
                    No participants found matching your criteria.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ParticipantsList;