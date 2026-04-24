import React from 'react';
import { User, Star, Award, CheckCircle2, Calendar, TrendingUp, Mail, MapPin } from 'lucide-react';

import { useUser } from '../../../Context/UserContext';

const Profile = () => {
  const { user } = useUser();
  
  // Real Data with Fallbacks
  const profileData = {
    name: user?.name || "Participant Name",
    role: "Event Participant",
    email: user?.email || "No Email",
    location: "Global",
    rating: 4.8,
    eventsJoined: 1, // You could fetch actual count
    tasksCompleted: 12,
    reliability: 98,
    collaboration: 92,
    speed: 85
  };

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Header / Banner Section */}
      <div className="bg-surface border border-surface-dark rounded-3xl p-8 mb-8 shadow-sm relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -mr-16 -mt-16"></div>
        
        <div className="flex flex-col md:flex-row items-center gap-8 relative z-10">
          {/* Profile Picture Placeholder */}
          <div className="w-32 h-32 bg-app-bg border-4 border-surface-dark rounded-full flex items-center justify-center text-primary relative">
            <User size={60} strokeWidth={1.5} />
            <div className="absolute bottom-1 right-1 bg-emerald-500 w-6 h-6 rounded-full border-4 border-white"></div>
          </div>

          <div className="flex-1 text-center md:text-left">
            <h1 className="text-3xl font-black text-text-main">{profileData.name}</h1>
            <p className="text-text-muted font-medium flex items-center justify-center md:justify-start gap-2 mt-1">
              {profileData.role} • <Mail size={14} /> {profileData.email}
            </p>
            
            {/* Rating Display */}
            <div className="flex items-center justify-center md:justify-start gap-1 mt-4">
              {[...Array(5)].map((_, i) => (
                <Star 
                  key={i} 
                  size={18} 
                  fill={i < Math.floor(profileData.rating) ? "var(--color-primary)" : "none"} 
                  className={i < Math.floor(profileData.rating) ? "text-primary" : "text-surface-dark"} 
                />
              ))}
              <span className="ml-2 font-bold text-text-main">{profileData.rating} / 5.0</span>
            </div>
          </div>

          <button className="bg-primary text-white px-8 py-3 rounded-xl font-bold hover:bg-primary-dark transition-all shadow-lg shadow-primary/20">
            Edit Profile
          </button>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column: Quick Stats */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-surface border border-surface-dark rounded-2xl p-6">
            <h3 className="font-bold text-text-main mb-6 flex items-center gap-2">
              <Award className="text-primary" size={20} /> Achievements
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-app-bg rounded-xl text-center border border-surface-dark">
                <p className="text-2xl font-black text-primary">{profileData.eventsJoined}</p>
                <p className="text-xs font-bold text-text-muted uppercase tracking-tighter">Events Joined</p>
              </div>
              <div className="p-4 bg-app-bg rounded-xl text-center border border-surface-dark">
                <p className="text-2xl font-black text-emerald-600">{profileData.tasksCompleted}</p>
                <p className="text-xs font-bold text-text-muted uppercase tracking-tighter">Tasks Done</p>
              </div>
            </div>
          </div>

          <div className="bg-surface border border-surface-dark rounded-2xl p-6">
            <h3 className="font-bold text-text-main mb-4">Contact Info</h3>
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-text-muted text-sm">
                <MapPin size={16} /> {profileData.location}
              </div>
              <div className="flex items-center gap-3 text-text-muted text-sm">
                <Calendar size={16} /> Joined Oct 2023
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Performance Statistics */}
        <div className="lg:col-span-2">
          <div className="bg-surface border border-surface-dark rounded-2xl p-8 h-full">
            <h3 className="text-xl font-black text-text-main mb-8 flex items-center gap-2">
              <TrendingUp className="text-primary" size={24} /> Performance Statistics
            </h3>

            <div className="space-y-8">
              {/* Stat Item: Reliability */}
              <div className="space-y-2">
                <div className="flex justify-between text-sm font-bold">
                  <span className="text-text-main">Reliability (Task Completion)</span>
                  <span className="text-primary">{profileData.reliability}%</span>
                </div>
                <div className="w-full h-3 bg-app-bg rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-primary transition-all duration-1000" 
                    style={{ width: `${profileData.reliability}%` }}
                  />
                </div>
              </div>

              {/* Stat Item: Collaboration */}
              <div className="space-y-2">
                <div className="flex justify-between text-sm font-bold">
                  <span className="text-text-main">Team Collaboration</span>
                  <span className="text-primary">{profileData.collaboration}%</span>
                </div>
                <div className="w-full h-3 bg-app-bg rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-primary transition-all duration-1000" 
                    style={{ width: `${profileData.collaboration}%` }}
                  />
                </div>
              </div>

              {/* Stat Item: Speed */}
              <div className="space-y-2">
                <div className="flex justify-between text-sm font-bold">
                  <span className="text-text-main">Deadline Punctuality</span>
                  <span className="text-primary">{profileData.speed}%</span>
                </div>
                <div className="w-full h-3 bg-app-bg rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-primary transition-all duration-1000" 
                    style={{ width: `${profileData.speed}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Bottom Insight */}
            <div className="mt-12 p-6 bg-blue-50 border border-blue-100 rounded-2xl flex gap-4 items-start">
              <div className="p-2 bg-white rounded-lg text-primary shadow-sm">
                <CheckCircle2 size={20} />
              </div>
              <div>
                <p className="text-blue-900 font-bold text-sm">You are in the top 5%!</p>
                <p className="text-blue-700 text-xs mt-1 leading-relaxed">
                  Your task completion speed and rating place you among the most reliable participants this month.
                </p>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};

export default Profile;