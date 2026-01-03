
import { useRef, type FC } from 'react';
import { Droplets, Zap } from 'lucide-react';

const SensorShowcase: FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  const HardwareVisualization = ({ accentColor }: { accentColor: string }) => (
    <div className="relative group flex justify-center items-center py-16 px-8 transition-all duration-700">
      <div className="absolute inset-0 rounded-full blur-[140px] opacity-20 scale-110" style={{ backgroundColor: accentColor }}></div>
      
      <div className="relative z-10 transition-transform duration-700 group-hover:scale-[1.05]">
        <svg width="350" height="550" viewBox="0 0 400 600" fill="none" className="w-full max-w-[280px] md:max-w-[350px] h-auto filter drop-shadow-[0_40px_80px_rgba(0,0,0,0.4)]">
          <defs>
            <linearGradient id="bodyGreen" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#38a169" />
              <stop offset="50%" stopColor="#48bb78" />
              <stop offset="100%" stopColor="#2f855a" />
            </linearGradient>
            <linearGradient id="probeBlack" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#171717" />
              <stop offset="100%" stopColor="#2d2d2d" />
            </linearGradient>
          </defs>

          <g transform="rotate(45, 180, 240)">
            <path d="M150 120C150 110 160 100 170 100H230C240 100 250 110 250 120V260H150V120Z" fill="url(#bodyGreen)" />
            <path d="M145 100C145 85 160 75 175 75H225C240 75 255 85 255 100V110H145V100Z" fill="#2f855a" />
          </g>

          <rect x="150" y="150" width="100" height="150" fill="url(#bodyGreen)" />
          <path d="M145 150C145 130 160 110 180 110H220C240 110 255 130 255 150V165H145V150Z" fill="#2f855a" />

          <rect x="150" y="270" width="100" height="30" fill="#38a169" />
          <text x="200" y="285" textAnchor="middle" fill="#000" fontSize="8" fontFamily="Arial, sans-serif" fontWeight="bold" opacity="0.6">MAX DEPTH</text>
          <path d="M200 288L200 295M197 292L200 295L203 292" stroke="#000" strokeWidth="1" strokeLinecap="round" opacity="0.6" />

          <rect x="165" y="300" width="70" height="250" rx="10" fill="url(#probeBlack)" />
          <rect x="192" y="325" width="16" height="180" rx="8" fill="#000" />
          <path d="M165 540L200 570L235 540V530H165V540Z" fill="url(#probeBlack)" />

          <circle cx="200" cy="225" r="30" fill={accentColor} fillOpacity="0.2" className="animate-pulse" />
        </svg>
      </div>
    </div>
  );

  return (
    <section id="tech" className="relative py-32 bg-white dark:bg-[#0c0c0c] overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center mb-24">
          <div className="inline-flex items-center gap-2 bg-stone-100 dark:bg-stone-900 px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-widest text-[#a3e635] mb-6 border border-stone-200 dark:border-stone-800">
            <Zap className="w-3 h-3" /> Core Technology
          </div>
          <h2 className="text-5xl md:text-8xl font-black text-stone-900 dark:text-white leading-[0.9] tracking-tighter mb-8">
            Precision <br />
            <span className="text-[#a3e635] italic">Hydrology.</span>
          </h2>
          <p className="text-xl text-stone-500 dark:text-stone-400 font-medium max-w-2xl mx-auto">
            Our Moroccan-engineered IoT sensors translate raw environmental signals into high-confidence farming decisions, focusing on the most critical resource: water.
          </p>
        </div>

        <div ref={sectionRef} className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-32 items-center">
          <div className="space-y-10 order-2 lg:order-1">
            <div className="flex items-center gap-4">
              <div className="p-4 bg-[#a3e635]/10 rounded-2xl border border-[#a3e635]/20 text-[#a3e635]">
                <Droplets size={32} />
              </div>
              <h3 className="text-4xl md:text-5xl font-black text-stone-900 dark:text-white tracking-tight">Real-time Soil Monitoring.</h3>
            </div>
            <p className="text-xl text-stone-500 dark:text-stone-400 font-medium leading-relaxed">
              Multi-depth capacitance probes measure the volumetric water content across soil horizons, feeding our irrigation AI. This ensures your crops get exactly what they need, exactly when they need it.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
               <div className="bg-stone-50 dark:bg-stone-900/40 p-8 rounded-[2.5rem] border border-stone-100 dark:border-stone-800 shadow-sm transition-transform hover:scale-105">
                  <p className="text-[10px] font-black text-stone-400 uppercase tracking-widest mb-1">Water Efficiency</p>
                  <p className="text-4xl font-black text-[#a3e635]">+40%</p>
                  <p className="text-xs text-stone-500 mt-2 font-medium">Reduction in waste</p>
               </div>
               <div className="bg-stone-50 dark:bg-stone-900/40 p-8 rounded-[2.5rem] border border-stone-100 dark:border-stone-800 shadow-sm transition-transform hover:scale-105">
                  <p className="text-[10px] font-black text-stone-400 uppercase tracking-widest mb-1">Battery Autonomy</p>
                  <p className="text-4xl font-black text-stone-800 dark:text-white">1 Year</p>
                  <p className="text-xs text-stone-500 mt-2 font-medium">Continuous monitoring</p>
               </div>
            </div>
            
            <div className="pt-6">
              <div className="flex items-center gap-4 p-6 bg-stone-50 dark:bg-stone-900/30 rounded-3xl border border-stone-100 dark:border-stone-800">
                <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-500">
                  <Zap size={24} />
                </div>
                <p className="text-sm text-stone-600 dark:text-stone-300 font-bold leading-snug">
                  Engineered specifically for Moroccan topographical complexities and varying soil salinity.
                </p>
              </div>
            </div>
          </div>
          <div className="order-1 lg:order-2 flex justify-center">
            <HardwareVisualization accentColor="#a3e635" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default SensorShowcase;
