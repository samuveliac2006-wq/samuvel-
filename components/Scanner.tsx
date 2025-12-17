import React, { useState } from 'react';
import { Search, Shield, ShieldAlert, AlertTriangle, CheckCircle, Terminal, Cpu } from 'lucide-react';
import { extractFeatures, predictPhishing } from '../utils/analyzer';
import { PredictionResult } from '../types';
import { analyzeWithGemini } from '../services/geminiService';

export const Scanner: React.FC = () => {
  const [url, setUrl] = useState('');
  const [result, setResult] = useState<PredictionResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [aiAnalysis, setAiAnalysis] = useState<string | null>(null);
  const [aiLoading, setAiLoading] = useState(false);

  const handleScan = (e: React.FormEvent) => {
    e.preventDefault();
    if (!url) return;
    
    setLoading(true);
    setResult(null);
    setAiAnalysis(null);

    // Simulate network/processing delay for realism
    setTimeout(() => {
      const features = extractFeatures(url);
      const prediction = predictPhishing(features);
      setResult(prediction);
      setLoading(false);
    }, 600);
  };

  const handleGeminiAnalysis = async () => {
    if (!result || !url) return;
    setAiLoading(true);
    try {
      const text = await analyzeWithGemini(url, result);
      setAiAnalysis(text || "No analysis returned.");
    } catch (err) {
      setAiAnalysis("Failed to connect to AI consultant. Please check API key.");
    } finally {
      setAiLoading(false);
    }
  };

  const getRiskColor = (level: string) => {
    switch (level) {
      case 'Safe': return 'text-emerald-400';
      case 'Low': return 'text-lime-400';
      case 'Moderate': return 'text-yellow-400';
      case 'High': return 'text-orange-500';
      case 'Critical': return 'text-rose-500';
      default: return 'text-slate-200';
    }
  };

  const getRiskBg = (level: string) => {
    switch (level) {
      case 'Safe': return 'bg-emerald-500/10 border-emerald-500/20';
      case 'Critical': return 'bg-rose-500/10 border-rose-500/20';
      case 'High': return 'bg-orange-500/10 border-orange-500/20';
      default: return 'bg-slate-800 border-slate-700';
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 shadow-2xl">
        <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
          <Terminal className="text-indigo-400" />
          Real-time URL Scanner
        </h2>
        
        <form onSubmit={handleScan} className="relative">
          <input
            type="text"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="Enter URL to analyze (e.g., http://suspicious-bank.com)"
            className="w-full bg-slate-950 border border-slate-700 rounded-xl py-4 pl-12 pr-4 text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all font-mono"
          />
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 w-5 h-5" />
          <button
            type="submit"
            disabled={loading || !url}
            className="absolute right-2 top-1/2 -translate-y-1/2 bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-2 rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Scanning...' : 'Scan Now'}
          </button>
        </form>
      </div>

      {result && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fade-in">
          {/* Main Result Card */}
          <div className={`col-span-1 md:col-span-2 rounded-2xl p-8 border ${getRiskBg(result.riskLevel)} transition-all`}>
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div>
                <div className="text-slate-400 text-sm font-mono mb-1">PREDICTION</div>
                <div className={`text-4xl font-bold ${getRiskColor(result.riskLevel)} flex items-center gap-3`}>
                  {result.label === 'Phishing' ? <ShieldAlert className="w-10 h-10" /> : <Shield className="w-10 h-10" />}
                  {result.label.toUpperCase()}
                </div>
              </div>
              <div className="text-right">
                <div className="text-slate-400 text-sm font-mono mb-1">RISK LEVEL</div>
                <div className={`text-2xl font-bold ${getRiskColor(result.riskLevel)}`}>{result.riskLevel}</div>
                <div className="text-slate-500 text-xs mt-1">Probability: {(result.score * 100).toFixed(2)}%</div>
              </div>
            </div>
          </div>

          {/* Feature Breakdown */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
            <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <Cpu className="w-5 h-5 text-indigo-400" /> Feature Extraction
            </h3>
            <div className="space-y-3">
              <FeatureRow label="URL Length" value={result.features.urlLength.toString()} status={result.features.urlLength > 75 ? 'danger' : 'neutral'} />
              <FeatureRow label="HTTPS" value={result.features.hasHTTPS ? 'Yes' : 'No'} status={result.features.hasHTTPS ? 'success' : 'danger'} />
              <FeatureRow label="Subdomains" value={result.features.subdomainCount.toString()} status={result.features.subdomainCount > 2 ? 'warning' : 'neutral'} />
              <FeatureRow label="Suspicious Terms" value={result.features.hasSuspiciousKeywords ? 'Detected' : 'None'} status={result.features.hasSuspiciousKeywords ? 'danger' : 'success'} />
              <FeatureRow label="IP Hostname" value={result.features.hasIPAddress ? 'Yes' : 'No'} status={result.features.hasIPAddress ? 'danger' : 'success'} />
              <FeatureRow label="Special Chars" value={result.features.specialCharCount.toString()} status={result.features.specialCharCount > 5 ? 'warning' : 'neutral'} />
            </div>
          </div>

          {/* AI Analysis Section */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-col">
            <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-indigo-400" /> AI Security Consultant
            </h3>
            <div className="flex-1 bg-slate-950 rounded-lg p-4 text-sm text-slate-300 font-mono overflow-y-auto max-h-60 border border-slate-800">
              {aiLoading ? (
                <div className="flex items-center justify-center h-full text-slate-500 animate-pulse">
                  Analyzing security vectors...
                </div>
              ) : aiAnalysis ? (
                <div className="prose prose-invert prose-sm max-w-none">
                  {/* Basic markdown rendering since we can't use a library */}
                  {aiAnalysis.split('\n').map((line, i) => (
                    <p key={i} className={line.startsWith('-') || line.match(/^\d\./) ? 'ml-4' : ''}>{line}</p>
                  ))}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center h-full text-slate-500 gap-3">
                  <p>Get a detailed breakdown powered by Gemini 2.5.</p>
                  <button 
                    onClick={handleGeminiAnalysis}
                    className="bg-indigo-600/20 hover:bg-indigo-600/30 text-indigo-400 border border-indigo-600/50 px-4 py-2 rounded-lg text-xs font-bold transition-all"
                  >
                    ASK AI ASSISTANT
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const FeatureRow: React.FC<{ label: string; value: string; status: 'success' | 'warning' | 'danger' | 'neutral' }> = ({ label, value, status }) => {
  const getColor = () => {
    switch (status) {
      case 'success': return 'text-emerald-400';
      case 'warning': return 'text-yellow-400';
      case 'danger': return 'text-rose-400';
      default: return 'text-slate-400';
    }
  };
  const getIcon = () => {
    switch (status) {
      case 'success': return <CheckCircle className="w-4 h-4 text-emerald-400" />;
      case 'warning': return <AlertTriangle className="w-4 h-4 text-yellow-400" />;
      case 'danger': return <ShieldAlert className="w-4 h-4 text-rose-400" />;
      default: return null;
    }
  };

  return (
    <div className="flex justify-between items-center p-2 rounded hover:bg-slate-800/50 transition-colors">
      <span className="text-slate-400 text-sm">{label}</span>
      <div className="flex items-center gap-2">
        <span className={`font-mono text-sm ${getColor()}`}>{value}</span>
        {getIcon()}
      </div>
    </div>
  );
};