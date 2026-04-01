import { create } from 'zustand';

export const useStore = create((set) => ({
    config: null,
    params: {},
    isSimulating: false,
    setConfig: (config) => set({ config, params: config.parameters, isSimulating: true }),
    updateParam: (key, val) => set((state) => ({
        params: { ...state.params, [key]: parseFloat(val) }
    })),
    resetSim: () => set({ isSimulating: false }),
    startSim: () => set({ isSimulating: true })
}));