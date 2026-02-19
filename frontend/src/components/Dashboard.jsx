import React, { useEffect } from 'react';
import useStore from '../store';
import axios from 'axios';
import RunSummaryCard from './RunSummaryCard';
import ScorePanel from './ScorePanel';
import FixesTable from './FixesTable';
import CITimeline from './CITimeline';
import { Loader } from 'lucide-react';

const Dashboard = () => {
    const { jobId, results, status, setResults, setStatus, currentAgent, setPartialFixes, setProgress } = useStore();

    useEffect(() => {
        if (!jobId || status === 'completed' || status === 'failed') return;

        const interval = setInterval(async () => {
            try {
                const response = await axios.get(`${import.meta.env.VITE_BACKEND_URL || 'http://localhost:8000'}/api/status/${jobId}`);
                const data = response.data;

                setStatus(data.status);
                if (data.results) setResults(data.results);
                if (data.partial_fixes) setPartialFixes(data.partial_fixes);
                if (data.progress_pct) setProgress(data.progress_pct);

                if (data.status === 'completed') {
                    // Fetch full results one last time
                    const resResponse = await axios.get(`${import.meta.env.VITE_BACKEND_URL || 'http://localhost:8000'}/api/results/${jobId}`);
                    setResults(resResponse.data);
                    clearInterval(interval);
                }
            } catch (error) {
                console.error("Polling error:", error);
            }
        }, 3000);

        return () => clearInterval(interval);
    }, [jobId, status]);

    if (status === 'started' || status === 'running') {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh]">
                <Loader className="w-16 h-16 text-blue-500 animate-spin mb-6" />
                <h2 className="text-2xl font-bold text-gray-800 mb-2">AI Agent Working...</h2>
                <p className="text-gray-500">Current Agent: <span className="font-mono text-blue-600 font-semibold">{currentAgent || 'Initializing...'}</span></p>
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {results && (
                <>
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
                        <div className="lg:col-span-2">
                            <RunSummaryCard results={results} />
                            <FixesTable fixes={results.fixes} />
                        </div>
                        <div className="lg:col-span-1">
                            <ScorePanel scoreData={results.score} />
                            <CITimeline timeline={results.ci_timeline} />
                        </div>
                    </div>
                </>
            )}
        </div>
    );
};

export default Dashboard;
