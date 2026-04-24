import React, { useState, useMemo, useEffect } from 'react';
import { Check, X } from 'lucide-react';
import SectionHeader from '../Components/SectionHeader';
import useFetch from '../../../Hooks/useFetch';

const JoinRequests = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');
  const [eventRequests, setEventRequest] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const { loading, error, fetchData } = useFetch();

  useEffect(() => {
    getRequest();
  }, []);

  async function getRequest() {
    const data = await fetchData("http://localhost:5000/event/showRequest", "post");
    // Ensure we are setting an array even if the response is unexpected
    setEventRequest(data.eventRequests || []);
  }

  // 1. Extract unique events from the requests to populate the Filter Dropdown
  const uniqueEventsForFilter = useMemo(() => {
    const eventsMap = {};
    eventRequests.forEach(req => {
      if (req.Event) {
        eventsMap[req.Event.id] = { id: req.Event.id, name: req.Event.name };
      }
    });
    return Object.values(eventsMap);
  }, [eventRequests]);

  // 2. Filter Logic adapted for the nested API structure (User.name and Event.name)
  const filteredRequests = useMemo(() => {
    return eventRequests.filter(req => {
      // Search by User Name or Summary
      const name = req.User?.name || "";
      const summary = req.summary || "";
      
      const matchesSearch = 
        name.toLowerCase().includes(searchQuery.toLowerCase()) || 
        summary.toLowerCase().includes(searchQuery.toLowerCase());

      // Filter by Event ID
      const matchesFilter = activeFilter === 'all' || String(req.Event?.id) === String(activeFilter);
      
      return matchesSearch && matchesFilter;
    });
  }, [searchQuery, activeFilter, eventRequests]);

  async function outComeOfRequest(e,eventId, userId, tableId) {
      const outcome = e.target.value
      const data = await fetchData("http://localhost:5000/event/outcome", "post", {outcome, eventId, userId, tableId})
      getRequest()
  }

  return (
    <div className="animate-in fade-in duration-500 max-w-7xl mx-auto p-4">
      {/* SectionHeader with dynamic events and functional search/filter */}
      <SectionHeader 
        title="Join Requests" 
        events={uniqueEventsForFilter} 
        onSearch={setSearchQuery} 
        onFilter={setActiveFilter} 
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
        {loading ? (
          <div className="col-span-full text-center py-20">Loading requests...</div>
        ) : filteredRequests.length > 0 ? (
          filteredRequests.map(req => (
            <div 
              key={req.id} 
              className="flex flex-col bg-white border border-surface-dark rounded-3xl overflow-hidden transition-all hover:shadow-xl hover:shadow-primary/5 hover:border-primary/20"
            >
              {/* Card Header & Content */}
              <div className="pt-6 pl-6 pr-6 flex-1">
                <div className="flex justify-between items-start mb-4">
                  {/* Avatar with Initials */}
                  <div className="w-14 h-14 rounded-2xl bg-app-bg border border-surface-dark flex items-center justify-center text-primary font-bold shrink-0 shadow-sm">
                    {req.User?.name ? 
                      req.User.name.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2) 
                      : '??'}
                  </div>
                  {/* Event Badge */}
                  <span className="px-2.5 py-1 bg-primary/10 text-primary text-[10px] font-black rounded-lg uppercase tracking-wider max-w-[120px] truncate">
                    {req.Event?.name}
                  </span>
                </div>
                
                {/* User Info */}
                <div className="mb-6">
                  <button 
                    onClick={() => setSelectedUser(req.User)}
                    className="font-bold text-xl text-text-main mb-1 hover:text-primary transition-colors text-left truncate w-full"
                  >
                    {req.User?.name}
                  </button>
                  <p className="text-sm text-text-muted font-medium line-clamp-2 min-h-[40px]">
                    {req.User?.name ? `${req.User.name.toLowerCase().replace(' ', '.')}@gmail.com` : 'No email'}
                  </p>
                </div>
              </div>
              
              {/* Card Footer: Action Buttons */}
              <div className="p-4 bg-gray-50/50 border-t border-surface-dark grid grid-cols-2 gap-3">
                <button 
                value="Reject"
                onClick={(e) => outComeOfRequest(e,req.Event.id, req.User.id, req.id)}
                className="flex items-center justify-center gap-2 px-4 py-2.5 bg-white border border-surface-dark text-red-500 text-sm font-bold rounded-xl hover:bg-red-50 hover:border-red-200 transition-all active:scale-95">
                  <X size={16} />
                  Reject
                </button>
                <button 
                value={"Accept"}
                onClick={(e) => outComeOfRequest(e,req.Event.id, req.User.id, req.id)}
                className="flex items-center justify-center gap-2 px-4 py-2.5 bg-primary text-white text-sm font-bold rounded-xl hover:opacity-90 shadow-lg shadow-primary/10 transition-all active:scale-95">
                  <Check size={16} />
                  Accept
                </button>
              </div>
            </div>
          ))
        ) : (
          /* Empty State */
          <div className="col-span-full text-center py-20 bg-white border border-dashed border-surface-dark rounded-3xl">
            <p className="text-text-muted font-medium">
              {searchQuery || activeFilter !== 'all' 
                ? "No requests found matching your criteria." 
                : "No pending join requests."}
            </p>
          </div>
        )}
      </div>

      {/* User Profile Modal */}
      {selectedUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
          <div className="bg-white rounded-3xl w-full max-w-md overflow-hidden shadow-2xl animate-in zoom-in-95 duration-200">
            <div className="p-6 bg-slate-50 border-b border-slate-200 flex justify-between items-center">
              <h3 className="font-bold text-lg text-slate-800">Participant Profile</h3>
              <button onClick={() => setSelectedUser(null)} className="text-slate-400 hover:text-slate-700">
                <X size={20} />
              </button>
            </div>
            <div className="p-6 text-center">
              <div className="w-24 h-24 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center text-3xl font-black mx-auto mb-4 border border-indigo-200 shadow-sm">
                {selectedUser.name?.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2)}
              </div>
              <h4 className="text-2xl font-black text-slate-800">{selectedUser.name}</h4>
              <p className="text-slate-500 font-medium mb-6">
                {selectedUser.name ? `${selectedUser.name.toLowerCase().replace(' ', '.')}@gmail.com` : 'No email'}
              </p>
              
              <div className="grid grid-cols-2 gap-4 text-left">
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                  <p className="text-xs font-bold text-slate-400 uppercase">Reliability</p>
                  <p className="text-lg font-bold text-emerald-600">98%</p>
                </div>
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                  <p className="text-xs font-bold text-slate-400 uppercase">Avg. Rating</p>
                  <p className="text-lg font-bold text-indigo-600">4.8 / 5</p>
                </div>
              </div>
              
              <button 
                onClick={() => setSelectedUser(null)}
                className="w-full mt-6 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default JoinRequests;