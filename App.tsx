import React, { useState } from 'react';
import { Shield, LayoutDashboard, Scan, Info } from 'lucide-react';
import { Scanner } from './components/Scanner';
import { MetricsDashboard } from './components/MetricsDashboard';

enum Tab {
  SCANNER = 'scanner',
  DASHBOARD = 'dashboard',
  ABOUT = 'about'
}

function App() {
  const [activeTab, setActiveTab] = useState<Tab>(Tab.SCANNER);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-indigo-500/30">
      {/* Navigation Bar */}
      <nav className="border-b border-slate-800 bg-slate-900/50 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <div className="bg-indigo-600 p-2 rounded-lg">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-cyan-400">
                PhishGuard AI
              </span>
            </div>
            
            <div className="hidden md:flex space-x-1">
              <NavButton 
                active={activeTab === Tab.SCANNER} 
                onClick={() => setActiveTab(Tab.SCANNER)} 
                icon={<Scan className="w-4 h-4" />} 
                label="Scanner" 
              />
              <NavButton 
                active={activeTab === Tab.DASHBOARD} 
                onClick={() => setActiveTab(Tab.DASHBOARD)} 
                icon={<LayoutDashboard className="w-4 h-4" />} 
                label="Model Metrics" 
              />
              <NavButton 
                active={activeTab === Tab.ABOUT} 
                onClick={() => setActiveTab(Tab.ABOUT)} 
                icon={<Info className="w-4 h-4" />} 
                label="About Project" 
              />
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === Tab.SCANNER && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="text-center mb-10">
              <h1 className="text-4xl font-bold text-white mb-4">Detect Malicious URLs</h1>
              <p className="text-slate-400 max-w-2xl mx-auto">
                Utilizing machine learning heuristics and real-time feature extraction to identify phishing attempts. 
                Enter a URL below to analyze its security posture.
              </p>
            </div>
            <Scanner />
          </div>
        )}

        {activeTab === Tab.DASHBOARD && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-white mb-2">Model Performance</h2>
              <p className="text-slate-400">
                Evaluation metrics from the test dataset (Accuracy, Precision, Recall, and Confusion Matrix).
              </p>
            </div>
            <MetricsDashboard />
          </div>
        )}

        {activeTab === Tab.ABOUT && (
          <div className="max-w-3xl mx-auto prose prose-invert animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h1>About PhishGuard AI</h1>
            <p className="text-lg text-slate-300">
              PhishGuard is a web-based implementation of a machine learning pipeline designed to detect phishing websites. 
              It demonstrates the core concepts of cybersecurity data analysis directly in the browser.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-8">
              <div className="bg-slate-900 p-6 rounded-xl border border-slate-800">
                <h3 className="text-indigo-400 mt-0">Data Processing</h3>
                <p>
                  URLs are tokenized and features are extracted (Length, Special characters, HTTPS status, Subdomain counts) 
                  simulating the pre-processing step of an ML pipeline.
                </p>
              </div>
              <div className="bg-slate-900 p-6 rounded-xl border border-slate-800">
                <h3 className="text-emerald-400 mt-0">Classification</h3>
                <p>
                  A client-side heuristic engine acts as the "Model", weighting the extracted features to produce a risk probability score 
                  similar to a Logistic Regression output.
                </p>
              </div>
            </div>

            <h2>Future Improvements</h2>
            <ul>
              <li>Integration with a Python Flask/FastAPI backend for real-time model training.</li>
              <li>Expansion of the dataset to include WHOIS data and domain age verification.</li>
              <li>Implementation of Deep Learning models (LSTM) for character-level URL analysis.</li>
            </ul>
          </div>
        )}
      </main>
    </div>
  );
}

const NavButton: React.FC<{ active: boolean; onClick: () => void; icon: React.ReactNode; label: string }> = ({ active, onClick, icon, label }) => (
  <button
    onClick={onClick}
    className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
      active 
        ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/20' 
        : 'text-slate-400 hover:text-white hover:bg-slate-800'
    }`}
  >
    {icon}
    {label}
  </button>
);

export default App;