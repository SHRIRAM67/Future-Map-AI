import React, { useState } from 'react';
import { analyzeCohort, CohortResult } from './genaiService';
import { BarChart as BarChartIcon, Loader2, AlertTriangle, Lightbulb, Users, ArrowRight } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export function CohortMode() {
  const [jobRoles, setJobRoles] = useState('Data Scientist, Web Developer, Civil Engineer, Data Analyst, Web Developer, Product Manager, Machine Learning Engineer, Backend Developer, Frontend Developer, Civil Engineer, Data Scientist');
  const [syllabus, setSyllabus] = useState('Calculus, Linear Algebra, Physics, Chemistry, Basic Programming in C, Data Structures, Algorithms, Database Management Systems, Operating Systems, Computer Networks.');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<CohortResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = async () => {
    if (!jobRoles.trim() || !syllabus.trim()) return;
    setLoading(true);
    setError(null);
    try {
      const res = await analyzeCohort(jobRoles, syllabus);
      setResult(res);
    } catch (err: any) {
      setError(err.message || 'Failed to analyze cohort');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
        <h2 className="text-xl font-semibold text-slate-800 mb-4">Cohort Intelligence</h2>
        <p className="text-sm text-slate-500 mb-6">Analyze class career trends and identify curriculum gaps.</p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">Student Target Roles (comma separated or one per line)</label>
            <textarea
              value={jobRoles}
              onChange={(e) => setJobRoles(e.target.value)}
              placeholder="e.g., Data Scientist, Web Developer..."
              className="w-full h-32 px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none transition-all resize-none"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">Standard Syllabus</label>
            <textarea
              value={syllabus}
              onChange={(e) => setSyllabus(e.target.value)}
              placeholder="Paste the current syllabus topics here..."
              className="w-full h-32 px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none transition-all resize-none"
            />
          </div>
        </div>
        
        <div className="flex justify-end">
          <button
            onClick={handleAnalyze}
            disabled={loading || !jobRoles.trim() || !syllabus.trim()}
            className="px-6 py-3 bg-teal-600 text-white font-medium rounded-xl hover:bg-teal-700 focus:ring-4 focus:ring-teal-500/20 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center gap-2"
          >
            {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <BarChartIcon className="w-5 h-5" />}
            Analyze Batch
          </button>
        </div>
        {error && <p className="text-red-500 mt-4 text-sm text-right">{error}</p>}
      </div>

      {result && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
          
          {/* Visual 1: Bar Chart */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-teal-100 text-teal-600 rounded-lg">
                <Users className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-semibold text-slate-800">Career Interest Distribution</h3>
            </div>
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={result.clusters} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                  <XAxis 
                    dataKey="cluster_name" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fill: '#64748b', fontSize: 12 }} 
                    dy={10}
                  />
                  <YAxis 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fill: '#64748b', fontSize: 12 }} 
                  />
                  <Tooltip 
                    cursor={{ fill: '#f1f5f9' }}
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  />
                  <Bar dataKey="count" fill="#0d9488" radius={[4, 4, 0, 0]} barSize={40} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Visual 2: Gap Report */}
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-orange-100 text-orange-600 rounded-lg">
                  <AlertTriangle className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-semibold text-slate-800">Curriculum Gap Report</h3>
              </div>
              
              <div className="space-y-6">
                <div>
                  <h4 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-2">Top Career Cluster</h4>
                  <div className="inline-flex items-center px-3 py-1.5 bg-teal-50 text-teal-700 rounded-lg font-medium border border-teal-100">
                    {result.gap_report.top_cluster}
                  </div>
                </div>

                <div>
                  <h4 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-3">Missing Skills in Syllabus</h4>
                  <ul className="space-y-2">
                    {result.gap_report.missing_skills.map((skill, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-slate-600">
                        <span className="w-1.5 h-1.5 rounded-full bg-orange-400 shrink-0" />
                        <span>{skill}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-teal-50 to-emerald-50 p-6 rounded-2xl shadow-sm border border-teal-100">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-teal-600 text-white rounded-lg">
                  <Lightbulb className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-semibold text-slate-800">HOD Recommendation</h3>
              </div>
              <p className="text-slate-700 leading-relaxed font-medium">
                {result.gap_report.recommendation}
              </p>
            </div>
          </div>

        </div>
      )}
    </div>
  );
}
