import React, { useState } from 'react';
import { useStore } from '../store/useStore';
import axios from 'axios';
import { ChevronLeft, ChevronRight, BrainCircuit, Calculator, Play } from 'lucide-react';

export default function UI() {
    const [isOpen, setIsOpen] = useState(true);
    const [prompt, setPrompt] = useState('');
    const [loading, setLoading] = useState(false);
    const { config, setConfig, startSim } = useStore();

    const handleGenerate = async () => {
        setLoading(true);
        try {
            const res = await axios.post('http://localhost:8000/generate-simulation', { prompt });
            setConfig(res.data);
        } catch (e) { console.error(e); }
        setLoading(false);
    };

    return (
        <div className={`fixed left-0 top-0 h-full transition-all duration-500 ease-in-out pointer-events-auto z-50 ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
            {/* Sidebar Content */}
            <div className="w-96 h-full bg-slate-900/95 backdrop-blur-xl border-r border-slate-700 p-6 shadow-2xl overflow-y-auto custom-scrollbar">
                <h1 className="text-xl font-bold flex items-center gap-2 mb-6 text-white">
                    <BrainCircuit className="text-blue-400" /> Physics Sandbox
                </h1>

                <textarea 
                    className="w-full bg-slate-800 border border-slate-600 rounded-xl p-4 text-sm text-white focus:ring-2 focus:ring-blue-500 outline-none h-32 mb-4 transition-all"
                    placeholder="E.g., A ball is thrown at 20m/s at 45 degrees. Solve for range."
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                />
                
                <button 
                    onClick={handleGenerate}
                    disabled={loading}
                    className="w-full bg-blue-600 hover:bg-blue-500 py-3 rounded-xl font-bold text-white transition-all shadow-lg shadow-blue-900/20 active:scale-95"
                >
                    {loading ? 'CALCULATING...' : 'SOLVE & SIMULATE'}
                </button>

                {config && (
                    <div className="mt-8 space-y-6">
                        <div className="p-4 bg-slate-800/50 rounded-xl border border-slate-700">
                            <h3 className="text-xs font-black text-blue-400 uppercase tracking-widest mb-3 flex items-center gap-2">
                                <Calculator size={14} /> Numerical Solution
                            </h3>
                            <div className="space-y-3">
                                {config.solution_steps.map((step, i) => (
                                    <p key={i} className="text-sm font-mono text-slate-300 bg-slate-950/50 p-2 rounded border border-slate-800 italic">
                                        {step}
                                    </p>
                                ))}
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-2">
                            {Object.entries(config.metadata).map(([k, v]) => (
                                <div key={k} className="bg-slate-800 p-3 rounded-lg border border-slate-700">
                                    <p className="text-[10px] text-slate-500 uppercase font-bold">{k.replace('_',' ')}</p>
                                    <p className="text-lg font-mono font-bold text-blue-400">{v}</p>
                                </div>
                            ))}
                        </div>

                        <button 
                            onClick={startSim}
                            className="w-full bg-green-600 hover:bg-green-500 py-4 rounded-xl font-black text-white flex items-center justify-center gap-2 tracking-widest shadow-lg"
                        >
                            <Play size={20} fill="white" /> FIRE PROJECTILE
                        </button>
                    </div>
                )}
            </div>

            {/* Toggle Tab */}
            <button 
                onClick={() => setIsOpen(!isOpen)}
                className="absolute top-1/2 -right-10 bg-slate-900 border border-slate-700 border-l-0 p-2 rounded-r-xl text-blue-400 hover:text-white transition-colors"
            >
                {isOpen ? <ChevronLeft size={24} /> : <ChevronRight size={24} />}
            </button>
        </div>
    );
}