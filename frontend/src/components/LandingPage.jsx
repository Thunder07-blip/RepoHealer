import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Cpu,
    GitBranch,
    CheckCircle2,
    XCircle,
    GitMerge,
    Terminal,
    ShieldCheck,
    Activity,
    Zap,
    Layers,
    Code2,
    Server,
    Cloud,
    Database,
    ArrowRight,
    Play,
    Github,
    Linkedin,
    FileText,
    Mail
} from 'lucide-react';

const LandingPage = ({ onLaunch }) => {
    const [activeStep, setActiveStep] = useState(0);

    // Auto-advance the step animation
    useEffect(() => {
        const interval = setInterval(() => {
            setActiveStep((prev) => (prev + 1) % 5);
        }, 3000);
        return () => clearInterval(interval);
    }, []);

    const steps = [
        { title: "Analyze Repo", icon: <Github className="w-6 h-6" /> },
        { title: "Run Tests", icon: <Terminal className="w-6 h-6" /> },
        { title: "Detect Failure", icon: <XCircle className="w-6 h-6 text-red-500" /> },
        { title: "Heal Code", icon: <Zap className="w-6 h-6 text-yellow-500" /> },
        { title: "Push Fix", icon: <GitMerge className="w-6 h-6 text-green-500" /> },
    ];

    return (
        <div className="min-h-screen bg-slate-950 text-white font-sans selection:bg-indigo-500 selection:text-white overflow-x-hidden">
            {/* Navbar */}
            <nav className="fixed w-full z-50 bg-slate-950/80 backdrop-blur-md border-b border-slate-800">
                <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center">
                            <Cpu className="w-5 h-5 text-white" />
                        </div>
                        <span className="text-xl font-bold tracking-tight">AutoFix<span className="text-indigo-500">CI</span></span>
                    </div>
                    <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-400">
                        <a href="#features" className="hover:text-white transition-colors">Features</a>
                        <a href="#how-it-works" className="hover:text-white transition-colors">How it Works</a>
                        <a href="#architecture" className="hover:text-white transition-colors">Architecture</a>
                        <button
                            onClick={onLaunch}
                            className="bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-full backdrop-blur-sm transition-all border border-white/10"
                        >
                            Launch App
                        </button>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
                {/* Abstract Background Elements */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-indigo-500/20 rounded-full blur-[120px] -z-10" />
                <div className="absolute bottom-0 right-0 w-[800px] h-[600px] bg-purple-500/10 rounded-full blur-[120px] -z-10" />

                <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-sm font-medium mb-6">
                            <span className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
                            v2.0 Now Live
                        </div>
                        <h1 className="text-5xl lg:text-7xl font-bold leading-tight mb-6 tracking-tight">
                            Build. Break. <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">
                                Heal. Automatically.
                            </span>
                        </h1>
                        <p className="text-lg text-slate-400 mb-10 max-w-xl leading-relaxed">
                            An Autonomous Multi-Agent DevOps System that detects, fixes, validates, and pushes code repairs — without human intervention.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4">
                            <button
                                onClick={onLaunch}
                                className="px-8 py-4 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white font-semibold transition-all shadow-lg shadow-indigo-500/25 flex items-center justify-center gap-2 group"
                            >
                                Run Agent
                                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                            </button>
                            <button className="px-8 py-4 rounded-full bg-slate-800 hover:bg-slate-700 text-white font-semibold transition-all border border-slate-700 flex items-center justify-center gap-2">
                                <Layers className="w-4 h-4" />
                                View Architecture
                            </button>
                        </div>
                    </motion.div>

                    {/* Hero Visual */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="relative"
                    >
                        <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-2xl blur-2xl opacity-20" />
                        <div className="relative bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-2xl">
                            <div className="flex items-center gap-2 border-b border-slate-800 pb-4 mb-4">
                                <div className="w-3 h-3 rounded-full bg-red-500" />
                                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                                <div className="w-3 h-3 rounded-full bg-green-500" />
                                <div className="ml-auto text-xs text-slate-500 font-mono">agent-logs.txt</div>
                            </div>
                            <div className="space-y-4 font-mono text-sm">
                                <motion.div
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 1 }}
                                    className="flex items-center gap-3 text-slate-300"
                                >
                                    <span className="text-slate-500">10:42:01</span>
                                    <span className="text-red-400">✖ CI Pipeline Failed</span>
                                    <span className="px-2 py-0.5 rounded bg-red-500/10 text-red-400 text-xs">TestError</span>
                                </motion.div>

                                <motion.div
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 2 }}
                                    className="flex items-center gap-3 text-slate-300"
                                >
                                    <span className="text-slate-500">10:42:03</span>
                                    <span className="text-blue-400">Running RepoAnalyzer...</span>
                                </motion.div>

                                <motion.div
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 3 }}
                                    className="p-3 bg-slate-800/50 rounded border border-slate-700/50"
                                >
                                    <div className="flex items-center gap-2 mb-2">
                                        <Zap className="w-4 h-4 text-yellow-400" />
                                        <span className="text-yellow-400 font-semibold">Patch Generated</span>
                                    </div>
                                    <div className="text-slate-400 text-xs pl-6 border-l-2 border-slate-700">
                                        Fixing null pointer exception in <code className="text-indigo-400">auth_service.py</code> <br />
                                        Applying RAG context from <code className="text-indigo-400">docs/auth.md</code>
                                    </div>
                                </motion.div>

                                <motion.div
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 4.5 }}
                                    className="flex items-center gap-3 text-slate-300"
                                >
                                    <span className="text-slate-500">10:42:15</span>
                                    <span className="text-green-400">Running Tests in Docker...</span>
                                </motion.div>

                                <motion.div
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 6 }}
                                    className="flex items-center gap-3 text-green-400 font-semibold"
                                >
                                    <CheckCircle2 className="w-5 h-5" />
                                    <span>Fix Verified & Pushed to Branch</span>
                                </motion.div>
                            </div>

                            {/* Floating Status Cards */}
                            <motion.div
                                animate={{ y: [0, -10, 0] }}
                                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                                className="absolute -right-8 top-20 bg-slate-800 p-4 rounded-xl border border-slate-700 shadow-xl"
                            >
                                <div className="flex items-center gap-3">
                                    <div className="p-2 bg-red-500/20 rounded-lg">
                                        <XCircle className="w-5 h-5 text-red-500" />
                                    </div>
                                    <div>
                                        <div className="text-xs text-slate-400">Status</div>
                                        <div className="text-sm font-semibold">Build Failed</div>
                                    </div>
                                </div>
                            </motion.div>

                            <motion.div
                                animate={{ y: [0, 10, 0] }}
                                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                                className="absolute -left-8 bottom-20 bg-slate-800 p-4 rounded-xl border border-slate-700 shadow-xl"
                            >
                                <div className="flex items-center gap-3">
                                    <div className="p-2 bg-green-500/20 rounded-lg">
                                        <GitBranch className="w-5 h-5 text-green-500" />
                                    </div>
                                    <div>
                                        <div className="text-xs text-slate-400">Action</div>
                                        <div className="text-sm font-semibold">Branch Created</div>
                                    </div>
                                </div>
                            </motion.div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Problem Section */}
            <section className="py-24 bg-slate-900/50">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl lg:text-5xl font-bold mb-6">Developers Waste 40–60% of Time Debugging</h2>
                        <p className="text-slate-400 max-w-2xl mx-auto">
                            From syntax errors to environment mismatches, manual debugging kills productivity.
                            Let AI handle the repetitive fixes so you can focus on building.
                        </p>
                    </div>

                    <div className="grid lg:grid-cols-2 gap-12">
                        <div className="p-8 rounded-2xl bg-slate-900 border border-slate-800 opacity-60">
                            <h3 className="text-xl font-semibold mb-6 flex items-center gap-2 text-slate-400">
                                <span className="w-2 h-2 rounded-full bg-red-500" />
                                Manual Debugging Loop
                            </h3>
                            <div className="space-y-4">
                                {[
                                    "Check CI Logs",
                                    "Identify Error",
                                    "Reproduce Locally",
                                    "Write Fix",
                                    "Run Tests",
                                    "Push & Wait"
                                ].map((step, i) => (
                                    <div key={i} className="flex items-center gap-4 text-slate-500">
                                        <div className="w-8 h-8 rounded-full border border-slate-700 flex items-center justify-center text-sm">{i + 1}</div>
                                        <span>{step}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="p-8 rounded-2xl bg-gradient-to-br from-indigo-900/20 to-purple-900/20 border border-indigo-500/30 relative overflow-hidden">
                            <div className="absolute top-0 right-0 p-4">
                                <span className="px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 text-xs font-semibold border border-indigo-500/30">
                                    AUTONOMOUS
                                </span>
                            </div>
                            <h3 className="text-xl font-semibold mb-6 flex items-center gap-2 text-white">
                                <span className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.5)]" />
                                Autonomous Healing Loop
                            </h3>
                            <div className="space-y-6">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-xl bg-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-500/30">
                                        <Cpu className="w-6 h-6 text-white" />
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-white">AI Agent Detects & Fixes</h4>
                                        <p className="text-sm text-slate-400">Analysis, fix generation, and validation happen in seconds.</p>
                                    </div>
                                </div>
                                <div className="h-px bg-slate-700/50 w-full" />
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="bg-slate-800/50 p-3 rounded-lg border border-slate-700/50 text-center">
                                        <div className="text-2xl font-bold text-white mb-1">~30s</div>
                                        <div className="text-xs text-slate-400">Fix Time</div>
                                    </div>
                                    <div className="bg-slate-800/50 p-3 rounded-lg border border-slate-700/50 text-center">
                                        <div className="text-2xl font-bold text-white mb-1">0</div>
                                        <div className="text-xs text-slate-400">Human Input</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* How It Works */}
            <section id="how-it-works" className="py-24 relative overflow-hidden">
                <div className="max-w-7xl mx-auto px-6">
                    <h2 className="text-3xl lg:text-5xl font-bold mb-16 text-center">How It Works</h2>

                    <div className="relative">
                        {/* Connecting Line */}
                        <div className="hidden lg:block absolute top-1/2 left-0 w-full h-0.5 bg-slate-800 -translate-y-1/2 z-0" />

                        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 relative z-10">
                            {steps.map((step, idx) => (
                                <div key={idx} className="relative group">
                                    <motion.div
                                        className={`
                      w-16 h-16 mx-auto rounded-2xl flex items-center justify-center mb-6 
                      transition-all duration-500 relative
                      ${activeStep === idx
                                                ? 'bg-indigo-600 shadow-[0_0_30px_rgba(79,70,229,0.5)] scale-110'
                                                : 'bg-slate-800 border border-slate-700'}
                    `}
                                    >
                                        {step.icon}
                                        {activeStep === idx && (
                                            <span className="absolute -top-2 -right-2 w-4 h-4 bg-green-500 rounded-full border-2 border-slate-900 animate-pulse" />
                                        )}
                                    </motion.div>
                                    <div className="text-center">
                                        <h4 className={`font-semibold mb-2 ${activeStep === idx ? 'text-white' : 'text-slate-400'}`}>
                                            {step.title}
                                        </h4>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Architecture */}
            <section id="architecture" className="py-24 bg-slate-900/30 border-y border-slate-800/50">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl lg:text-5xl font-bold mb-6">Powered by Collaborative AI Agents</h2>
                        <p className="text-slate-400">A swarm of specialized agents working together to solve complex problems.</p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {[
                            { title: "Repo Analyzer", icon: <FileText />, desc: "Parses code structure and dependencies." },
                            { title: "Failure Classifier", icon: <Activity />, desc: "Categorizes errors via log analysis." },
                            { title: "Fix Generator", icon: <Zap />, desc: "Uses RAG + LLM to propose solutions." },
                            { title: "Patch Validator", icon: <ShieldCheck />, desc: "Runs tests in isolated Docker containers." },
                            { title: "Git Automator", icon: <GitBranch />, desc: "Manages branches, commits, and PRs." },
                            { title: "CI Monitor", icon: <Server />, desc: "Watches pipeline status in real-time." },
                            { title: "Test Runner", icon: <Play />, desc: "Executes targeted test suites." },
                            { title: "Orchestrator", icon: <Layers />, desc: "Manages agent workflow state." },
                        ].map((agent, i) => (
                            <motion.div
                                key={i}
                                whileHover={{ y: -5 }}
                                className="p-6 rounded-xl bg-slate-800/50 border border-slate-700 hover:border-indigo-500/50 hover:bg-slate-800 hover:shadow-lg hover:shadow-indigo-500/10 transition-all group"
                            >
                                <div className="w-12 h-12 rounded-lg bg-slate-900 flex items-center justify-center mb-4 group-hover:bg-indigo-500/10 group-hover:text-indigo-400 transition-colors">
                                    {React.cloneElement(agent.icon, { className: "w-6 h-6" })}
                                </div>
                                <h3 className="font-semibold text-white mb-2">{agent.title}</h3>
                                <p className="text-sm text-slate-400">{agent.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Key Features */}
            <section id="features" className="py-24 bg-slate-900/50">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl lg:text-5xl font-bold mb-6">Enterprise-Grade Capabilities</h2>
                        <p className="text-slate-400">Everything you need to automate your DevOps workflow.</p>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {[
                            { text: "Multi-Agent Architecture", sub: "LangGraph-based orchestration" },
                            { text: "RAG Fix Generation", sub: "Context-aware solutions" },
                            { text: "Hybrid Validation", sub: "Symbolic + LLM verification" },
                            { text: "Docker Sandboxing", sub: "Isolated execution environments" },
                            { text: "Intelligent Ranking", sub: "Prioritizes high-confidence fixes" },
                            { text: "CI/CD Monitoring", sub: "Real-time pipeline observation" },
                            { text: "Auto Branching", sub: "Clean git history management" },
                            { text: "Live Dashboard", sub: "Watch the agents work in real-time" },
                            { text: "Score Engine", sub: "Quality metrics for every patch" }
                        ].map((feature, i) => (
                            <div key={i} className="flex items-start gap-4 p-4 rounded-lg hover:bg-slate-800/50 transition-colors">
                                <div className="mt-1 w-5 h-5 rounded-full bg-green-500/20 flex items-center justify-center shrink-0">
                                    <CheckCircle2 className="w-3 h-3 text-green-500" />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-white">{feature.text}</h3>
                                    <p className="text-sm text-slate-500">{feature.sub}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Innovation */}
            <section className="py-24 relative overflow-hidden">
                <div className="absolute inset-0 bg-indigo-900/10" />
                <div className="max-w-7xl mx-auto px-6 relative z-10">
                    <div className="lg:flex items-center gap-16">
                        <div className="lg:w-1/2 mb-12 lg:mb-0">
                            <h2 className="text-3xl lg:text-5xl font-bold mb-6">What Makes It Different</h2>
                            <p className="text-lg text-slate-400 mb-8 leading-relaxed">
                                Unlike standard auto-complete tools, AutoFixCI is an autonomous agent that understands the entire lifecycle of a bug. It doesn't just suggest code—it proves it works.
                            </p>
                            <div className="space-y-6">
                                {[
                                    { title: "RAG-Enhanced Logic", desc: "Retrieves context from your specific codebase documentation and patterns." },
                                    { title: "Self-Improving Loop", desc: "Learns from failed validation attempts to generate better fixes." },
                                    { title: "Symbolic Verification", desc: "Mathematically verifies logic correctness before running expensive tests." }
                                ].map((item, i) => (
                                    <div key={i} className="flex gap-4">
                                        <div className="w-12 h-12 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center shrink-0">
                                            <span className="font-bold text-indigo-500">{i + 1}</span>
                                        </div>
                                        <div>
                                            <h4 className="text-lg font-semibold text-white mb-1">{item.title}</h4>
                                            <p className="text-sm text-slate-400">{item.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="lg:w-1/2">
                            <div className="relative rounded-2xl bg-slate-900 border border-slate-800 p-8 shadow-2xl">
                                <div className="absolute -top-10 -right-10 w-32 h-32 bg-indigo-500 rounded-full blur-[60px] opacity-50" />
                                <div className="space-y-6 font-mono text-sm">
                                    <div className="p-4 rounded bg-slate-950 border-l-4 border-indigo-500">
                                        <div className="text-xs text-indigo-400 mb-2">Cycle 1: Analysis</div>
                                        <div className="text-slate-300">
                                            &gt; Error detected: ReferenceError in line 42<br />
                                            &gt; Retrieving context... (3 docs found)
                                        </div>
                                    </div>
                                    <div className="p-4 rounded bg-slate-950 border-l-4 border-purple-500">
                                        <div className="text-xs text-purple-400 mb-2">Cycle 2: Generation</div>
                                        <div className="text-slate-300">
                                            &gt; Drafting Patch A (Confidence: 85%)<br />
                                            &gt; Drafting Patch B (Confidence: 92%)
                                        </div>
                                    </div>
                                    <div className="p-4 rounded bg-slate-950 border-l-4 border-green-500">
                                        <div className="text-xs text-green-400 mb-2">Cycle 3: Validation</div>
                                        <div className="text-slate-300">
                                            &gt; Running Docker Sandbox...<br />
                                            &gt; Tests Passed! Promotion to PR.
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Dashboard Preview */}
            <section className="py-24">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="rounded-3xl border border-slate-700 bg-slate-900 p-2 lg:p-4 shadow-2xl overflow-hidden relative">
                        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-red-500 via-yellow-500 to-green-500" />

                        {/* Mock Dashboard UI */}
                        <div className="bg-slate-950 rounded-2xl overflow-hidden border border-slate-800">
                            <div className="border-b border-slate-800 p-4 flex items-center justify-between bg-slate-900/50">
                                <div className="flex items-center gap-4">
                                    <span className="font-bold text-indigo-400">Launchpad</span>
                                    <div className="h-4 w-px bg-slate-700" />
                                    <span className="text-sm text-slate-400">Job #88219-F</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                                    <span className="text-xs text-green-500 font-mono">LIVE CONNECTED</span>
                                </div>
                            </div>

                            <div className="grid lg:grid-cols-3 gap-0 lg:divide-x divide-slate-800 min-h-[500px]">
                                {/* Left Panel - Timeline */}
                                <div className="lg:col-span-2 p-6">
                                    <h4 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-6">Execution Timeline</h4>
                                    <div className="space-y-8 relative pl-4">
                                        <div className="absolute left-[11px] top-2 bottom-2 w-px bg-slate-800" />
                                        {[
                                            { title: "Analysis Complete", time: "10:42:05", status: "success", desc: "Detected 3 potential failure points." },
                                            { title: "Generating Fixes", time: "10:42:08", status: "processing", desc: "Consulting knowledge base..." },
                                            { title: "Validation Error", time: "10:42:12", status: "failed", desc: "Attempt 1 failed. Retrying with Strategy B." },
                                            { title: "Patch Verified", time: "10:42:25", status: "success", desc: "Tests passed in isolation." },
                                        ].map((item, i) => (
                                            <div key={i} className="relative flex gap-4">
                                                <div className={`
                          w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 z-10 bg-slate-950
                          ${item.status === 'success' ? 'border-green-500 text-green-500' :
                                                        item.status === 'failed' ? 'border-red-500 text-red-500' : 'border-blue-500 text-blue-500'}
                        `}>
                                                    {item.status === 'success' && <CheckCircle2 className="w-3 h-3" />}
                                                    {item.status === 'failed' && <XCircle className="w-3 h-3" />}
                                                    {item.status === 'processing' && <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" />}
                                                </div>
                                                <div>
                                                    <div className="flex items-center gap-2 mb-1">
                                                        <span className="font-medium text-white">{item.title}</span>
                                                        <span className="text-xs text-slate-500 font-mono">{item.time}</span>
                                                    </div>
                                                    <p className="text-sm text-slate-400">{item.desc}</p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Right Panel - Stats */}
                                <div className="p-6 bg-slate-900/30">
                                    <div className="mb-8">
                                        <h4 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4">Confidence Score</h4>
                                        <div className="relative w-32 h-32 mx-auto flex items-center justify-center">
                                            <svg className="w-full h-full transform -rotate-90">
                                                <circle cx="64" cy="64" r="56" stroke="currentColor" strokeWidth="8" fill="transparent" className="text-slate-800" />
                                                <circle cx="64" cy="64" r="56" stroke="currentColor" strokeWidth="8" fill="transparent" strokeDasharray="351.86" strokeDashoffset="35.18" className="text-green-500" />
                                            </svg>
                                            <span className="absolute text-3xl font-bold text-white">92%</span>
                                        </div>
                                    </div>

                                    <div className="space-y-4">
                                        <div className="p-4 rounded-lg bg-slate-800/50 border border-slate-700">
                                            <div className="text-xs text-slate-400 mb-1">Files Changed</div>
                                            <div className="font-mono text-white">src/auth/provider.py</div>
                                        </div>
                                        <div className="p-4 rounded-lg bg-slate-800/50 border border-slate-700">
                                            <div className="text-xs text-slate-400 mb-1">Test Coverage</div>
                                            <div className="flex items-center gap-2">
                                                <div className="flex-1 h-2 bg-slate-700 rounded-full overflow-hidden">
                                                    <div className="w-[85%] h-full bg-indigo-500" />
                                                </div>
                                                <span className="text-sm font-mono text-white">85%</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Tech Stack */}
            <section className="py-20 border-t border-slate-800">
                <div className="max-w-7xl mx-auto px-6 text-center">
                    <p className="text-sm text-slate-500 font-semibold uppercase tracking-widest mb-10">Built With Best-in-Class Tech</p>
                    <div className="flex flex-wrap justify-center gap-8 lg:gap-16 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
                        {['React', 'Tailwind', 'FastAPI', 'Docker', 'OpenAI', 'LangGraph', 'GitHub'].map((tech) => (
                            <span key={tech} className="text-xl font-bold text-slate-300">{tech}</span>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-32 relative overflow-hidden">
                <div className="absolute inset-0 bg-indigo-900/20" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-indigo-600/20 rounded-full blur-[120px]" />

                <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
                    <h2 className="text-5xl lg:text-7xl font-bold mb-8 tracking-tight text-white">
                        Let Your CI <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">Heal Itself.</span>
                    </h2>
                    <p className="text-xl text-slate-300 mb-10">
                        Stop debugging endless logs. Start shipping code.
                    </p>
                    <button
                        onClick={onLaunch}
                        className="px-10 py-5 rounded-full bg-white text-slate-900 text-lg font-bold hover:bg-indigo-50 transition-all shadow-xl shadow-white/10"
                    >
                        Launch Autonomous Agent
                    </button>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-slate-950 border-t border-slate-900 py-12">
                <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
                    <div className="flex items-center gap-2">
                        <Cpu className="w-5 h-5 text-indigo-500" />
                        <span className="font-bold text-slate-200">AutoFixCI</span>
                    </div>
                    <div className="flex items-center gap-6 text-slate-500">
                        <a href="#" className="hover:text-white transition-colors"><Github className="w-5 h-5" /></a>
                        <a href="#" className="hover:text-white transition-colors"><Linkedin className="w-5 h-5" /></a>
                        <a href="#" className="hover:text-white transition-colors"><Mail className="w-5 h-5" /></a>
                    </div>
                    <div className="text-sm text-slate-600">
                        © 2026 AutoFixCI. All rights reserved.
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default LandingPage;
