import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { MOCK_MODEL_METRICS, FEATURE_IMPORTANCE_DATA, MOCK_DATASET } from '../constants';
import { BarChart as BarIcon, PieChart as PieIcon, Database } from 'lucide-react';

const COLORS = ['#6366f1', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];

export const MetricsDashboard: React.FC = () => {
  const confusionData = [
    { name: 'Predicted Legitimate', Legitimate: MOCK_MODEL_METRICS.confusionMatrix.tn, Phishing: MOCK_MODEL_METRICS.confusionMatrix.fn },
    { name: 'Predicted Phishing', Legitimate: MOCK_MODEL_METRICS.confusionMatrix.fp, Phishing: MOCK_MODEL_METRICS.confusionMatrix.tp },
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Top Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard label="Accuracy" value={`${(MOCK_MODEL_METRICS.accuracy * 100).toFixed(1)}%`} color="text-indigo-400" />
        <StatCard label="Precision" value={`${(MOCK_MODEL_METRICS.precision * 100).toFixed(1)}%`} color="text-emerald-400" />
        <StatCard label="Recall" value={`${(MOCK_MODEL_METRICS.recall * 100).toFixed(1)}%`} color="text-blue-400" />
        <StatCard label="F1 Score" value={`${(MOCK_MODEL_METRICS.f1Score * 100).toFixed(1)}%`} color="text-purple-400" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Confusion Matrix Visualization */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
          <h3 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
            <BarIcon className="w-5 h-5 text-indigo-400" /> Confusion Matrix
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={confusionData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis type="number" stroke="#94a3b8" />
                <YAxis dataKey="name" type="category" width={120} stroke="#94a3b8" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', color: '#f1f5f9' }}
                  itemStyle={{ color: '#e2e8f0' }}
                />
                <Bar dataKey="Legitimate" stackId="a" fill="#10b981" />
                <Bar dataKey="Phishing" stackId="a" fill="#ef4444" />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-center gap-6 mt-4 text-xs text-slate-400">
            <div className="flex items-center gap-2"><div className="w-3 h-3 bg-emerald-500 rounded"></div> Actual Legitimate</div>
            <div className="flex items-center gap-2"><div className="w-3 h-3 bg-red-500 rounded"></div> Actual Phishing</div>
          </div>
        </div>

        {/* Feature Importance */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
          <h3 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
            <PieIcon className="w-5 h-5 text-indigo-400" /> Feature Importance
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={FEATURE_IMPORTANCE_DATA}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                >
                  {FEATURE_IMPORTANCE_DATA.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                   contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', color: '#f1f5f9' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Dataset Preview */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 overflow-hidden">
         <h3 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
            <Database className="w-5 h-5 text-indigo-400" /> Training Dataset Sample
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left text-slate-400">
              <thead className="text-xs text-slate-200 uppercase bg-slate-800">
                <tr>
                  <th className="px-6 py-3">ID</th>
                  <th className="px-6 py-3">URL</th>
                  <th className="px-6 py-3">Length</th>
                  <th className="px-6 py-3">HTTPS</th>
                  <th className="px-6 py-3">Label</th>
                </tr>
              </thead>
              <tbody>
                {MOCK_DATASET.map((item) => (
                  <tr key={item.id} className="border-b border-slate-800 hover:bg-slate-800/50">
                    <td className="px-6 py-4">{item.id}</td>
                    <td className="px-6 py-4 font-mono text-slate-300 truncate max-w-xs" title={item.url}>{item.url}</td>
                    <td className="px-6 py-4">{item.features.urlLength}</td>
                    <td className="px-6 py-4">{item.features.hasHTTPS ? 'Yes' : 'No'}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded text-xs font-bold ${item.label === 'Phishing' ? 'bg-rose-500/20 text-rose-400' : 'bg-emerald-500/20 text-emerald-400'}`}>
                        {item.label}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
      </div>
    </div>
  );
};

const StatCard: React.FC<{ label: string; value: string; color: string }> = ({ label, value, color }) => (
  <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl">
    <div className="text-slate-500 text-xs font-mono mb-1 uppercase">{label}</div>
    <div className={`text-2xl font-bold ${color}`}>{value}</div>
  </div>
);