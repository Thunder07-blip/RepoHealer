import React, { useState } from 'react';
import useStore from './store';
import InputForm from './components/InputForm';
import Dashboard from './components/Dashboard';
import LandingPage from './components/LandingPage';

function App() {
  const [showLanding, setShowLanding] = useState(true);
  const { jobId } = useStore();

  if (showLanding) {
    return <LandingPage onLaunch={() => setShowLanding(false)} />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex">
              <div className="flex-shrink-0 flex items-center cursor-pointer" onClick={() => setShowLanding(true)}>
                <span className="text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
                  AI CI Fix Agent
                </span>
              </div>
            </div>
            {jobId && (
              <div className="flex items-center">
                <span className="text-xs font-mono text-gray-400">Job ID: {jobId.substring(0, 8)}...</span>
              </div>
            )}
          </div>
        </div>
      </header>

      <main className="py-10">
        {!jobId ? <InputForm /> : <Dashboard />}
      </main>
    </div>
  );
}

export default App;
