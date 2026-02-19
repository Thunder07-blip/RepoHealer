import React, { useState } from 'react';
import { ChevronDown, ChevronRight, FileCode, Check, AlertTriangle } from 'lucide-react';

const FixesTable = ({ fixes }) => {
    if (!fixes || fixes.length === 0) return (
        <div className="text-center p-8 bg-gray-50 rounded-xl border border-dashed border-gray-300">
            <p className="text-gray-500">No fixes generated yet.</p>
        </div>
    );

    return (
        <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 mb-6">
            <div className="p-6 border-b border-gray-100">
                <h3 className="text-lg font-bold text-gray-900">Generated Adjustments</h3>
            </div>
            <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">File</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Description</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Line</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {fixes.map((fix, idx) => (
                            <FixRow key={idx} fix={fix} />
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

const FixRow = ({ fix }) => {
    const [expanded, setExpanded] = useState(false);

    const getBadgeColor = (type) => {
        switch (type) {
            case 'LINTING': return 'bg-blue-100 text-blue-800';
            case 'SYNTAX': return 'bg-orange-100 text-orange-800';
            case 'IMPORT': return 'bg-green-100 text-green-800';
            case 'INDENTATION': return 'bg-yellow-100 text-yellow-800';
            case 'TYPE_ERROR': return 'bg-purple-100 text-purple-800';
            case 'LOGIC': return 'bg-red-100 text-red-800';
            default: return 'bg-gray-100 text-gray-800';
        }
    };

    return (
        <>
            <tr className="hover:bg-gray-50 transition-colors cursor-pointer" onClick={() => setExpanded(!expanded)}>
                <td className="px-6 py-4 whitespace-nowrap">
                    {fix.status === 'Fixed' ?
                        <span className="flex items-center text-green-600"><Check className="w-4 h-4 mr-1" /> Fixed</span> :
                        <span className="flex items-center text-red-600"><AlertTriangle className="w-4 h-4 mr-1" /> Failed</span>
                    }
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 flex items-center">
                    <FileCode className="w-4 h-4 mr-2 text-gray-400" />
                    {fix.file}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getBadgeColor(fix.bug_type)}`}>
                        {fix.bug_type}
                    </span>
                </td>
                <td className="px-6 py-4 text-sm text-gray-500 max-w-xs truncate">
                    {fix.fix_string || fix.commit_message}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {fix.line}
                </td>
            </tr>
            {expanded && (
                <tr className="bg-gray-50">
                    <td colSpan="5" className="px-6 py-4">
                        <div className="text-xs font-mono bg-gray-900 text-gray-200 p-4 rounded-lg overflow-x-auto">
                            <p className="mb-2 text-gray-400">// Diff:</p>
                            <pre>{fix.diff || "No diff available"}</pre>
                            <div className="mt-4 pt-4 border-t border-gray-700">
                                <p className="text-gray-400 mb-1">// Notes:</p>
                                <p>{fix.notes || "No additional notes"}</p>
                            </div>
                        </div>
                    </td>
                </tr>
            )}
        </>
    );
};

export default FixesTable;
