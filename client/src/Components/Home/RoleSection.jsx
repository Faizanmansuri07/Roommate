import React from 'react';

const RoleSection = () => {
  return (
    <section className="px-[8%] py-20 bg-app-bg">
      <div className="text-center mb-16">
        <h2 className="text-3xl font-bold text-text-main">Choose Your Role</h2>
        <div className="w-20 h-1.5 bg-secondary mx-auto mt-4 rounded-full"></div>
      </div>

      <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
        {/* Organizer Card */}
        <div className="group p-10 rounded-3xl bg-surface border border-surface-dark hover:border-primary transition-all hover:shadow-2xl hover:shadow-primary/10">
          <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-primary transition-colors">
             <span className="text-primary group-hover:text-white text-3xl font-bold">O</span>
          </div>
          <h3 className="text-2xl font-bold text-text-main mb-4">Organizer</h3>
          <p className="text-text-muted leading-relaxed">
            Create and manage events, assign tasks, and monitor participants. Get full control over your logistics.
          </p>
        </div>

        {/* Participant Card */}
        <div className="group p-10 rounded-3xl bg-surface border border-surface-dark hover:border-secondary transition-all hover:shadow-2xl hover:shadow-secondary/10">
          <div className="w-16 h-16 bg-secondary/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-secondary transition-colors">
             <span className="text-secondary group-hover:text-white text-3xl font-bold">P</span>
          </div>
          <h3 className="text-2xl font-bold text-text-main mb-4">Participant</h3>
          <p className="text-text-muted leading-relaxed">
            Join events, complete tasks, and collaborate with teams. Stay updated with real-time notifications.
          </p>
        </div>
      </div>
    </section>
  );
};

export default RoleSection;