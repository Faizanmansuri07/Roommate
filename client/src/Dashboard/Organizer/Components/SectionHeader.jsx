import React from 'react';
import { Search, ChevronDown } from 'lucide-react';

const SectionHeader = ({ title, events, onSearch, onFilter }) => {
  return (
    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8">
      <h2 className="text-2xl font-black text-text-main">{title}</h2>
      
      <div className="flex flex-col sm:flex-row items-center gap-3">
        {/* Search Bar */}
        <div className="relative w-full sm:w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" size={16} />
          <input 
            type="text" 
            placeholder="Search..."
            onChange={(e) => onSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-white border border-surface-dark rounded-xl text-sm focus:ring-2 focus:ring-primary/20 outline-none"
          />
        </div>

        {/* Event Dropdown */}
        <div className="relative w-full sm:w-56">
          <select 
            onChange={(e) => onFilter(e.target.value)}
            className="w-full appearance-none pl-4 pr-10 py-2 bg-white border border-surface-dark rounded-xl text-sm font-semibold text-text-main focus:ring-2 focus:ring-primary/20 outline-none cursor-pointer"
          >
            <option value="all">All Events</option>
            {events.map(event => (
              <option key={event.id} value={event.id}>{event.name}</option>
            ))}
          </select>
          <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted pointer-events-none" size={16} />
        </div>
      </div>
    </div>
  );
};

export default SectionHeader