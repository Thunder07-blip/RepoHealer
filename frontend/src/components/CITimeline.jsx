import React from 'react';
import { Activity, Terminal } from 'lucide-react';

const CITimeline = ({ timeline }) => {
    if (!timeline || timeline.length === 0) return null;

    return (
        <div className="bg-white rounded-xl shadow-md p-6 mb-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
                <Activity className="w-5 h-5 mr-2 text-blue-500" />
                CI Iteration Timeline
            </h3>
            <div className="space-y-4">
                {timeline.map((item, idx) => (
                    <div key={idx} className="relative pl-8 pb-4 border-l-2 border-gray-200 last:pb-0">
                        <div className={`absolute -left-[9px] top-0 w-4 h-4 rounded-full border-2 border-white ${item.status === 'PASSED' ? 'bg-green-500' : 'bg-red-500'}`}></div>
                        <div className="flex justify-between items-start mb-1">
                            <h4 className="font-semibold text-gray-800">Iteration {item.iteration}</h4>
                            <span className="text-xs text-gray-400">{new Date(item.timestamp).toLocaleTimeString()}</span>
                        </div>
                        <p className={`text-sm font-medium ${item.status === 'PASSED' ? 'text-green-600' : 'text-red-600'}`}>
                            {item.status}
                        </p>
                        {item.log_excerpt && (
                            <div className="mt-2 text-xs font-mono bg-gray-900 text-red-300 p-3 rounded border-l-4 border-red-500 overflow-x-auto">
                                <div className="flex items-center text-gray-400 mb-1">
                                    <Terminal className="w-3 h-3 mr-1" /> Log Excerpt
                                </div>
                                {item.log_excerpt}
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default CITimeline;
