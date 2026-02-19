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
    <div
      className="min-h-screen text-white relative selection:bg-purple-500/30"
      style={{
        backgroundColor: "#020617",
        backgroundImage: `
          radial-gradient(circle at 50% 45%, rgba(139,92,246,0.5), transparent 65%),
          linear-gradient(rgba(139,92,246,0.08) 1px, transparent 1px),
          linear-gradient(90deg, rgba(139,92,246,0.08) 1px, transparent 1px)
        `,
        backgroundSize: `
          100% 100%,
          30px 30px,
          30px 30px
        `,
        backgroundAttachment: 'fixed'
      }}
    >
      <div className="relative z-10">
        <header className="bg-slate-950/80 backdrop-blur-md border-b border-slate-800 sticky top-0 z-50 shadow-lg shadow-purple-900/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between h-16">
              <div className="flex">
                <div className="flex-shrink-0 flex items-center cursor-pointer" onClick={() => setShowLanding(true)}>
                  <span className="text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400">
                    AI CI Fix Agent
                  </span>
                </div>
              </div>
              {jobId && (
                <div className="flex items-center">
                  <span className="text-xs font-mono text-slate-400">Job ID: {jobId.substring(0, 8)}...</span>
                </div>
              )}
            </div>
          </div>
        </header>

        <main className="py-10">
          {!jobId ? <InputForm /> : <Dashboard />}
        </main>
      </div>
    </div>
  );
}

export default App;
