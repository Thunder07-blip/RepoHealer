import React, { useEffect } from 'react';
import useStore from '../store';
import axios from 'axios';
import RunSummaryCard from './RunSummaryCard';
import ScorePanel from './ScorePanel';
import FixesTable from './FixesTable';
import CITimeline from './CITimeline';
import { Loader } from 'lucide-react';
import AgentStatusDisplay from './AgentStatusDisplay';

const Dashboard = () => {
    const { jobId, results, status, setResults, setStatus, currentAgent, setCurrentAgent, setPartialFixes, setProgress, error, setError } = useStore();

    useEffect(() => {
        if (!jobId || status === 'completed' || status === 'failed') return;

        const interval = setInterval(async () => {
            try {
                const response = await axios.get(`${import.meta.env.VITE_BACKEND_URL || ''}/api/status/${jobId}`);
                const data = response.data;

                setStatus(data.status);
                if (data.error) setError(data.error);
                if (data.current_agent) setCurrentAgent(data.current_agent);
                if (data.results) setResults(data.results);
                if (data.partial_fixes) setPartialFixes(data.partial_fixes);
                if (data.progress_pct) setProgress(data.progress_pct);

                if (data.status === 'completed') {
                    // Fetch full results one last time
                    const resResponse = await axios.get(`${import.meta.env.VITE_BACKEND_URL || ''}/api/results/${jobId}`);
                    setResults(resResponse.data);
                    clearInterval(interval);
                }
                if (data.status === 'failed') {
                    clearInterval(interval);
                }
            } catch (error) {
                console.error("Polling error:", error);
            }
        }, 1000);

        return () => clearInterval(interval);
    }, [jobId, status]);

    if (status === 'failed') {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] text-red-500">
                <div className="bg-red-100 p-6 rounded-lg border border-red-300 max-w-2xl">
                    <h3 className="text-xl font-bold mb-2">Workflow Failed</h3>
                    <p>{error || "An unknown error occurred."}</p>
                </div>
            </div>
        );
    }



    if (status === 'started' || status === 'running') {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh]">
                <AgentStatusDisplay currentAgent={currentAgent} />
            </div>
        );
    }

    if (status === 'completed' && !results) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh]">
                <Loader className="w-12 h-12 text-green-500 animate-spin mb-4" />
                <p className="text-gray-500">Generating Final Report...</p>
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
                            <FixesTable fixes={results?.fixes || []} />
                        </div>
                        <div className="lg:col-span-1">
                            <ScorePanel scoreData={results?.score_data} />
                            <CITimeline timeline={results?.ci_timeline || []} />
                        </div>
                    </div>
                </>
            )}
        </div>
    );
};

export default Dashboard;
