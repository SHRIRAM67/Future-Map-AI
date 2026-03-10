import React, { useState } from 'react';
import { diagnoseCode, CodeMedicResult } from './genaiService';
import { AlertTriangle, Loader2, Copy, CheckCircle2, Terminal, ShieldAlert } from 'lucide-react';

export function CodeMedicMode() {
  const [language, setLanguage] = useState('Python');
  const [codeSnippet, setCodeSnippet] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<CodeMedicResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const languages = ['Python', 'C++', 'Java', 'JavaScript'];

  const handleDiagnose = async () => {
    if (!codeSnippet.trim()) return;
    setLoading(true);
    setError(null);
    setResult(null);
    setCopied(false);
    
    try {
      const res = await diagnoseCode(language, codeSnippet, errorMessage);
      setResult(res);
    } catch (err: any) {
      setError(err.message || 'Failed to diagnose code');
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    if (result?.corrected_code) {
      navigator.clipboard.writeText(result.corrected_code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="space-y-8">
      <div className="bg-white p-6 rounded-2xl shadow-sm border-2 border-red-100 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-red-50 rounded-bl-full -z-10"></div>
        
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-red-100 text-red-600 rounded-xl">
            <ShieldAlert className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-800">The Code Medic</h2>
            <p className="text-sm font-medium text-red-500 uppercase tracking-wider">Emergency Debugging Module</p>
          </div>
        </div>

        <div className="space-y-5">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Language</label>
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="w-full md:w-64 px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none bg-white font-medium"
            >
              {languages.map(lang => (
                <option key={lang} value={lang}>{lang}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Broken Code Snippet</label>
            <textarea
              value={codeSnippet}
              onChange={(e) => setCodeSnippet(e.target.value)}
              placeholder="Paste your broken code here..."
              className="w-full h-48 px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none font-mono text-sm resize-none bg-slate-50"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Error Message (Optional)</label>
            <textarea
              value={errorMessage}
              onChange={(e) => setErrorMessage(e.target.value)}
              placeholder="Paste the terminal error output here..."
              className="w-full h-24 px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none font-mono text-sm resize-none bg-slate-50 text-red-600"
            />
          </div>

          <button
            onClick={handleDiagnose}
            disabled={loading || !codeSnippet.trim()}
            className="w-full py-4 bg-red-600 text-white font-bold rounded-xl hover:bg-red-700 focus:ring-4 focus:ring-red-500/30 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2 text-lg shadow-lg shadow-red-600/20"
          >
            {loading ? (
              <>
                <Loader2 className="w-6 h-6 animate-spin" />
                Diagnosing...
              </>
            ) : (
              <>
                <AlertTriangle className="w-6 h-6" />
                PANIC BUTTON: FIX MY CODE
              </>
            )}
          </button>
        </div>
        
        {error && (
          <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5" />
            <p>{error}</p>
          </div>
        )}
      </div>

      {result && (
        <div className="bg-slate-900 p-6 rounded-2xl shadow-xl border border-slate-800 animate-in fade-in slide-in-from-bottom-4 duration-500 text-slate-300">
          <div className="flex items-center justify-between mb-6 border-b border-slate-800 pb-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-emerald-500/20 text-emerald-400 rounded-lg">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-white">Status: {result.status}</h3>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700/50">
              <h4 className="text-sm font-bold text-red-400 uppercase tracking-wider mb-2 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4" /> Diagnosis
              </h4>
              <p className="text-slate-200 leading-relaxed">{result.diagnosis}</p>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <h4 className="text-sm font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-2">
                  <Terminal className="w-4 h-4" /> Corrected Code
                </h4>
                <button
                  onClick={handleCopy}
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold rounded-lg transition-colors border border-slate-700"
                >
                  {copied ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  {copied ? 'Copied!' : 'Copy Code'}
                </button>
              </div>
              <div className="bg-[#0d1117] rounded-xl border border-slate-800 overflow-hidden">
                <pre className="p-4 overflow-x-auto text-sm font-mono text-slate-300">
                  <code>{result.corrected_code}</code>
                </pre>
              </div>
            </div>

            <div className="bg-indigo-500/10 p-4 rounded-xl border border-indigo-500/20">
              <h4 className="text-sm font-bold text-indigo-400 uppercase tracking-wider mb-2">The Lesson</h4>
              <p className="text-indigo-100 font-medium">{result.the_lesson}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
