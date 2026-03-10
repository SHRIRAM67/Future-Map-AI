import React, { useState } from 'react';
import { generateForwardModeReport, ForwardModeResult } from './genaiService';
import { Briefcase, Lightbulb, ArrowRight, Loader2 } from 'lucide-react';

export function ForwardMode() {
  const [department, setDepartment] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ForwardModeResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleExplore = async () => {
    if (!department.trim()) return;
    setLoading(true);
    setError(null);
    try {
      const res = await generateForwardModeReport(department);
      setResult(res);
    } catch (err: any) {
      setError(err.message || 'Failed to generate report');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
        <h2 className="text-xl font-semibold text-slate-800 mb-4">Explore My Department</h2>
        <div className="flex gap-4">
          <input
            type="text"
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
            placeholder="e.g., Mechanical Engineering, AI & Data Science"
            className="flex-1 px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
            onKeyDown={(e) => e.key === 'Enter' && handleExplore()}
          />
          <button
            onClick={handleExplore}
            disabled={loading || !department.trim()}
            className="px-6 py-3 bg-indigo-600 text-white font-medium rounded-xl hover:bg-indigo-700 focus:ring-4 focus:ring-indigo-500/20 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center gap-2"
          >
            {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <ArrowRight className="w-5 h-5" />}
            Explore
          </button>
        </div>
        {error && <p className="text-red-500 mt-4 text-sm">{error}</p>}
      </div>

      {result && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
          {/* Core Roles & Talents */}
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-indigo-100 text-indigo-600 rounded-lg">
                  <Briefcase className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-semibold text-slate-800">Core Roles</h3>
              </div>
              <ul className="space-y-3">
                {result.core_roles.map((role, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-slate-600">
                    <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 mt-2 shrink-0" />
                    <span>{role}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-emerald-100 text-emerald-600 rounded-lg">
                  <Lightbulb className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-semibold text-slate-800">Required Talents</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {result.required_talents.map((talent, idx) => (
                  <span key={idx} className="px-3 py-1.5 bg-slate-100 text-slate-700 rounded-lg text-sm font-medium">
                    {talent}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Cross-Job Roles */}
          <div className="bg-gradient-to-br from-indigo-50 to-violet-50 p-6 rounded-2xl shadow-sm border border-indigo-100 h-full">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-indigo-600 text-white rounded-lg">
                <ArrowRight className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-slate-800">Cross-Industry Opportunities</h3>
                <p className="text-sm text-slate-500">Where your transferable skills shine</p>
              </div>
            </div>
            <div className="space-y-6">
              {result.cross_job_roles.map((item, idx) => (
                <div key={idx} className="bg-white p-5 rounded-xl shadow-sm border border-indigo-100/50">
                  <h4 className="font-semibold text-indigo-900 mb-2">{item.role}</h4>
                  <p className="text-slate-600 text-sm leading-relaxed">{item.explanation}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
