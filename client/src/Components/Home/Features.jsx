import React from 'react';

const features = [
  {
    title: "Task Assignment & Tracking",
    description: "Break down events into actionable tasks. Assign them to team members and monitor progress in real-time.",
    icon: "📋", // You can replace these with Lucide icons like <ClipboardList />
    color: "primary"
  },
  {
    title: "Real-time Chat & File Sharing",
    description: "Stay connected with your team. Share documents, images, and updates instantly within the event dashboard.",
    icon: "💬", 
    color: "secondary"
  },
  {
    title: "Team Collaboration",
    description: "Invite organizers and participants to work together. Seamlessly sync changes across all devices.",
    icon: "🤝",
  },
  {
    title: "Performance Analytics",
    description: "Track ticket sales, participant engagement, and task completion rates with visual data insights.",
    icon: "📊",
  },
  {
    title: "Role-based Permissions",
    description: "Secure your event data by defining who can view, edit, or manage specific sections of your event.",
    icon: "🛡️",
  }
];

const Features = () => {
  return (
    <section className="px-[8%] py-24 bg-app-bg">
      <div className="max-w-4xl mb-16">
        <h2 className="text-primary font-bold tracking-widest text-sm uppercase mb-3">
          Platform Capabilities
        </h2>
        <h3 className="text-4xl md:text-5xl font-black text-text-main leading-tight">
          Powerful Features for Seamless <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
            Event Management
          </span>
        </h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {features.map((feature, index) => (
          <div 
            key={index} 
            className="p-8 rounded-3xl bg-surface border border-surface-dark hover:border-primary/30 transition-all duration-300 hover:shadow-xl hover:shadow-primary/5 group"
          >
            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-2xl mb-6 bg-app-bg border border-surface-dark group-hover:scale-110 transition-transform duration-300 shadow-sm`}>
              {feature.icon}
            </div>
            
            <h4 className="text-xl font-bold text-text-main mb-3 group-hover:text-primary transition-colors">
              {feature.title}
            </h4>
            
            <p className="text-text-muted leading-relaxed text-sm md:text-base">
              {feature.description}
            </p>
          </div>
        ))}

        {/* Call to action card inside the grid */}
        <div className="p-8 rounded-3xl bg-primary flex flex-col justify-center items-center text-center text-white">
          <h4 className="text-2xl font-bold mb-4">Ready to start?</h4>
          <p className="text-white/80 text-sm mb-6">Experience all these features in one powerful dashboard.</p>
          <button className="bg-white text-primary px-6 py-2 rounded-full font-bold hover:bg-secondary hover:text-white transition-all">
            Get Started
          </button>
        </div>
      </div>
    </section>
  );
};

export default Features;