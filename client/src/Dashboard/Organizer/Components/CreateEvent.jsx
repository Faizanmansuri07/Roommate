import React, { useState } from 'react';
import { PlusCircle, Type, AlignLeft, Users, CalendarPlus } from 'lucide-react';

const CreateEvent = ({createEvent, formData, setFormData}) => {


  return (
    <div className="bg-white border border-surface-dark rounded-[2rem] p-8 shadow-sm max-w-2xl mx-auto">
      {/* Header */}
      <div className="flex items-center gap-3 mb-8">
        <div className="p-3 bg-primary/10 text-primary rounded-2xl">
          <CalendarPlus size={24} />
        </div>
        <div>
          <h2 className="text-xl font-black text-text-main">Create New Event</h2>
          <p className="text-sm text-text-muted">Fill in the details to host a new session</p>
        </div>
      </div>

      <form onSubmit={createEvent} className="space-y-6">
        {/* Event Name */}
        <div className="space-y-2">
          <label className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-text-muted ml-1">
            <Type size={14} />
            Event Name
          </label>
          <input
            required
            type="text"
            placeholder="e.g. Global Tech Summit"
            value={formData.name}
            onChange={(e) => setFormData({...formData, name: e.target.value})}
            className="w-full px-5 py-3 bg-app-bg border border-surface-dark rounded-2xl text-text-main placeholder:text-text-muted/50 focus:ring-2 focus:ring-primary/20 outline-none transition-all font-medium"
          />
        </div>

        {/* Description */}
        <div className="space-y-2">
          <label className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-text-muted ml-1">
            <AlignLeft size={14} />
            Description
          </label>
          <textarea
            required
            rows="4"
            placeholder="What is this event about?"
            value={formData.discription}
            onChange={(e) => setFormData({...formData, discription: e.target.value})}
            className="w-full px-5 py-3 bg-app-bg border border-surface-dark rounded-2xl text-text-main placeholder:text-text-muted/50 focus:ring-2 focus:ring-primary/20 outline-none transition-all font-medium resize-none"
          />
        </div>

        {/* Participant Limit */}
        <div className="space-y-2">
          <label className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-text-muted ml-1">
            <Users size={14} />
            Participant Limit
          </label>
          <div className="relative w-full sm:w-48">
            <input
              required
              type="number"
              min="1"
              placeholder="0"
              value={formData.limit}
              onChange={(e) => setFormData({...formData, limit: e.target.value})}
              className="w-full pl-5 pr-12 py-3 bg-app-bg border border-surface-dark rounded-2xl text-text-main focus:ring-2 focus:ring-primary/20 outline-none font-bold"
            />
            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-[10px] font-black text-text-muted uppercase">Max</span>
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full mt-4 flex items-center justify-center gap-2 bg-primary text-white py-4 rounded-2xl font-black text-sm uppercase tracking-widest hover:opacity-90 shadow-lg shadow-primary/20 transition-all active:scale-[0.98]"
        >
          <PlusCircle size={20} />
          Add Event
        </button>
      </form>
    </div>
  );
};

export default CreateEvent;