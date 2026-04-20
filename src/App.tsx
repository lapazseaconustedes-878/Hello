import { motion } from 'motion/react';
import { Play, RotateCcw, Info } from 'lucide-react';
import { useState } from 'react';

import { motion } from 'motion/react';
import { Play, RotateCcw, Info } from 'lucide-react';
import { useState, useMemo } from 'react';

function GasTube({ isRunning }: { isRunning: boolean }) {
  const transition = { duration: 1.5, ease: 'easeInOut' };

  // Generate random particles
  const particles = useMemo(() => Array.from({ length: 40 }).map(() => ({
    xOffset: Math.random() * 600,
    yOffset: Math.random() * 100,
    xDrift: (Math.random() - 0.5) * 40,
    yDrift: (Math.random() - 0.5) * 40,
  })), []);

  return (
    <section className="relative flex flex-col w-full h-full">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-sm font-semibold tracking-widest uppercase border-l-2 border-orange-500 pl-3 text-slate-200">Cámara A: El Gas (Comparación)</h2>
        <span className="bg-orange-950 text-orange-400 text-[9px] px-2 py-0.5 rounded border border-orange-800 hidden sm:inline-block">ALTA COMPRESIBILIDAD</span>
      </div>
      
      <div className="relative bg-[#0d0f14] border border-slate-800 rounded-lg flex-grow overflow-hidden flex flex-col shadow-inner p-6">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#334155_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none"></div>
        
        <p className="text-[11px] text-slate-400 leading-relaxed max-w-2xl relative z-10 mb-8">
          <span className="text-orange-400 font-bold uppercase">Observación: </span>
          Al estar muy separadas, las moléculas del gas permiten una gran compresibilidad. 
          El volumen disminuye considerablemente antes de que la fuerza comience a ser lo 
          suficientemente grande para mover el otro extremo.
        </p>

        {/* SVG Container */}
        <div className="relative w-full aspect-[4/1] md:aspect-[5/1] xl:aspect-[4/1] mt-auto mb-auto z-10">
          <svg viewBox="0 0 1000 200" className="w-full h-full overflow-visible">
            <defs>
              <linearGradient id="tube-gradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#ffffff" stopOpacity="0.4" />
                <stop offset="20%" stopColor="#ffffff" stopOpacity="0.1" />
                <stop offset="80%" stopColor="#ffffff" stopOpacity="0.0" />
                <stop offset="100%" stopColor="#ffffff" stopOpacity="0.2" />
              </linearGradient>
              
              <linearGradient id="piston-gradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#94a3b8" />
                <stop offset="50%" stopColor="#475569" />
                <stop offset="100%" stopColor="#334155" />
              </linearGradient>
            </defs>

            {/* Tube Back Wall */}
            <rect x="50" y="40" width="900" height="120" rx="4" fill="#0f172a" stroke="#334155" strokeWidth="4" />

            {/* Molecules Container: Animate both container spread and individual particles */}
            <motion.g
              initial={{ x: 140, width: 660 }}
              animate={{ x: isRunning ? 290 : 140 }}
              transition={transition}
            >
              {particles.map((p, i) => (
                <motion.circle
                  key={i}
                  r="3"
                  fill="rgba(255,255,255,0.4)"
                  
                  // Chaotic animation - subtle speed increase
                  animate={{
                    cx: [p.xOffset, p.xOffset + p.xDrift, p.xOffset],
                    cy: [p.yOffset + 50, p.yOffset + 50 + p.yDrift, p.yOffset + 50],
                  }}
                  transition={{
                    duration: isRunning ? 0.8 + Math.random() * 0.5 : 1.5 + Math.random(),
                    repeat: Infinity,
                    ease: "linear"
                  }}
                />
              ))}
            </motion.g>

            {/* Left Piston */}
            <motion.rect
              initial={{ x: 100 }}
              animate={{ x: isRunning ? 250 : 100 }}
              transition={transition}
              y="42" width="40" height="116" rx="2"
              fill="url(#piston-gradient)"
            />

            {/* Right Piston */}
            <motion.rect
              initial={{ x: 800 }}
              animate={{ x: isRunning ? 810 : 800 }}
              transition={transition}
              y="42" width="40" height="116" rx="2"
              fill="url(#piston-gradient)"
            />

            {/* Force In Arrow */}
            <motion.g
              initial={{ x: 0, opacity: 0 }}
              animate={{ x: isRunning ? 150 : 0, opacity: isRunning ? 1 : 0 }}
              transition={transition}
            >
              <path d="M 30,100 L 80,100 M 60,80 L 80,100 L 60,120" fill="none" stroke="#fb923c" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
              <text x="50" y="70" fill="#fb923c" fontSize="20" fontWeight="bold" textAnchor="middle" className="font-mono">F1</text>
            </motion.g>

            {/* Force Out Arrow (small) */}
            <motion.g
              initial={{ x: 850, opacity: 0 }}
              animate={{ x: isRunning ? 860 : 850, opacity: isRunning ? 0.4 : 0 }}
              transition={{ ...transition, delay: isRunning ? 1 : 0 }}
            >
              <path d="M 860,100 L 910,100 M 890,80 L 910,100 L 890,120" fill="none" stroke="#fb923c" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
              <text x="885" y="70" fill="#fb923c" fontSize="16" fontWeight="bold" textAnchor="middle" className="font-mono">F2</text>
            </motion.g>

            {/* Tube Glass Relection */}
            <rect x="50" y="42" width="900" height="60" rx="0" fill="url(#tube-gradient)" />
          </svg>
        </div>
      </div>
    </section>
  );
}

function LiquidTube({ isRunning }: { isRunning: boolean }) {
  const transition = { duration: 1.5, ease: 'easeInOut' };

  return (
    <section className="relative flex flex-col w-full h-full">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-sm font-semibold tracking-widest uppercase border-l-2 border-blue-500 pl-3 text-slate-200">Cámara B: El Líquido (Modelo Real)</h2>
        <span className="bg-blue-950 text-blue-400 text-[9px] px-2 py-0.5 rounded border border-blue-800 hidden sm:inline-block">INCOMPRESIBLE</span>
      </div>

      <div className="relative bg-[#0d0f14] border border-blue-900/30 rounded-lg flex-grow overflow-hidden flex flex-col shadow-[0_0_50px_-12px_rgba(30,58,138,0.5)] p-6">
        <div className="absolute inset-0 opacity-20 bg-[linear-gradient(rgba(30,58,138,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(30,58,138,0.1)_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none"></div>
        
        <p className="text-[11px] text-slate-400 leading-relaxed max-w-2xl relative z-10 mb-8">
          <span className="text-blue-400 font-bold uppercase">Realidad Molecular: </span>
          Las moléculas del líquido ya interactúan estrechamente, haciéndolo prácticamente 
          incompresible (<span className="text-white font-semibold">Principio de Pascal</span>). 
          El volumen total no se reduce ni un milímetro, por lo que el movimiento y la presión 
          se transmiten instantáneamente al otro extremo.
        </p>

        {/* SVG Container */}
        <div className="relative w-full aspect-[4/1] md:aspect-[5/1] xl:aspect-[4/1] mt-auto mb-auto z-10">
          <svg viewBox="0 0 1000 200" className="w-full h-full overflow-visible">
            <defs>
              <linearGradient id="tube-gradient-liq" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#ffffff" stopOpacity="0.5" />
                <stop offset="30%" stopColor="#ffffff" stopOpacity="0.1" />
                <stop offset="90%" stopColor="#ffffff" stopOpacity="0.0" />
                <stop offset="100%" stopColor="#ffffff" stopOpacity="0.3" />
              </linearGradient>
              
              <linearGradient id="piston-gradient-liq" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#94a3b8" />
                <stop offset="50%" stopColor="#475569" />
                <stop offset="100%" stopColor="#334155" />
              </linearGradient>

              <pattern id="liquid-molecules" width="22" height="22" patternUnits="userSpaceOnUse">
                <circle cx="11" cy="11" r="10.5" fill="rgba(59, 130, 246, 0.4)" stroke="rgba(96, 165, 250, 0.6)" strokeWidth="1" />
              </pattern>
            </defs>

            {/* Tube Back Wall */}
            <rect x="50" y="40" width="900" height="120" rx="4" fill="#0f172a" stroke="#475569" strokeWidth="4" />

            {/* Liquid Fluid Body translates entirely without changing width */}
            <motion.g
              initial={{ x: 0 }}
              animate={{ x: isRunning ? 150 : 0 }}
              transition={transition}
            >
              <rect x="140" y="42" width="660" height="116" fill="url(#liquid-molecules)" />
            </motion.g>

            {/* Left Piston */}
            <motion.rect
              initial={{ x: 100 }}
              animate={{ x: isRunning ? 250 : 100 }}
              transition={transition}
              y="42" width="40" height="116" rx="2"
              fill="url(#piston-gradient-liq)"
            />

            {/* Right Piston */}
            <motion.rect
              initial={{ x: 800 }}
              animate={{ x: isRunning ? 950 : 800 }}
              transition={transition}
              y="42" width="40" height="116" rx="2"
              fill="url(#piston-gradient-liq)"
            />

            {/* Force In Arrow */}
            <motion.g
              initial={{ x: 0, opacity: 0 }}
              animate={{ x: isRunning ? 150 : 0, opacity: isRunning ? 1 : 0 }}
              transition={transition}
            >
              <path d="M 30,100 L 80,100 M 60,80 L 80,100 L 60,120" fill="none" stroke="#60a5fa" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
              <text x="50" y="70" fill="#60a5fa" fontSize="20" fontWeight="bold" textAnchor="middle" className="font-mono">F1</text>
            </motion.g>

            {/* Force Out Arrow (Large & Instantaneous) */}
            <motion.g
              initial={{ x: 850, opacity: 0 }}
              animate={{ x: isRunning ? 1000 : 850, opacity: isRunning ? 1 : 0 }}
              /* Extremely short delay on opacity to emphasize instantaneous transmission */
              transition={{ x: transition, opacity: { duration: 0.1, delay: isRunning ? 0.05 : 0 } }}
            >
              <path d="M 860,100 L 960,100 M 930,70 L 960,100 L 930,130" fill="none" stroke="#3b82f6" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" />
              <text x="910" y="60" fill="#3b82f6" fontSize="24" fontWeight="bold" textAnchor="middle" className="font-mono">F2</text>
            </motion.g>

            {/* Tube Glass Relection */}
            <rect x="50" y="42" width="900" height="60" rx="0" fill="url(#tube-gradient-liq)" />
          </svg>
        </div>
      </div>
    </section>
  );
}

export default function App() {
  const [isRunning, setIsRunning] = useState(false);

  return (
    <div className="bg-[#050608] text-slate-200 min-h-screen flex flex-col p-4 md:p-8 font-sans overflow-x-hidden">
      
      {/* Header */}
      <header className="flex flex-col md:flex-row md:justify-between md:items-end border-b border-slate-800 pb-4 mb-8 gap-6">
        <div>
          <h1 className="text-3xl font-light tracking-widest text-white uppercase">
            Principio de <span className="text-blue-500 font-bold underline decoration-2 underline-offset-8">PASCAL</span>
          </h1>
          <p className="text-xs text-slate-500 mt-2 uppercase tracking-tighter italic">Fluid Dynamics Visualization Laboratory // v4.02</p>
        </div>
        <div className="flex gap-6 text-[10px] font-mono text-slate-400">
          <div className="flex flex-col border-l border-slate-700 pl-4">
            <span>PRESIÓN ATM</span>
            <span className="text-blue-400">101.325 kPa</span>
          </div>
          <div className="flex flex-col border-l border-slate-700 pl-4">
            <span>TEMP</span>
            <span className="text-blue-400">298.15 K</span>
          </div>
        </div>
      </header>

      {/* Main Grid */}
      <main className="grid grid-cols-1 xl:grid-cols-2 gap-8 md:gap-12 flex-grow">
        <GasTube isRunning={isRunning} />
        <LiquidTube isRunning={isRunning} />
      </main>

      {/* Footer / Controls */}
      <footer className="mt-8 flex flex-col sm:flex-row justify-between items-center bg-[#0a0c10] border border-slate-800 p-4 rounded gap-4">
        <div className="flex gap-8">
          <div className="flex flex-col">
            <span className="text-[9px] text-slate-500 uppercase font-bold tracking-widest mb-1">Relación de Fórmula</span>
            <span className="text-lg font-mono text-blue-200">P = F / A</span>
          </div>
          <div className="flex flex-col">
            <span className="text-[9px] text-slate-500 uppercase font-bold tracking-widest mb-1">Eficiencia de Transmisión</span>
            <span className="text-lg font-mono text-white tracking-widest">99.98%</span>
          </div>
        </div>
        
        <div className="flex gap-4">
          <button
            onClick={() => setIsRunning(false)}
            disabled={!isRunning}
            className={`h-10 px-6 border ${
              !isRunning ? 'border-slate-800 text-slate-700' : 'border-slate-700 hover:bg-slate-800 cursor-pointer text-slate-300 hover:text-white'
            } rounded flex items-center justify-center text-[10px] uppercase font-bold transition-colors`}
          >
            <RotateCcw className="w-4 h-4 mr-2" />
            Reiniciar
          </button>
          
          <button
             onClick={() => setIsRunning(true)}
             disabled={isRunning}
             className={`h-10 px-6 rounded flex items-center justify-center text-[10px] uppercase font-bold transition-colors ${
               isRunning ? 'bg-slate-800 text-slate-600' : 'bg-blue-600 text-white shadow-lg shadow-blue-900/20 hover:bg-blue-500 cursor-pointer'
             }`}
          >
            <Play className="w-4 h-4 mr-2 fill-current" />
            Estimulación Dinámica
          </button>
        </div>
      </footer>
      
    </div>
  );
}

