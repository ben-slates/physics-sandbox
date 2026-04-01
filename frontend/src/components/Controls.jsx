import React, { useState } from 'react';
import { useStore } from '../store/useStore';
import { Settings2, ChevronLeft, ChevronRight } from 'lucide-react';

export default function Controls() {
    const [isOpen, setIsOpen] = useState(true);
    const { params, updateParam, config } = useStore();

    if (!config) return null;

    return (
        <div className={`fixed right-0 top-0 h-full transition-all duration-500 ease-in-out pointer-events-auto z-50 ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
            {/* Toggle Tab */}
            <button 
                onClick={() => setIsOpen(!isOpen)}
                className="absolute top-1/2 -left-10 bg-slate-900 border border-slate-700 border-r-0 p-2 rounded-l-xl text-blue-400 hover:text-white transition-colors"
            >
                {isOpen ? <ChevronRight size={24} /> : <ChevronLeft size={24} />}
            </button>

            {/* Sidebar Content */}
            <div className="w-80 h-full bg-slate-900/95 backdrop-blur-xl border-l border-slate-700 p-8 shadow-2xl overflow-y-auto">
                <div className="flex items-center gap-2 mb-8 border-b border-slate-800 pb-4">
                    <Settings2 size={20} className="text-blue-400" />
                    <h3 className="text-lg font-bold text-white tracking-tight">Live Parameters</h3>
                </div>

                <div className="space-y-8">
                    {Object.entries(params).map(([key, value]) => (
                        <div key={key} className="space-y-3">
                            <div className="flex justify-between items-center">
                                <label className="text-xs font-black text-slate-400 uppercase tracking-widest">{key.replace('_', ' ')}</label>
                                <span className="text-blue-400 font-mono font-bold bg-blue-900/20 px-2 py-1 rounded">{value}</span>
                            </div>
                            <input
                                type="range"
                                min={key === 'angle' ? 0 : 0.1}
                                max={key === 'angle' ? 90 : 50}
                                step="0.1"
                                value={value}
                                onChange={(e) => updateParam(key, e.target.value)}
                                className="w-full h-1.5 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue-500 hover:accent-blue-400 transition-all"
                            />
                        </div>
                    ))}
                </div>

                <div className="mt-12 p-4 bg-blue-900/10 rounded-xl border border-blue-500/10">
                    <p className="text-[11px] text-slate-500 leading-relaxed font-medium">
                        Adjusting sliders modifies the 3D physics vector integration in real-time. Changes are immediate.
                    </p>
                </div>
            </div>
        </div>
    );
}