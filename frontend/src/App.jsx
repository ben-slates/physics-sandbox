import React from 'react';
import Scene from './components/Scene';
import UI from './components/UI';
import Controls from './components/Controls';

export default function App() {
  return (
    <div className="relative h-screen w-screen overflow-hidden bg-slate-950">
      {/* 3D Simulation Background */}
      <div className="absolute inset-0 z-0">
        <Scene />
      </div>

      {/* Sidebar Overlay Layer */}
      <div className="relative z-10 w-full h-full pointer-events-none">
        <UI />       {/* Left Sidebar (Internal Hide/Show) */}
        <Controls /> {/* Right Sidebar (Internal Hide/Show) */}
      </div>

      {/* Background HUD */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none opacity-5">
        <h2 className="text-8xl font-black text-white tracking-tighter">PHYSICS</h2>
      </div>
    </div>
  );
}