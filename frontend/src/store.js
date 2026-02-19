import { create } from 'zustand'

const useStore = create((set) => ({
    jobId: null,
    status: 'idle', // idle, started, running, completed, failed
    currentAgent: null,
    progress: 0,
    partialFixes: [],
    results: null,
    error: null,

    setJobId: (id) => set({ jobId: id }),
    setStatus: (status) => set({ status: status }),
    setCurrentAgent: (agent) => set({ currentAgent: agent }),
    setProgress: (pct) => set({ progress: pct }),
    setPartialFixes: (fixes) => set({ partialFixes: fixes }),
    setResults: (results) => set({ results: results }),
    setError: (err) => set({ error: err }),

    reset: () => set({
        jobId: null,
        status: 'idle',
        currentAgent: null,
        progress: 0,
        partialFixes: [],
        results: null,
        error: null
    }),
}))

export default useStore
