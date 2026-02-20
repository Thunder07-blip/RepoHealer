import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Circle, Loader2, GitBranch, Terminal, ShieldAlert, Cpu, CheckCheck, Play } from 'lucide-react';

const steps = [
    { id: 'Repo Analyzer', label: 'Analyzing Repository', icon: GitBranch },
    { id: 'Test Runner', label: 'Running Tests', icon: Terminal },
    { id: 'Failure Classifier', label: 'Classifying Errors', icon: ShieldAlert },
    { id: 'Fix Generator', label: 'Generating UV-based Fixes', icon: Cpu },
    { id: 'Patch Validator', label: 'Validating Patch', icon: CheckCheck },
    { id: 'Git Agent', label: 'Pushing Changes', icon: Play },
    { id: 'CI Monitor', label: 'Monitoring CI Pipeline', icon: Loader2 }
];

const AgentStatusDisplay = ({ currentAgent }) => {
    // Determine the index of the current step
    const currentIndex = steps.findIndex(step => step.id === currentAgent);
    // If not found (e.g. "Initializing..."), assume start
    const activeIndex = currentIndex === -1 ? 0 : currentIndex;

    return (
        <div className="w-full max-w-md mx-auto bg-slate-900/50 backdrop-blur-md rounded-2xl p-6 border border-slate-800 shadow-xl">
            <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                <Cpu className="text-purple-400" /> Agent Workflow
            </h3>

            <div className="space-y-6 relative">
                {/* Connecting Line */}
                <div className="absolute left-[19px] top-2 bottom-2 w-0.5 bg-slate-800 -z-10" />

                {steps.map((step, index) => {
                    const isCompleted = index < activeIndex;
                    const isActive = index === activeIndex;
                    const isPending = index > activeIndex;

                    const Icon = step.icon;

                    return (
                        <motion.div
                            key={step.id}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className={`flex items-center gap-4 ${isPending ? 'opacity-40' : 'opacity-100'}`}
                        >
                            <div className="relative">
                                <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all duration-500 z-10 bg-slate-900
                                    ${isCompleted ? 'border-green-500 text-green-500 shadow-[0_0_15px_rgba(34,197,94,0.3)]' :
                                        isActive ? 'border-purple-500 text-purple-400 shadow-[0_0_15px_rgba(168,85,247,0.3)]' :
                                            'border-slate-700 text-slate-600'}`}
                                >
                                    {isCompleted ? (
                                        <CheckCircle2 className="w-5 h-5" />
                                    ) : isActive ? (
                                        <Loader2 className="w-5 h-5 animate-spin" />
                                    ) : (
                                        <Circle className="w-5 h-5" />
                                    )}
                                </div>

                                {isActive && (
                                    <div className="absolute inset-0 rounded-full border-2 border-purple-500 animate-ping opacity-20" />
                                )}
                            </div>

                            <div className="flex-1">
                                <h4 className={`font-semibold text-sm ${isActive ? 'text-purple-300' : isCompleted ? 'text-green-300' : 'text-slate-500'}`}>
                                    {step.label}
                                </h4>
                                {isActive && (
                                    <p className="text-xs text-slate-400 animate-pulse mt-0.5">Processing...</p>
                                )}
                            </div>
                        </motion.div>
                    );
                })}
            </div>
        </div>
    );
};

export default AgentStatusDisplay;
