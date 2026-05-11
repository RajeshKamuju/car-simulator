/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Canvas } from '@react-three/fiber';
import { Physics } from '@react-three/cannon';
import { Suspense, useState } from 'react';
import { motion } from 'motion/react';
import { Vehicle } from './components/Game/Vehicle';
import { Environment } from './components/Game/Environment';
import { TrafficSystem } from './components/Game/Traffic';
import { HUD } from './components/UI/HUD';
import { Loader } from '@react-three/drei';

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export default function App() {
  const [gameStarted, setGameStarted] = useState(false);

  return (
    <div className="w-full h-screen bg-slate-900 overflow-hidden font-sans">
      <Suspense fallback={null}>
        <Canvas 
          shadows 
          camera={{ position: [0, 5, 10], fov: 50 }}
        >
          <color attach="background" args={['#0f172a']} />
          <Physics 
            gravity={[0, -9.81, 0]} 
            tolerance={0.001}
            allowSleep={false}
          >
            <Environment />
            <TrafficSystem active={gameStarted} />
            <Vehicle position={[0, 2, 0]} active={gameStarted} />
          </Physics>
        </Canvas>
      </Suspense>
      
      {gameStarted && <HUD />}
      <Loader />

      {/* Start Menu Overlay */}
      {!gameStarted && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center bg-[--color-brand-bg]/80 backdrop-blur-sm">
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="card flex flex-col items-center gap-8 p-12 max-w-lg w-full text-center border-2 border-[--color-brand-primary]/30"
          >
            <div>
              <div className="stat-badge">Ready for Departure</div>
              <h1 className="text-4xl font-black text-white italic uppercase tracking-tighter mb-2">
                Car Simulator <span className="text-[--color-brand-primary]">Indonesia</span>
              </h1>
              <p className="text-[--color-brand-text-muted] text-sm">
                Experience high-definition Indonesian roads, realistic traffic AI, and rigid-body physics.
              </p>
            </div>

            <div className="flex flex-col gap-4 w-full">
              <button 
                onClick={() => setGameStarted(true)}
                className="btn-primary py-4 text-xl hover:bg-blue-600 active:scale-95 transition-all shadow-[0_0_40px_rgba(59,130,246,0.3)] cursor-pointer"
              >
                Enter Simulation
              </button>
              <div className="flex justify-center gap-4">
                <div className="weather-chip">🌦️ Heavy Rain</div>
                <div className="weather-chip">🕒 14:45</div>
              </div>
            </div>

            <div className="text-[10px] text-[--color-brand-text-dim] uppercase tracking-widest leading-relaxed">
              Desktop: WASD + Space to Drive<br/>
              Target Performance: Optimized for 30-60 FPS
            </div>
          </motion.div>
        </div>
      )}

      {/* Intro Overlay Overlay */}
      <div className="fixed inset-0 bg-[--color-brand-bg] animate-out fade-out duration-1000 fill-mode-forwards pointer-events-none z-[120] flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 bg-[--color-brand-primary] rounded-xl flex items-center justify-center font-bold text-white text-3xl mx-auto mb-4 shadow-[0_0_30px_rgba(59,130,246,0.5)]">
            CSI
          </div>
          <h1 className="text-white text-5xl font-black tracking-tighter uppercase italic">
            Car Simulator <span className="text-[--color-brand-primary]">Indonesia</span>
          </h1>
          <div className="stat-badge mt-2 opacity-50">Loading Simulation Environment...</div>
        </div>
      </div>
    </div>
  );
}

