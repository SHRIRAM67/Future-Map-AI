import React, { useState, useEffect } from 'react';
import { generateTimelineReport, TimelineResult } from './genaiService';
import { CalendarDays, Loader2, ArrowRight, ChevronDown, ChevronUp, CheckCircle2, Circle } from 'lucide-react';

const DEFAULT_ROADMAP: TimelineResult = {
  semesters: [
    {
      semester_name: "Semester 1 (Foundation)",
      tasks: [
        "Learn basic programming concepts (variables, loops, functions)",
        "Understand core mathematics (Calculus, Linear Algebra)",
        "Join a technical club or student organization"
      ]
    },
    {
      semester_name: "Semester 2 (Foundation)",
      tasks: [
        "Master Object-Oriented Programming (OOP)",
        "Start learning Data Structures (Arrays, Linked Lists, Stacks)",
        "Build a simple command-line project"
      ]
    },
    {
      semester_name: "Semester 3 (Tools & Basics)",
      tasks: [
        "Deep dive into Algorithms (Sorting, Searching)",
        "Learn version control with Git and GitHub",
        "Explore basic web development (HTML, CSS, JS)"
      ]
    },
    {
      semester_name: "Semester 4 (Tools & Basics)",
      tasks: [
        "Learn Database Management Systems (SQL)",
        "Build a full-stack web application",
        "Start participating in hackathons"
      ]
    },
    {
      semester_name: "Semester 5 (Advanced Projects)",
      tasks: [
        "Explore advanced topics (Machine Learning, Cloud Computing)",
        "Contribute to an open-source project",
        "Prepare a professional resume and LinkedIn profile"
      ]
    },
    {
      semester_name: "Semester 6 (Advanced Projects)",
      tasks: [
        "Secure a summer internship",
        "Build a complex, domain-specific project",
        "Practice mock interviews and coding challenges"
      ]
    },
    {
      semester_name: "Semester 7 (Placement Prep)",
      tasks: [
        "Intensive LeetCode/Competitive Programming practice",
        "Review System Design concepts",
        "Apply for full-time roles and attend career fairs"
      ]
    },
    {
      semester_name: "Semester 8 (Placement Prep)",
      tasks: [
        "Complete final year project",
        "Negotiate job offers",
        "Prepare for transition to full-time employment"
      ]
    }
  ]
};

export function TimelineMode() {
  const [jobTitle, setJobTitle] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<TimelineResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [expandedSemesters, setExpandedSemesters] = useState<Set<number>>(new Set([0, 1]));
  
  // Track checked tasks. Key: "semesterIndex-taskIndex"
  const [checkedTasks, setCheckedTasks] = useState<Set<string>>(new Set());

  const handleGenerate = async () => {
    if (!jobTitle.trim()) return;
    setLoading(true);
    setError(null);
    setCheckedTasks(new Set()); // Reset progress
    try {
      const res = await generateTimelineReport(jobTitle);
      setResult(res);
      setExpandedSemesters(new Set([0, 1]));
    } catch (err: any) {
      setError(`Failed to generate timeline: ${err.message || 'Unknown error'}. Loading default roadmap.`);
      setResult(DEFAULT_ROADMAP);
      setExpandedSemesters(new Set([0, 1]));
    } finally {
      setLoading(false);
    }
  };

  const toggleSemester = (index: number) => {
    const newExpanded = new Set(expandedSemesters);
    if (newExpanded.has(index)) {
      newExpanded.delete(index);
    } else {
      newExpanded.add(index);
    }
    setExpandedSemesters(newExpanded);
  };

  const toggleTask = (semesterIndex: number, taskIndex: number) => {
    const key = `${semesterIndex}-${taskIndex}`;
    const newChecked = new Set(checkedTasks);
    if (newChecked.has(key)) {
      newChecked.delete(key);
    } else {
      newChecked.add(key);
    }
    setCheckedTasks(newChecked);
  };

  // Calculate progress
  let totalTasks = 0;
  if (result) {
    result.semesters.forEach(sem => {
      totalTasks += sem.tasks.length;
    });
  }
  const progressPercentage = totalTasks === 0 ? 0 : Math.round((checkedTasks.size / totalTasks) * 100);

  return (
    <div className="space-y-8">
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
        <h2 className="text-xl font-semibold text-slate-800 mb-4">4-Year Strategic Roadmap</h2>
        <div className="flex gap-4">
          <input
            type="text"
            value={jobTitle}
            onChange={(e) => setJobTitle(e.target.value)}
            placeholder="e.g., Data Scientist, Product Manager"
            className="flex-1 px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition-all"
            onKeyDown={(e) => e.key === 'Enter' && handleGenerate()}
          />
          <button
            onClick={handleGenerate}
            disabled={loading || !jobTitle.trim()}
            className="px-6 py-3 bg-amber-600 text-white font-medium rounded-xl hover:bg-amber-700 focus:ring-4 focus:ring-amber-500/20 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center gap-2"
          >
            {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <ArrowRight className="w-5 h-5" />}
            Generate Plan
          </button>
        </div>
        {error && (
          <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm flex items-start gap-3">
            <div className="mt-0.5">⚠️</div>
            <div>
              <p className="font-semibold">API Error</p>
              <p>{error}</p>
            </div>
          </div>
        )}
      </div>

      {result && (
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-amber-100 text-amber-600 rounded-lg">
                <CalendarDays className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-slate-800">Semester-by-Semester Plan</h3>
                <p className="text-sm text-slate-500">Your 4-year roadmap to becoming a {jobTitle || 'Professional'}</p>
              </div>
            </div>
            
            {/* Progress Bar */}
            <div className="w-48 text-right">
              <div className="flex justify-between text-sm font-medium text-slate-600 mb-1">
                <span>Progress</span>
                <span>{progressPercentage}%</span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
                <div 
                  className="bg-amber-500 h-2.5 rounded-full transition-all duration-500 ease-out" 
                  style={{ width: `${progressPercentage}%` }}
                ></div>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            {result.semesters.map((semester, idx) => {
              const isExpanded = expandedSemesters.has(idx);
              
              // Calculate semester progress
              const semTasks = semester.tasks.length;
              const semChecked = semester.tasks.filter((_, tIdx) => checkedTasks.has(`${idx}-${tIdx}`)).length;
              const semCompleted = semTasks > 0 && semChecked === semTasks;

              return (
                <div key={idx} className="border border-slate-200 rounded-xl overflow-hidden transition-all duration-200">
                  <button
                    onClick={() => toggleSemester(idx)}
                    className="w-full flex items-center justify-between p-4 bg-slate-50 hover:bg-slate-100 transition-colors text-left"
                  >
                    <div className="flex items-center gap-3">
                      {semCompleted ? (
                        <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                      ) : (
                        <div className="w-5 h-5 rounded-full border-2 border-slate-300 flex items-center justify-center">
                          <span className="text-[10px] font-bold text-slate-400">{semChecked}/{semTasks}</span>
                        </div>
                      )}
                      <span className={`font-semibold ${semCompleted ? 'text-slate-500 line-through' : 'text-slate-800'}`}>
                        {semester.semester_name}
                      </span>
                    </div>
                    {isExpanded ? (
                      <ChevronUp className="w-5 h-5 text-slate-500" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-slate-500" />
                    )}
                  </button>
                  
                  {isExpanded && (
                    <div className="p-5 bg-white border-t border-slate-200">
                      <ul className="space-y-3">
                        {semester.tasks.map((task, taskIdx) => {
                          const isChecked = checkedTasks.has(`${idx}-${taskIdx}`);
                          return (
                            <li 
                              key={taskIdx} 
                              className="flex items-start gap-3 cursor-pointer group"
                              onClick={() => toggleTask(idx, taskIdx)}
                            >
                              <button className="mt-0.5 shrink-0 focus:outline-none">
                                {isChecked ? (
                                  <CheckCircle2 className="w-5 h-5 text-amber-500" />
                                ) : (
                                  <Circle className="w-5 h-5 text-slate-300 group-hover:text-amber-400 transition-colors" />
                                )}
                              </button>
                              <span className={`leading-relaxed transition-colors ${isChecked ? 'text-slate-400 line-through' : 'text-slate-700'}`}>
                                {task}
                              </span>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
