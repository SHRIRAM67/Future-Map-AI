import React, { useState } from 'react';
import { amplifyExperience, ExperienceResult } from './genaiService';
import { Sparkles, Loader2, Copy, Check, Briefcase, Code, Users, ArrowRight } from 'lucide-react';

export function ExperienceMode() {
  const [achievement, setAchievement] = useState('');
  const [targetRole, setTargetRole] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ExperienceResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [copiedIndex, setCopiedIndex] = useState<string | null>(null);

  const handleAmplify = async () => {
    if (!achievement.trim() || !targetRole.trim()) return;
    setLoading(true);
    setError(null);
    try {
      const res = await amplifyExperience(achievement, targetRole);
      setResult(res);
    } catch (err: any) {
      setError(err.message || 'Failed to amplify experience');
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(id);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <div className="space-y-8">
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
        <h2 className="text-xl font-semibold text-slate-800 mb-4">The Experience Amplifier</h2>
        <p className="text-sm text-slate-500 mb-6">Turn casual achievements into professional resume bullet points.</p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">Casual Achievement</label>
            <input
              type="text"
              value={achievement}
              onChange={(e) => setAchievement(e.target.value)}
              placeholder="e.g., Captain of School Football Team"
              className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-rose-500 focus:border-rose-500 outline-none transition-all"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">Target Role</label>
            <input
              type="text"
              value={targetRole}
              onChange={(e) => setTargetRole(e.target.value)}
              placeholder="e.g., Project Manager, Data Analyst"
              className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-rose-500 focus:border-rose-500 outline-none transition-all"
              onKeyDown={(e) => e.key === 'Enter' && handleAmplify()}
            />
          </div>
        </div>
        
        <div className="flex justify-end">
          <button
            onClick={handleAmplify}
            disabled={loading || !achievement.trim() || !targetRole.trim()}
            className="px-6 py-3 bg-rose-600 text-white font-medium rounded-xl hover:bg-rose-700 focus:ring-4 focus:ring-rose-500/20 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center gap-2"
          >
            {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Sparkles className="w-5 h-5" />}
            Amplify Experience
          </button>
        </div>
        {error && <p className="text-red-500 mt-4 text-sm text-right">{error}</p>}
      </div>

      {result && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
          
          {/* Left Column: Original */}
          <div className="lg:col-span-4 space-y-4">
            <div className="bg-slate-100 p-6 rounded-2xl border border-slate-200 h-full">
              <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4">Original Input</h3>
              <p className="text-slate-700 font-medium text-lg leading-relaxed italic">
                "{result.original_achievement}"
              </p>
              <div className="mt-8 flex items-center justify-center text-slate-400">
                <ArrowRight className="w-8 h-8 hidden lg:block" />
              </div>
            </div>
          </div>

          {/* Right Column: Rewrites */}
          <div className="lg:col-span-8 space-y-4">
            
            {/* Management Focus */}
            <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-200 relative group hover:border-rose-300 transition-colors">
              <div className="flex items-start justify-between gap-4">
                <div className="flex gap-3">
                  <div className="p-2 bg-blue-50 text-blue-600 rounded-lg shrink-0 h-fit">
                    <Briefcase className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-slate-800 mb-1">Management Focus</h4>
                    <p className="text-xs text-slate-500 mb-3">Leadership, delegation, results</p>
                    <p className="text-slate-700 leading-relaxed">{result.rewrite_management}</p>
                  </div>
                </div>
                <button
                  onClick={() => handleCopy(result.rewrite_management, 'management')}
                  className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors shrink-0"
                  title="Copy to clipboard"
                >
                  {copiedIndex === 'management' ? <Check className="w-5 h-5 text-emerald-500" /> : <Copy className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {/* Technical Focus */}
            <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-200 relative group hover:border-rose-300 transition-colors">
              <div className="flex items-start justify-between gap-4">
                <div className="flex gap-3">
                  <div className="p-2 bg-emerald-50 text-emerald-600 rounded-lg shrink-0 h-fit">
                    <Code className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-slate-800 mb-1">Technical Focus</h4>
                    <p className="text-xs text-slate-500 mb-3">Systems, analysis, efficiency</p>
                    <p className="text-slate-700 leading-relaxed">{result.rewrite_technical}</p>
                  </div>
                </div>
                <button
                  onClick={() => handleCopy(result.rewrite_technical, 'technical')}
                  className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors shrink-0"
                  title="Copy to clipboard"
                >
                  {copiedIndex === 'technical' ? <Check className="w-5 h-5 text-emerald-500" /> : <Copy className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {/* General Focus */}
            <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-200 relative group hover:border-rose-300 transition-colors">
              <div className="flex items-start justify-between gap-4">
                <div className="flex gap-3">
                  <div className="p-2 bg-amber-50 text-amber-600 rounded-lg shrink-0 h-fit">
                    <Users className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-slate-800 mb-1">General Focus</h4>
                    <p className="text-xs text-slate-500 mb-3">Communication, teamwork, adaptability</p>
                    <p className="text-slate-700 leading-relaxed">{result.rewrite_general}</p>
                  </div>
                </div>
                <button
                  onClick={() => handleCopy(result.rewrite_general, 'general')}
                  className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors shrink-0"
                  title="Copy to clipboard"
                >
                  {copiedIndex === 'general' ? <Check className="w-5 h-5 text-emerald-500" /> : <Copy className="w-5 h-5" />}
                </button>
              </div>
            </div>

          </div>
        </div>
      )}
    </div>
  );
}
