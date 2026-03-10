import React, { useState } from 'react';
import { generateReverseModeReport, ReverseModeResult } from './genaiService';
import { Map, Code, MessageSquare, Loader2, ArrowRight } from 'lucide-react';

export function ReverseMode() {
  const [jobTitle, setJobTitle] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ReverseModeResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleTarget = async () => {
    if (!jobTitle.trim()) return;
    setLoading(true);
    setError(null);
    try {
      const res = await generateReverseModeReport(jobTitle);
      setResult(res);
    } catch (err: any) {
      setError(err.message || 'Failed to generate roadmap');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
        <h2 className="text-xl font-semibold text-slate-800 mb-4">Target a Job</h2>
        <div className="flex gap-4">
          <input
            type="text"
            value={jobTitle}
            onChange={(e) => setJobTitle(e.target.value)}
            placeholder="e.g., AI Ethicist, Full Stack Developer"
            className="flex-1 px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all"
            onKeyDown={(e) => e.key === 'Enter' && handleTarget()}
          />
          <button
            onClick={handleTarget}
            disabled={loading || !jobTitle.trim()}
            className="px-6 py-3 bg-emerald-600 text-white font-medium rounded-xl hover:bg-emerald-700 focus:ring-4 focus:ring-emerald-500/20 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center gap-2"
          >
            {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <ArrowRight className="w-5 h-5" />}
            Target
          </button>
        </div>
        {error && <p className="text-red-500 mt-4 text-sm">{error}</p>}
      </div>

      {result && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
          {/* Learning Roadmap */}
          <div className="lg:col-span-1 bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-blue-100 text-blue-600 rounded-lg">
                <Map className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-semibold text-slate-800">Learning Roadmap</h3>
            </div>
            <div className="space-y-4 relative before:absolute before:inset-0 before:ml-2 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-300 before:to-transparent">
              {result.learning_roadmap.map((step, idx) => (
                <div key={idx} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                  <div className="flex items-center justify-center w-5 h-5 rounded-full border-2 border-white bg-blue-500 text-slate-500 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10" />
                  <div className="w-[calc(100%-2rem)] md:w-[calc(50%-1.5rem)] bg-slate-50 p-4 rounded-xl border border-slate-100 shadow-sm">
                    <p className="text-sm text-slate-700 font-medium">{step}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2 space-y-8">
            {/* Key Projects */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-emerald-100 text-emerald-600 rounded-lg">
                  <Code className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-semibold text-slate-800">Key Projects</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {result.key_projects.map((project, idx) => (
                  <div key={idx} className="bg-slate-50 p-5 rounded-xl border border-slate-200">
                    <h4 className="font-semibold text-slate-800 mb-2">{project.title}</h4>
                    <p className="text-sm text-slate-600 leading-relaxed">{project.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Interview Prep */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-purple-100 text-purple-600 rounded-lg">
                  <MessageSquare className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-semibold text-slate-800">Interview Prep</h3>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h4 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4">Interview Rounds</h4>
                  <ul className="space-y-3">
                    {result.interview_prep.rounds.map((round, idx) => (
                      <li key={idx} className="flex items-center gap-3 text-slate-700 bg-slate-50 p-3 rounded-lg border border-slate-100">
                        <span className="flex items-center justify-center w-6 h-6 rounded-full bg-purple-100 text-purple-700 text-xs font-bold shrink-0">
                          {idx + 1}
                        </span>
                        <span className="text-sm font-medium">{round}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4">Key Questions</h4>
                  <ul className="space-y-3">
                    {result.interview_prep.questions.map((question, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-slate-600 text-sm bg-purple-50/50 p-4 rounded-xl border border-purple-100/50">
                        <span className="text-purple-500 mt-0.5">Q:</span>
                        <span className="leading-relaxed">{question}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
