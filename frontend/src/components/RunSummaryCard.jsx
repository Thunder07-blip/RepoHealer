import React from 'react';
import { GitBranch, User, Users, Clock, CheckCircle, XCircle, AlertCircle } from 'lucide-react';

const RunSummaryCard = ({ results }) => {
    if (!results) return null;

    const statusColor =
        results.final_ci_status === 'PASSED' ? 'bg-green-100 text-green-800' :
            results.final_ci_status === 'FAILED' ? 'bg-red-100 text-red-800' :
                'bg-yellow-100 text-yellow-800';

    const StatusIcon =
        results.final_ci_status === 'PASSED' ? CheckCircle :
            results.final_ci_status === 'FAILED' ? XCircle :
                AlertCircle;

    return (
        <div className="bg-white rounded-xl shadow-md p-6 mb-6 border-l-4 border-blue-500">
            <div className="flex justify-between items-start mb-4">
                <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-1">Execution Summary</h3>
                    <p className="text-sm text-gray-500">{results.repo_url}</p>
                </div>
                <div className={`px-4 py-2 rounded-full flex items-center ${statusColor}`}>
                    <StatusIcon className="w-5 h-5 mr-2" />
                    <span className="font-bold">{results.final_ci_status || 'IN PROGRESS'}</span>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="flex items-center">
                    <Users className="w-5 h-5 text-gray-400 mr-2" />
                    <div>
                        <p className="text-xs text-gray-500">Team</p>
                        <p className="font-medium text-gray-800">{results.team_name}</p>
                    </div>
                </div>
                <div className="flex items-center">
                    <User className="w-5 h-5 text-gray-400 mr-2" />
                    <div>
                        <p className="text-xs text-gray-500">Leader</p>
                        <p className="font-medium text-gray-800">{results.leader_name}</p>
                    </div>
                </div>
                <div className="flex items-center">
                    <GitBranch className="w-5 h-5 text-gray-400 mr-2" />
                    <div>
                        <p className="text-xs text-gray-500">Branch</p>
                        <p className="font-medium text-gray-800">{results.branch_name || 'Creating...'}</p>
                    </div>
                </div>
                <div className="flex items-center">
                    <Clock className="w-5 h-5 text-gray-400 mr-2" />
                    <div>
                        <p className="text-xs text-gray-500">Duration</p>
                        <p className="font-medium text-gray-800">
                            {results.start_time && results.end_time ?
                                `${Math.round((new Date(results.end_time) - new Date(results.start_time)) / 1000)}s` :
                                'Active'}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default RunSummaryCard;
