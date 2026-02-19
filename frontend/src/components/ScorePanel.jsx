import React from 'react';
import { Trophy, Zap, GitCommit } from 'lucide-react';

const ScorePanel = ({ scoreData }) => {
    if (!scoreData) return null;

    return (
        <div className="bg-gradient-to-br from-indigo-800 to-purple-900 rounded-xl shadow-xl p-6 text-white mb-6">
            <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-bold flex items-center">
                    <Trophy className="w-8 h-8 mr-3 text-yellow-400" />
                    Final Score
                </h3>
                <span className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-t from-yellow-300 to-yellow-100">
                    {scoreData.score}
                </span>
            </div>

            <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/10 rounded-lg p-3 backdrop-blur-sm">
                    <div className="flex items-center text-gray-300 text-sm mb-1">
                        <Zap className="w-4 h-4 mr-1 text-yellow-400" /> Time Bonus
                    </div>
                    <p className="font-mono text-lg">{scoreData.time_seconds < 300 ? '+10' : '0'}</p>
                </div>
                <div className="bg-white/10 rounded-lg p-3 backdrop-blur-sm">
                    <div className="flex items-center text-gray-300 text-sm mb-1">
                        <GitCommit className="w-4 h-4 mr-1 text-blue-400" /> Commits Used
                    </div>
                    <p className="font-mono text-lg">{scoreData.commits}</p>
                </div>
            </div>
        </div>
    );
};

export default ScorePanel;
