import React from 'react';

const Hero = () => {
  return (
    <section className="relative px-[8%] py-24 md:py-32 bg-app-bg overflow-hidden">
      
      {/* --- GRID BACKGROUND START --- */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `
            linear-gradient(to right, var(--color-surface-dark) 1px, transparent 1px),
            linear-gradient(to bottom, var(--color-surface-dark) 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px',
          maskImage: 'radial-gradient(ellipse at center, black, transparent 80%)',
          WebkitMaskImage: 'radial-gradient(ellipse at center, black, transparent 80%)',
        }}
      />
      {/* --- GRID BACKGROUND END --- */}

      <div className="relative z-10 flex flex-col items-center text-center">
        {/* Small Badge */}
        <div className="mb-6 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-bold tracking-wide animate-fade-in">
          ✨ New: Task management for teams
        </div>

        <h1 className="text-5xl md:text-7xl font-black text-text-main leading-[1.05] mb-8 max-w-4xl tracking-tight">
          Manage <span className="text-primary">Events</span> and <span className="text-secondary">Teams</span> Efficiently
        </h1>
        
        <p className="text-lg md:text-xl text-text-muted max-w-2xl mb-12 leading-relaxed">
          Create events, assign tasks, collaborate with participants, and track progress in real-time. The blueprint for your next successful experience.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-5">
          <button className="bg-primary text-white px-10 py-4 rounded-xl font-bold text-lg hover:bg-primary-dark transition-all shadow-xl shadow-primary/20 hover:-translate-y-1">
            Create Event
          </button>
          <button className="bg-white border border-surface-dark text-text-main px-10 py-4 rounded-xl font-bold text-lg hover:bg-surface transition-all hover:border-text-muted/30">
            Join Event
          </button>
        </div>

        {/* Optional: Social proof or mini-stats below buttons */}
        <div className="mt-16 pt-8 border-t border-surface-dark/50 w-full max-w-3xl flex justify-around items-center opacity-60 grayscale">
            <span className="font-bold text-text-muted text-sm uppercase tracking-widest italic">Trusted by 200+ Event Organizers</span>
        </div>
      </div>
    </section>
  );
};

export default Hero;