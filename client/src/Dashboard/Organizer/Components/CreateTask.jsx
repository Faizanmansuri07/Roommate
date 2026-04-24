import React, { useState } from 'react';
import {
  PlusCircle,
  Type,
  AlignLeft,
  Users,
  ListTodo,
  CheckSquare,
  Calendar
} from 'lucide-react';
import useFetch from '../../../Hooks/useFetch';

const CreateTask = ({ createTask, formData, setFormData, events }) => {
  const [participants, setParticipants] = useState([]);
  const { loading, error, fetchData } = useFetch();

  const toggleParticipant = (userId) => {
    const currentSelected = formData.assignedTo || [];

    if (currentSelected.includes(userId)) {
      setFormData({
        ...formData,
        assignedTo: currentSelected.filter(id => id !== userId)
      });
    } else {
      setFormData({
        ...formData,
        assignedTo: [...currentSelected, userId]
      });
    }
  };

  async function getParticipants(e) {
    const selectedEventId = e.target.value;

    // Update formData + reset assigned users
    setFormData({
      ...formData,
      eventId: selectedEventId,
      assignedTo: []
    });

    const data = await fetchData(
      "http://localhost:5000/event/specificParticipants",
      "POST",
      { eventId: selectedEventId }
    );

    if (data?.success && data.participants?.length > 0) {
      setParticipants(data.participants);
    } else {
      setParticipants([]);
    }
  }

  return (
    <div className="bg-white border border-surface-dark rounded-[2rem] p-8 shadow-sm max-w-2xl mx-auto">
      
      {/* Header */}
      <div className="flex items-center gap-3 mb-8">
        <div className="p-3 bg-primary/10 text-primary rounded-2xl">
          <ListTodo size={24} />
        </div>
        <div>
          <h2 className="text-xl font-black text-text-main">Create New Task</h2>
          <p className="text-sm text-text-muted">
            Assign objectives to your event participants
          </p>
        </div>
      </div>

      <form onSubmit={createTask} className="space-y-6">
        
        {/* Task Name */}
        <div className="space-y-2">
          <label className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-text-muted ml-1">
            <Type size={14} />
            Task Title
          </label>
          <input
            required
            type="text"
            placeholder="e.g. Set up the main stage"
            value={formData.name}
            onChange={(e) =>
              setFormData({ ...formData, name: e.target.value })
            }
            className="w-full px-5 py-3 bg-app-bg border border-surface-dark rounded-2xl"
          />
        </div>

        {/* Select Event */}
        <div className="space-y-2">
          <label className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-text-muted ml-1">
            <Calendar size={14} />
            Select Event
          </label>
          <select
            required
            value={formData.eventId}
            onChange={getParticipants}
            className="w-full px-5 py-3 bg-app-bg border border-surface-dark rounded-2xl"
          >
            <option value="">Choose an Event</option>
            {events?.map(event => (
              <option key={event.id} value={event.id}>
                {event.name}
              </option>
            ))}
          </select>
        </div>

        {/* Description */}
        <div className="space-y-2">
          <label className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-text-muted ml-1">
            <AlignLeft size={14} />
            Task Description
          </label>
          <textarea
            required
            rows="3"
            placeholder="Provide details about the task..."
            value={formData.discription}
            onChange={(e) =>
              setFormData({ ...formData, discription: e.target.value })
            }
            className="w-full px-5 py-3 bg-app-bg border border-surface-dark rounded-2xl"
          />
        </div>

        {/* Participants */}
        <div className="space-y-2">
          <label className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-text-muted ml-1">
            <Users size={14} />
            Assign Participants
          </label>

          <div className="bg-app-bg border border-surface-dark rounded-2xl overflow-hidden">
            <div className="max-h-48 overflow-y-auto p-2 space-y-1">
              
              {participants.length > 0 ? (
                participants.map((participant) => (
                  <label
                    key={participant.user_id}
                    className="flex items-center justify-between p-3 rounded-xl hover:bg-white cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      
                      {/* Avatar */}
                      <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center text-[10px] font-black">
                        {participant.User.name
                          .split(' ')
                          .map(n => n[0])
                          .join('')
                          .toUpperCase()
                          .substring(0, 2)}
                      </div>

                      <span className="text-sm font-bold">
                        {participant.User.name}
                      </span>
                    </div>

                    {/* Checkbox */}
                    <div className="relative flex items-center">
                      <input
                        type="checkbox"
                        className="peer hidden"
                        checked={formData.assignedTo?.includes(participant.user_id)}
                        onChange={() =>
                          toggleParticipant(participant.user_id)
                        }
                      />
                      <div className="w-6 h-6 border-2 rounded-lg flex items-center justify-center peer-checked:bg-primary">
                        <CheckSquare size={14} className="text-white opacity-0 peer-checked:opacity-100" />
                      </div>
                    </div>
                  </label>
                ))
              ) : (
                <div className="p-4 text-center text-xs text-text-muted">
                  No participants available.
                </div>
              )}

            </div>
          </div>
        </div>

                <div className="space-y-2">
          <label className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-text-muted ml-1">
            <Type size={14} />
            Deadline
          </label>
          <input
            required
            type="date"
            placeholder="e.g. Set up the main stage"
            value={formData.date}
            onChange={(e) =>
              setFormData({ ...formData, date: e.target.value })
            }
            className="w-full px-5 py-3 bg-app-bg border border-surface-dark rounded-2xl"
          />
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="w-full mt-4 flex items-center justify-center gap-2 bg-primary text-white py-4 rounded-2xl"
        >
          <PlusCircle size={20} />
          Give Task
        </button>



      </form>
    </div>
  );
};

export default CreateTask;