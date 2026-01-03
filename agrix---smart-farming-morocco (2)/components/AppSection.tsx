
import React, { useState } from 'react';
import { Smartphone, Globe, Bell } from 'lucide-react';

interface AppSectionProps {
  onOpenDashboard: () => void;
}

const AppSection: React.FC<AppSectionProps> = ({ onOpenDashboard }) => {
  const [email, setEmail] = useState('');
  const [notified, setNotified] = useState(false);

  const handleNotify = (e: React.FormEvent) => {
    e.preventDefault();
    setNotified(true);
    setTimeout(() => setNotified(false), 5000);
  };

  return (
    <section id="app" className="py-24 transition-colors duration-500 relative">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          
          {/* Web Application Card (Solid Dark) */}
          <div className="bg-[#121212] p-12 rounded-[3.5rem] flex flex-col items-center text-center shadow-2xl min-h-[580px] justify-between border border-white/5">
            <div className="flex-grow flex flex-col items-center justify-center space-y-8">
              {/* Globe Icon Box */}
              <div className="w-28 h-28 bg-[#1e293b]/40 rounded-[2.2rem] flex items-center justify-center border border-[#3b82f6]/20 shadow-[0_0_40px_rgba(59,130,246,0.1)]">
                <Globe className="w-14 h-14 text-[#3b82f6]" strokeWidth={1.5} />
              </div>

              {/* Title and Badge */}
              <div className="flex items-center gap-4">
                <h4 className="text-4xl font-black text-white tracking-tight">Web Application</h4>
                <div className="bg-[#1e293b] px-4 py-2 rounded-full border border-[#3b82f6]/20">
                  <span className="text-[#3b82f6] text-[10px] font-black uppercase tracking-wider">COMING SOON</span>
                </div>
              </div>

              {/* Subtext */}
              <p className="text-stone-500 text-xs font-black uppercase tracking-[0.3em]">FULL BROWSER EXPERIENCE</p>
            </div>
            
            {/* White Button */}
            <button 
              onClick={onOpenDashboard}
              className="w-full bg-white text-black py-6 rounded-[1.8rem] font-black text-xl transition-all shadow-xl active:scale-95 hover:bg-stone-100"
            >
              Preview Dashboard
            </button>
          </div>

          {/* Mobile Apps Card (Dashed Border) */}
          <div className="bg-[#121212]/50 p-12 rounded-[3.5rem] border-2 border-dashed border-stone-800 flex flex-col items-center text-center min-h-[580px] justify-between">
            <div className="flex-grow flex flex-col items-center justify-center w-full">
              {/* Phone Icon Box */}
              <div className="w-20 h-20 bg-stone-800/50 text-stone-600 rounded-2xl flex items-center justify-center mb-10">
                <Smartphone className="w-10 h-10" strokeWidth={1} />
              </div>

              <div className="flex items-center gap-4 mb-4">
                <h4 className="text-3xl font-black text-stone-400">Mobile Apps</h4>
                <div className="bg-stone-800/50 px-4 py-1.5 rounded-full">
                  <span className="text-stone-500 text-[10px] font-black uppercase tracking-wider">COMING SOON</span>
                </div>
              </div>

              <p className="text-stone-500 text-lg font-medium max-w-[280px] mb-12 text-center">Native iOS & Android apps in final testing.</p>
              
              {/* Disabled Buttons */}
              <div className="space-y-4 w-full px-4">
                <button disabled className="w-full bg-stone-800/30 text-stone-600 py-5 rounded-2xl font-black text-xs uppercase tracking-widest cursor-not-allowed">
                  ANDROID
                </button>
                <button disabled className="w-full bg-stone-800/30 text-stone-600 py-5 rounded-2xl font-black text-xs uppercase tracking-widest cursor-not-allowed">
                  IOS (BETA)
                </button>
              </div>
            </div>

            {/* Waitlist Section */}
            <div className="w-full mt-10 space-y-6">
              <div className="w-full h-[1px] bg-stone-800"></div>
              <p className="text-[10px] font-black text-stone-500 uppercase tracking-[0.25em]">WAITLIST NOTIFICATION</p>
              
              <form onSubmit={handleNotify} className="relative w-full">
                <input 
                  type="email" required
                  className="w-full bg-black border border-stone-800 px-6 py-5 rounded-2xl text-sm text-white placeholder-stone-700 focus:outline-none focus:border-[#fbbf24] transition-all"
                  placeholder="Your email..."
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                />
                <button type="submit" className="absolute right-3 top-1/2 -translate-y-1/2 bg-[#fbbf24] text-black p-3 rounded-xl hover:bg-[#a3e635] transition-colors shadow-lg">
                  <Bell className="w-5 h-5" fill="black" />
                </button>
              </form>
              {notified && <p className="text-[10px] font-bold text-[#a3e635] mt-2 animate-pulse text-center">Email added to waitlist.</p>}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default AppSection;
