import React, { useState } from 'react';
import { generateSmartFlashcard, SmartFlashcardResult } from './genaiService';
import { BookOpen, Lightbulb, Briefcase, Quote, ChevronRight, CheckCircle, XCircle, Loader2, Target } from 'lucide-react';

const DEPARTMENTS = [
  "Computer Science",
  "Mechanical Engineering",
  "Civil Engineering",
  "Electrical Engineering",
  "Bio-Tech",
  "Information Technology",
  "Aerospace Engineering"
];

export function SmartFlashcardMode() {
  const [department, setDepartment] = useState(DEPARTMENTS[0]);
  const [currentCard, setCurrentCard] = useState<SmartFlashcardResult | null>(null);
  const [isFlipped, setIsFlipped] = useState(false);
  const [seenTerms, setSeenTerms] = useState<string[]>([]);
  const [masteryScore, setMasteryScore] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchNextCard = async () => {
    setIsLoading(true);
    setError(null);
    setIsFlipped(false);
    try {
      const result = await generateSmartFlashcard(department, seenTerms);
      setCurrentCard(result);
      setSeenTerms(prev => [...prev, result.term]);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to generate flashcard");
    } finally {
      setIsLoading(false);
    }
  };

  const handleGotIt = () => {
    setMasteryScore(prev => prev + 1);
    fetchNextCard();
  };

  const handleNeedPractice = () => {
    fetchNextCard();
  };

  return (
    <div className="space-y-8 max-w-3xl mx-auto">
      <div className="text-center space-y-4 mb-8">
        <div className="inline-flex items-center justify-center p-3 bg-blue-100 text-blue-600 rounded-2xl mb-2">
          <BookOpen className="w-8 h-8" />
        </div>
        <h2 className="text-3xl font-bold text-slate-800">The Smart Flashcard</h2>
        <p className="text-slate-500 text-lg">Active Recall & Relevance Engine</p>
      </div>

      {/* Controls */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex flex-col sm:flex-row gap-4 items-center justify-between">
        <div className="w-full sm:w-auto flex-1">
          <label className="block text-sm font-medium text-slate-700 mb-2">Your Department</label>
          <select
            value={department}
            onChange={(e) => {
              setDepartment(e.target.value);
              setCurrentCard(null); // Reset on department change
            }}
            className="w-full bg-slate-50 border border-slate-300 text-slate-900 text-sm rounded-xl focus:ring-blue-500 focus:border-blue-500 block p-3"
          >
            {DEPARTMENTS.map(dept => (
              <option key={dept} value={dept}>{dept}</option>
            ))}
          </select>
        </div>
        
        <div className="flex items-center gap-4 w-full sm:w-auto">
          <div className="bg-emerald-50 border border-emerald-200 px-4 py-3 rounded-xl flex items-center gap-3 w-full sm:w-auto justify-center">
            <Target className="w-5 h-5 text-emerald-600" />
            <div>
              <div className="text-xs text-emerald-600 font-bold uppercase tracking-wider">Mastery Score</div>
              <div className="text-xl font-black text-emerald-700 leading-none">{masteryScore}</div>
            </div>
          </div>
          
          {!currentCard && (
            <button
              onClick={fetchNextCard}
              disabled={isLoading}
              className="w-full sm:w-auto px-6 py-3 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : "Start Learning"}
            </button>
          )}
        </div>
      </div>

      {error && (
        <div className="p-4 bg-red-50 text-red-700 rounded-xl border border-red-200 text-sm">
          {error}
        </div>
      )}

      {/* Flashcard Area */}
      {currentCard && (
        <div className="relative bg-white rounded-3xl shadow-xl border border-slate-200 overflow-hidden transition-all duration-500">
          {/* Header Ribbon */}
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 px-8 py-4 text-white flex justify-between items-center">
            <span className="bg-white/20 px-3 py-1 rounded-full text-xs font-bold tracking-wider uppercase backdrop-blur-sm">
              {department} Term
            </span>
          </div>

          <div className="p-8 space-y-8 min-h-[300px] flex flex-col justify-center">
            {isLoading ? (
              <div className="flex flex-col items-center justify-center text-slate-400 space-y-4">
                <Loader2 className="w-12 h-12 animate-spin text-blue-500" />
                <p className="font-medium">Generating relevant term...</p>
              </div>
            ) : (
              <>
                {/* Term */}
                <div className="text-center space-y-4">
                  <h3 className="text-4xl font-extrabold text-slate-900 tracking-tight">
                    {currentCard.term}
                  </h3>
                  
                  {!isFlipped ? (
                    <div className="pt-8">
                      <button
                        onClick={() => setIsFlipped(true)}
                        className="px-8 py-4 bg-slate-900 text-white font-bold rounded-2xl hover:bg-slate-800 transition-all shadow-lg hover:shadow-xl hover:-translate-y-1 flex items-center gap-2 mx-auto"
                      >
                        Show Answer
                        <ChevronRight className="w-5 h-5" />
                      </button>
                    </div>
                  ) : (
                    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 space-y-8 pt-4">
                      <div className="bg-blue-50 text-blue-800 p-4 rounded-xl border border-blue-100 inline-block text-sm font-medium">
                        <span className="font-bold uppercase tracking-wider text-blue-600 mr-2">Relevance:</span>
                        {currentCard.relevance_note}
                      </div>
                      
                      <p className="text-xl text-slate-600 leading-relaxed max-w-2xl mx-auto font-medium">
                        {currentCard.definition_simple}
                      </p>

                      <div className="w-16 h-1 bg-slate-100 rounded-full mx-auto my-8"></div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
                        <div className="bg-amber-50 rounded-2xl p-6 border border-amber-100 relative overflow-hidden group">
                          <div className="absolute -right-4 -top-4 opacity-5 group-hover:opacity-10 transition-opacity">
                            <Lightbulb className="w-32 h-32 text-amber-600" />
                          </div>
                          <div className="relative z-10">
                            <div className="flex items-center gap-2 mb-3 text-amber-700">
                              <Quote className="w-5 h-5" />
                              <h4 className="font-bold uppercase tracking-wider text-sm">The Analogy</h4>
                            </div>
                            <p className="text-amber-900 leading-relaxed">
                              {currentCard.analogy}
                            </p>
                          </div>
                        </div>

                        <div className="bg-emerald-50 rounded-2xl p-6 border border-emerald-100 relative overflow-hidden group">
                          <div className="absolute -right-4 -top-4 opacity-5 group-hover:opacity-10 transition-opacity">
                            <Briefcase className="w-32 h-32 text-emerald-600" />
                          </div>
                          <div className="relative z-10">
                            <div className="flex items-center gap-2 mb-3 text-emerald-700">
                              <Briefcase className="w-5 h-5" />
                              <h4 className="font-bold uppercase tracking-wider text-sm">Career Impact</h4>
                            </div>
                            <p className="text-emerald-900 leading-relaxed">
                              {currentCard.career_why}
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Action Buttons */}
                      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-6 border-t border-slate-100">
                        <button
                          onClick={handleNeedPractice}
                          className="flex items-center justify-center gap-2 px-6 py-3 bg-white border-2 border-slate-200 text-slate-600 font-bold rounded-xl hover:bg-slate-50 hover:border-slate-300 transition-colors w-full sm:w-auto"
                        >
                          <XCircle className="w-5 h-5 text-slate-400" />
                          Need Practice
                        </button>
                        <button
                          onClick={handleGotIt}
                          className="flex items-center justify-center gap-2 px-6 py-3 bg-emerald-600 text-white font-bold rounded-xl hover:bg-emerald-700 transition-colors shadow-md hover:shadow-lg w-full sm:w-auto"
                        >
                          <CheckCircle className="w-5 h-5" />
                          Got It! (+1)
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
