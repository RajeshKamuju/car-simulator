import { Gauge, Fuel, Navigation, Sun, Moon, Thermometer, Clock, Activity } from 'lucide-react';
import { motion } from 'motion/react';

export const HUD = () => {
  return (
    <div className="fixed inset-0 pointer-events-none select-none flex flex-col justify-between p-0 z-50">
      {/* Top Navigation - 'Professional Polish' style */}
      <header className="h-[60px] bg-[--color-brand-nav] border-b border-[--color-brand-border] flex items-center justify-between px-6 pointer-events-auto">
        <div className="flex items-center gap-4">
          <div className="w-8 h-8 bg-[--color-brand-primary] rounded flex items-center justify-center font-bold text-white text-sm">
            CSI
          </div>
          <h1 className="text-lg font-bold tracking-tight text-white flex items-center">
            CAR SIMULATOR INDONESIA 
            <span className="text-[--color-brand-text-dim] font-normal text-xs ml-2 tracking-widest uppercase">v2.4.0-DEV</span>
          </h1>
        </div>

        <div className="flex gap-4">
          <div className="weather-chip">
            <Sun className="w-3.5 h-3.5 text-orange-400" />
            <span className="font-bold uppercase tracking-widest text-[10px]">Sunny (Dry)</span>
          </div>
          <div className="weather-chip">
            <Thermometer className="w-3.5 h-3.5 text-blue-400" />
            <span className="font-bold text-[10px]">28°C</span>
          </div>
          <div className="weather-chip">
            <Clock className="w-3.5 h-3.5 text-[--color-brand-text-muted]" />
            <span className="font-bold font-mono text-[10px]">14:45</span>
          </div>
        </div>
      </header>

      {/* Main Content Area Layout overlays */}
      <div className="flex-1 flex justify-between p-6">
        {/* Left Stats - Integrity/Health */}
        <div className="flex flex-col gap-4 mt-12">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="glass-panel p-4 rounded-lg w-64"
          >
            <div className="stat-badge">Vehicle Integrity</div>
            <div className="text-lg font-bold text-white mb-1">
              98.2% <span className="text-[10px] font-normal text-[--color-brand-success]">(Minor Scratches)</span>
            </div>
            <div className="h-1 bg-[--color-brand-divider] rounded-full overflow-hidden mt-2">
              <div className="h-full bg-[--color-brand-success] w-[98%]" />
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="glass-panel p-4 rounded-lg w-64"
          >
            <div className="stat-badge">Fuel Level</div>
            <div className="text-lg font-bold text-white mb-1">72L <span className="text-xs font-normal text-[--color-brand-text-muted]">/ 80L</span></div>
            <div className="h-1 bg-[--color-brand-divider] rounded-full overflow-hidden mt-2">
              <div className="h-full bg-[--color-brand-primary] w-[90%]" />
            </div>
          </motion.div>
        </div>

        {/* Right Stats - Missions */}
        <div className="flex flex-col gap-4 mt-12 items-end">
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="glass-panel p-4 rounded-lg w-72"
          >
            <div className="stat-badge">Active Mission</div>
            <div className="font-bold text-white text-sm mb-1 uppercase tracking-tighter">Jakarta → Bandung</div>
            <p className="text-[10px] text-[--color-brand-text-muted] leading-relaxed">
              Status: 4 Passengers waiting at Terminal Leuwi Panjang. Heavy traffic detected on highway.
            </p>
          </motion.div>

          {/* Performance overlay */}
          <div className="flex items-center gap-3 pr-2">
            <div className="text-right">
              <div className="stat-badge">Simulation Data</div>
              <div className="text-xl font-bold text-white">60.2 <span className="text-[10px] text-[--color-brand-text-dim]">FPS</span></div>
            </div>
            <Activity className="w-8 h-8 text-[--color-brand-primary] opacity-50" />
          </div>
        </div>
      </div>

      {/* Bottom Controls / Dashboard */}
      <div className="flex justify-between items-end w-full px-6 pb-6 mt-auto">
        {/* Speedometer - Refined design */}
        <div className="glass-panel p-6 rounded-tr-[3rem] rounded-tl-lg rounded-br-lg rounded-bl-lg flex flex-col items-center border-b-4 border-b-[--color-brand-primary]">
          <div className="relative w-32 h-32 flex items-center justify-center">
            <svg className="w-full h-full -rotate-90">
              <circle
                cx="64"
                cy="64"
                r="58"
                fill="none"
                stroke="currentColor"
                className="text-[--color-brand-divider]"
                strokeWidth="4"
              />
              <circle
                cx="64"
                cy="64"
                r="58"
                fill="none"
                stroke="currentColor"
                className="text-[--color-brand-primary]"
                strokeWidth="8"
                strokeDasharray="364"
                strokeDashoffset="120"
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
              <span className="text-5xl font-black font-mono tracking-tighter">82</span>
              <span className="stat-badge m-0">KM/H</span>
            </div>
          </div>
          <div className="mt-4 flex gap-2">
            <div className="px-3 py-1 bg-[--color-brand-primary]/20 border border-[--color-brand-primary]/40 rounded text-[--color-brand-primary] text-[10px] font-black">D</div>
            <div className="px-2 py-1 bg-white/5 border border-white/10 rounded text-white/20 text-[10px] font-black">N</div>
            <div className="px-2 py-1 bg-white/5 border border-white/10 rounded text-white/20 text-[10px] font-black">R</div>
          </div>
        </div>

        {/* Input Feedback / Mobile Controls */}
        <div className="flex gap-4 pointer-events-auto">
           <div className="grid grid-cols-2 gap-3">
              <div className="w-14 h-14 glass-panel rounded-xl flex items-center justify-center active:bg-[--color-brand-primary]/40 transition-colors border-b-2 border-b-white/10">
                <span className="text-white/60 font-bold">A</span>
              </div>
              <div className="w-14 h-14 glass-panel rounded-xl flex items-center justify-center active:bg-[--color-brand-primary]/40 transition-colors border-b-2 border-b-white/10">
                <span className="text-white/60 font-bold">D</span>
              </div>
              <div className="w-full glass-panel rounded-xl flex items-center justify-center active:bg-red-500/40 transition-colors col-span-2 h-10 border-b-2 border-b-white/10">
                <span className="text-white/40 font-bold uppercase tracking-widest text-[9px]">Space (Brake)</span>
              </div>
           </div>
           
           <div className="flex flex-col gap-3">
              <div className="w-14 h-14 bg-[--color-brand-primary] rounded-xl flex items-center justify-center active:bg-blue-600 transition-all shadow-[0_0_20px_rgba(59,130,246,0.4)]">
                <span className="text-white font-black text-xl">W</span>
              </div>
              <div className="w-14 h-14 glass-panel rounded-xl flex items-center justify-center active:bg-white/20 transition-colors border-b-2 border-b-white/10">
                <span className="text-white/60 font-bold">S</span>
              </div>
           </div>
        </div>
      </div>

      {/* System Footer information */}
      <div className="flex justify-between px-6 pb-2">
        <div className="text-[9px] text-[--color-brand-text-dim] uppercase tracking-[0.2em] font-medium">
          System Health: Optimal • Latency: 24ms
        </div>
        <div className="text-[9px] text-[--color-brand-text-dim] uppercase tracking-[0.2em] font-medium">
          Press [R] to Reset • [Esc] for Garage
        </div>
      </div>
    </div>
  );
};
