import React, { useState } from 'react';
import { simulateButterflyEffect, ButterflyResult } from './genaiService';
import { GitBranch, Loader2, Zap, TrendingDown, Scale, FlaskConical } from 'lucide-react';

export function ButterflyMode() {
  const [currentPath, setCurrentPath] = useState('Mechanical Engineering, 3rd Year');
  const [butterfly, setButterfly] = useState('I want to switch to Computer Science to focus on AI.');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ButterflyResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSimulate = async () => {
    if (!currentPath.trim() || !butterfly.trim()) return;
    setLoading(true);
    setError(null);
    try {
      const res = await simulateButterflyEffect(currentPath, butterfly);
      setResult(res);
    } catch (err: any) {
      setError(err.message || 'Failed to simulate butterfly effect');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
        <h2 className="text-xl font-semibold text-slate-800 mb-4">The Career Butterfly Effect Simulator</h2>
        <p className="text-sm text-slate-500 mb-6">Simulate the consequences of a major academic or career deviation.</p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">Current Path</label>
            <input
              type="text"
              value={currentPath}
              onChange={(e) => setCurrentPath(e.target.value)}
              placeholder="e.g., Mechanical Engineering, 3rd Year"
              className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-pink-500 focus:border-pink-500 outline-none transition-all"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">The Butterfly (The Change)</label>
            <input
              type="text"
              value={butterfly}
              onChange={(e) => setButterfly(e.target.value)}
              placeholder="e.g., I want to drop out and start a tech company"
              className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-pink-500 focus:border-pink-500 outline-none transition-all"
            />
          </div>
        </div>
        
        <div className="flex justify-end">
          <button
            onClick={handleSimulate}
            disabled={loading || !currentPath.trim() || !butterfly.trim()}
            className="px-6 py-3 bg-pink-600 text-white font-medium rounded-xl hover:bg-pink-700 focus:ring-4 focus:ring-pink-500/20 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center gap-2"
          >
            {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <GitBranch className="w-5 h-5" />}
            Simulate Multiverse
          </button>
        </div>
        {error && <p className="text-red-500 mt-4 text-sm text-right">{error}</p>}
      </div>

      {result && (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Timeline A: The Golden Pivot */}
            <div className="bg-gradient-to-b from-amber-50 to-white p-6 rounded-2xl shadow-sm border border-amber-200 relative overflow-hidden group hover:shadow-md transition-all">
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <Zap className="w-24 h-24 text-amber-600" />
              </div>
              <div className="relative z-10">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-100 text-amber-700 rounded-lg text-xs font-bold uppercase tracking-wider mb-4">
                  <Zap className="w-3.5 h-3.5" />
                  Timeline A: The Golden Pivot
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-3">{result.timeline_A_title}</h3>
                <p className="text-slate-600 leading-relaxed text-sm">
                  {result.timeline_A_story}
                </p>
              </div>
            </div>

            {/* Timeline B: The Crash */}
            <div className="bg-gradient-to-b from-rose-50 to-white p-6 rounded-2xl shadow-sm border border-rose-200 relative overflow-hidden group hover:shadow-md transition-all">
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <TrendingDown className="w-24 h-24 text-rose-600" />
              </div>
              <div className="relative z-10">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-rose-100 text-rose-700 rounded-lg text-xs font-bold uppercase tracking-wider mb-4">
                  <TrendingDown className="w-3.5 h-3.5" />
                  Timeline B: The Crash
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-3">{result.timeline_B_title}</h3>
                <p className="text-slate-600 leading-relaxed text-sm">
                  {result.timeline_B_story}
                </p>
              </div>
            </div>

            {/* Timeline C: The Most Likely */}
            <div className="bg-gradient-to-b from-slate-100 to-white p-6 rounded-2xl shadow-sm border border-slate-200 relative overflow-hidden group hover:shadow-md transition-all">
              <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                <Scale className="w-24 h-24 text-slate-600" />
              </div>
              <div className="relative z-10">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-slate-200 text-slate-700 rounded-lg text-xs font-bold uppercase tracking-wider mb-4">
                  <Scale className="w-3.5 h-3.5" />
                  Timeline C: The Most Likely
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-3">{result.timeline_C_title}</h3>
                <p className="text-slate-600 leading-relaxed text-sm">
                  {result.timeline_C_story}
                </p>
              </div>
            </div>
          </div>

          {/* Scientist Note */}
          <div className="bg-indigo-900 text-white p-6 rounded-2xl shadow-lg relative overflow-hidden">
            <div className="absolute top-0 right-0 p-6 opacity-10">
              <FlaskConical className="w-32 h-32" />
            </div>
            <div className="relative z-10 flex gap-4">
              <div className="p-3 bg-indigo-800/50 rounded-xl h-fit shrink-0">
                <FlaskConical className="w-6 h-6 text-indigo-300" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-indigo-300 uppercase tracking-wider mb-2">Scientist's Note: Risk/Reward Ratio</h4>
                <p className="text-indigo-50 leading-relaxed">
                  {result.scientist_note}
                </p>
              </div>
            </div>
          </div>

        </div>
      )}
    </div>
  );
}
