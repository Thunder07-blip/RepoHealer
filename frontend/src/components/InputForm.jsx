import React, { useState } from 'react';
import axios from 'axios';
import useStore from '../store';
import { Play, Github, Cpu, Settings, Terminal, GitCommit, FileText, CheckCircle2, Activity } from 'lucide-react';
import { motion } from 'framer-motion';

const InputForm = () => {
    const [repoUrl, setRepoUrl] = useState('');
    const [teamName, setTeamName] = useState('');
    const [leaderName, setLeaderName] = useState('');
    const [loading, setLoading] = useState(false);
    const [isFocused, setIsFocused] = useState(false);
    const [isHovered, setIsHovered] = useState(false);
    const { setJobId, setStatus } = useStore();

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!repoUrl || !teamName || !leaderName) return;

        setLoading(true);
        // Using environment variable directly in the request
        const backendUrl = import.meta.env.VITE_BACKEND_URL || 'http://localhost:8000';
        try {
            const response = await axios.post(`${backendUrl}/api/run`, {
                repo_url: repoUrl,
                team_name: teamName,
                leader_name: leaderName
            });
            // Assuming response structure matches previous logic
            if (response.data && response.data.job_id) {
                setJobId(response.data.job_id);
                setStatus('started');
            }
        } catch (error) {
            console.error("Error starting job:", error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex items-center justify-center p-4 relative">
            {/* Background Effects */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-indigo-500/20 rounded-full blur-[120px] -z-10 pointer-events-none" />
            <div className="absolute bottom-0 right-0 w-[800px] h-[600px] bg-purple-500/10 rounded-full blur-[120px] -z-10 pointer-events-none" />

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="w-full max-w-2xl lg:max-w-6xl"
            >
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative">
                    {/* Visual Side Panel (LG only) */}
                    <motion.div
                        className="hidden lg:flex flex-col space-y-8 pr-4"
                        animate={{
                            opacity: isHovered ? 0 : 1,
                            x: isHovered ? -15 : 0,
                            scale: isHovered ? 0.97 : 1,
                            filter: isHovered ? "blur(2px)" : "blur(0px)",
                            pointerEvents: isHovered ? 'none' : 'auto'
                        }}
                        transition={{
                            duration: 0.65,
                            ease: [0.25, 0.8, 0.25, 1]
                        }}
                    >
                        <div className="space-y-4">
                            <h1 className="text-4xl font-bold leading-tight">
                                Automated <br />
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">CI/CD Pipeline</span>
                            </h1>
                            <p className="text-slate-400 text-lg leading-relaxed">
                                Intelligent error detection and autonomous healing for your repositories. Seamlessly integrates with your existing workflow.
                            </p>
                        </div>

                        {/* Simulated Terminal Visual */}
                        <div className="bg-slate-900/80 backdrop-blur-md border border-slate-700/50 rounded-xl overflow-hidden shadow-2xl">
                            <div className="h-8 bg-slate-800/80 border-b border-slate-700/50 flex items-center px-4 gap-2">
                                <div className="w-2.5 h-2.5 rounded-full bg-red-500/50" />
                                <div className="w-2.5 h-2.5 rounded-full bg-yellow-400/50" />
                                <div className="w-2.5 h-2.5 rounded-full bg-green-500/50" />
                            </div>
                            <div className="p-4 font-mono text-xs space-y-3 opacity-90">
                                <div className="flex items-center gap-3 text-emerald-400">
                                    <CheckCircle2 className="w-4 h-4" />
                                    <span>Build environment initialized</span>
                                </div>
                                <div className="flex items-center gap-3 text-slate-400 pl-2 border-l border-slate-700 ml-2">
                                    <GitCommit className="w-3.5 h-3.5 text-purple-400" />
                                    <span>Layout engine optimization</span>
                                </div>
                                <div className="flex items-center gap-3 text-slate-400 pl-2 border-l border-slate-700 ml-2">
                                    <FileText className="w-3.5 h-3.5 text-blue-400" />
                                    <span>Scanning 24 source files...</span>
                                </div>
                                <div className="flex items-center gap-3 text-amber-400 animate-pulse">
                                    <Activity className="w-4 h-4" />
                                    <span>Awaiting repository input...</span>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        className="relative group col-span-1 lg:col-span-1"
                        onMouseEnter={() => setIsHovered(true)}
                        onMouseLeave={() => setIsHovered(false)}
                        animate={{
                            x: isHovered ? "-55%" : "0%",
                            scale: isHovered ? 1.02 : 1
                        }}
                        transition={{ duration: 0.65, ease: [0.25, 0.8, 0.25, 1] }}
                    >
                        {/* Soft Outer Glow - Enhanced */}
                        <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl blur opacity-20 group-hover:opacity-30 transition duration-500" />

                        {/* Gradient Border Wrapper */}
                        <div className="relative rounded-2xl p-[1px] bg-gradient-to-r from-purple-500/50 to-blue-500/50">
                            {/* Main Card Interface */}
                            <div className="relative bg-slate-900/90 backdrop-blur-xl rounded-2xl shadow-2xl shadow-purple-500/10 transition-transform duration-300 hover:-translate-y-[1px] overflow-hidden">
                                {/* Terminal Header */}
                                <div className="h-10 bg-slate-800/80 border-b border-slate-700/50 flex items-center justify-between px-4">
                                    <div className="flex gap-2">
                                        <div className="w-3 h-3 rounded-full bg-red-500/70" />
                                        <div className="w-3 h-3 rounded-full bg-yellow-400/70" />
                                        <div className="w-3 h-3 rounded-full bg-green-500/70" />
                                    </div>
                                    <div className="text-xs text-slate-400 font-mono">
                                        auto-fix-ci.session
                                    </div>
                                </div>

                                <div className="p-8 lg:p-10">
                                    <div className="mb-8 text-center">
                                        <div className="relative inline-flex items-center justify-center p-4 mb-6 bg-slate-800/50 rounded-2xl ring-1 ring-white/10 shadow-2xl shadow-purple-500/20 group-hover:scale-105 transition-transform duration-500">
                                            <div className="absolute inset-0 bg-purple-500/20 blur-xl rounded-full animate-pulse" />
                                            <Cpu className="w-10 h-10 text-indigo-400 relative z-10" />
                                            <div className="absolute -bottom-1 -right-1 bg-slate-900 rounded-full p-1 border border-slate-700">
                                                <Settings className="w-4 h-4 text-purple-400 animate-spin" style={{ animationDuration: '3s' }} />
                                            </div>
                                        </div>

                                        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 mb-6 text-xs font-mono text-slate-500">
                                            <div className="flex items-center gap-2">
                                                <div className="w-1.5 h-1.5 rounded-full bg-purple-500" />
                                                <span>Connected: GitHub Repository</span>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <div className="w-1.5 h-1.5 rounded-full bg-purple-500" />
                                                <span>Mode: Autonomous AI Healing</span>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <div className="w-1.5 h-1.5 rounded-full bg-purple-500" />
                                                <span>Environment: CI/CD Pipeline</span>
                                            </div>
                                        </div>
                                        <h2 className="text-4xl md:text-5xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-purple-400 to-blue-400 mb-3 drop-shadow-sm">
                                            Start AI Fix Agent
                                        </h2>
                                        <p className="text-slate-400 text-sm font-medium tracking-wide">Initialize Autonomous Debugging Session</p>
                                    </div>

                                    <form onSubmit={handleSubmit} className="space-y-6">
                                        <div className="space-y-2">
                                            <label className="block text-sm font-medium text-slate-300 ml-1">GitHub Repository URL</label>
                                            <div className="relative group">
                                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none gap-2">
                                                    <span className="text-purple-400 font-mono text-lg font-bold">{'>'}</span>
                                                    <Github className="h-5 w-5 text-slate-500 group-focus-within:text-purple-400 transition-colors" />
                                                </div>
                                                <input
                                                    type="url"
                                                    value={repoUrl}
                                                    onChange={(e) => setRepoUrl(e.target.value)}
                                                    onFocus={() => setIsFocused(true)}
                                                    onBlur={() => setIsFocused(false)}
                                                    className="w-full pl-14 pr-5 py-4 bg-slate-800 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500/30 transition-all duration-300 shadow-inner font-mono caret-transparent"
                                                    placeholder="https://github.com/owner/repo"
                                                    required
                                                />
                                                {isFocused && (
                                                    <motion.div
                                                        className="absolute top-1/2 -translate-y-1/2 w-2.5 h-5 bg-purple-400 rounded-sm pointer-events-none"
                                                        style={{ left: `calc(3.5rem + ${repoUrl.length}ch)` }}
                                                        animate={{ opacity: [1, 0, 1] }}
                                                        transition={{ repeat: Infinity, duration: 1 }}
                                                    />
                                                )}
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            <div className="space-y-2">
                                                <label className="block text-sm font-medium text-slate-300 ml-1">Team Name</label>
                                                <input
                                                    type="text"
                                                    value={teamName}
                                                    onChange={(e) => setTeamName(e.target.value)}
                                                    className="w-full px-5 py-4 bg-slate-800 border border-slate-700 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500/30 transition-all duration-300 shadow-inner"
                                                    placeholder="e.g. Rift Organisers"
                                                    required
                                                />
                                            </div>
                                            <div className="space-y-2">
                                                <label className="block text-sm font-medium text-slate-300 ml-1">Leader Name</label>
                                                <input
                                                    type="text"
                                                    value={leaderName}
                                                    onChange={(e) => setLeaderName(e.target.value)}
                                                    className="w-full px-5 py-4 bg-slate-800 border border-slate-700 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500/30 transition-all duration-300 shadow-inner"
                                                    placeholder="e.g. Saiyam Kumar"
                                                    required
                                                />
                                            </div>
                                        </div>

                                        <button
                                            type="submit"
                                            disabled={loading}
                                            className={`relative overflow-hidden group w-full flex items-center justify-center py-4 px-6 rounded-xl shadow-lg shadow-purple-500/20 text-lg font-bold text-white bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 transition-all duration-300 ${loading
                                                ? 'opacity-70 cursor-not-allowed'
                                                : 'hover:scale-[1.02] hover:shadow-purple-500/50'
                                                }`}
                                        >
                                            {/* Shine Effect */}
                                            <div className="absolute inset-0 h-full w-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out" />

                                            {loading ? (
                                                <span className="flex items-center gap-3 relative z-10">
                                                    <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                                    </svg>
                                                    Initializing Agent...
                                                </span>
                                            ) : (
                                                <span className="flex items-center gap-2 relative z-10">
                                                    Start Analysis <Play className="h-5 w-5 fill-current" />
                                                </span>
                                            )}
                                        </button>
                                    </form>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </motion.div>
        </div>
    );
};

export default InputForm;
