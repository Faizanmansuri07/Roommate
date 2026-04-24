import React from 'react';

const eventsData = [
  { id: 1, name: "Global Tech Summit", desc: "The future of AI and Web3 development.", participants: 120 },
  { id: 2, name: "Sunset Music Festival", desc: "A 3-day beachside music experience.", participants: 450 },
  { id: 3, name: "Startup Pitch Night", desc: "Connecting founders with top investors.", participants: 85 }
];

const Events = () => {
  return (
    <section className="px-[8%] py-20 bg-surface">
      <div className="flex justify-between items-end mb-12">
        <div>
          <h2 className="text-3xl font-bold text-text-main">Available Events</h2>
          <p className="text-text-muted">Explore and join upcoming experiences</p>
        </div>
        <button className="text-primary font-bold hover:underline">View All Events</button>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {eventsData.map(event => (
          <div key={event.id} className="bg-app-bg rounded-2xl overflow-hidden border border-surface-dark hover:shadow-xl transition-shadow">
            <div className="h-48 bg-gray-200 relative">
               <div className="absolute top-4 left-4 bg-white/90 px-3 py-1 rounded-lg text-xs font-bold text-primary">NEW</div>
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold text-text-main mb-2">{event.name}</h3>
              <p className="text-text-muted text-sm mb-6">{event.desc}</p>
              
              <div className="flex items-center justify-between border-t border-surface-dark pt-4">
                <span className="text-sm font-semibold text-text-main">👥 {event.participants} Joined</span>
                <button className="bg-primary/10 text-primary px-4 py-2 rounded-lg font-bold hover:bg-primary hover:text-white transition-all">
                  Join Now
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Events;