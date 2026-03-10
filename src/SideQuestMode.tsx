import React, { useState } from 'react';
import { generateSideQuest, SideQuestResult } from './genaiService';
import { Sword, Shield, Trophy, Star, Loader2, CheckCircle, Clock, Target, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';

export function SideQuestMode() {
  const [topic, setTopic] = useState('');
  const [difficulty, setDifficulty] = useState('Medium');
  const [quest, setQuest] = useState<SideQuestResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [totalXp, setTotalXp] = useState(0);
  const [badges, setBadges] = useState<string[]>([]);
  const [isCompleted, setIsCompleted] = useState(false);

  const handleGenerate = async () => {
    if (!topic.trim()) return;
    setIsLoading(true);
    setError(null);
    setIsCompleted(false);
    try {
      const result = await generateSideQuest(topic, difficulty);
      setQuest(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to generate quest");
    } finally {
      setIsLoading(false);
    }
  };

  const handleComplete = () => {
    if (!quest || isCompleted) return;
    setIsCompleted(true);
    setTotalXp(prev => prev + quest.xp_reward);
    setBadges(prev => [...prev, quest.badge_reward]);
    
    // Trigger confetti
    confetti({
      particleCount: 150,
      spread: 80,
      origin: { y: 0.6 },
      colors: ['#FFD700', '#FFA500', '#FF4500', '#8A2BE2', '#00FF00']
    });
  };

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      <div className="text-center space-y-4 mb-8">
        <div className="inline-flex items-center justify-center p-3 bg-purple-100 text-purple-600 rounded-2xl mb-2">
          <Sword className="w-8 h-8" />
        </div>
        <h2 className="text-3xl font-bold text-slate-800">Side Quest Engine</h2>
        <p className="text-slate-500 text-lg">Turn boring syllabus topics into epic RPG missions</p>
      </div>

      {/* Player Stats */}
      <div className="bg-slate-900 text-white p-6 rounded-2xl shadow-lg border border-slate-800 flex flex-col sm:flex-row gap-6 items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="bg-purple-500/20 p-4 rounded-full border border-purple-500/30">
            <Shield className="w-8 h-8 text-purple-400" />
          </div>
          <div>
            <div className="text-sm text-slate-400 font-bold uppercase tracking-wider">Player Level</div>
            <div className="text-2xl font-black text-white flex items-center gap-2">
              Level {Math.floor(totalXp / 100) + 1}
              <span className="text-sm font-normal text-purple-400">({totalXp} XP)</span>
            </div>
          </div>
        </div>
        
        <div className="flex-1 w-full sm:w-auto">
          <div className="text-sm text-slate-400 font-bold uppercase tracking-wider mb-2">Badges Earned</div>
          <div className="flex flex-wrap gap-2">
            {badges.length === 0 ? (
              <span className="text-slate-500 text-sm italic">No badges yet. Complete quests to earn loot!</span>
            ) : (
              badges.map((badge, index) => (
                <span key={index} className="bg-amber-500/20 text-amber-400 border border-amber-500/30 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                  <Star className="w-3 h-3" />
                  {badge}
                </span>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Quest Generator */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 space-y-4">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <label className="block text-sm font-medium text-slate-700 mb-2">Syllabus Topic</label>
            <input
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="e.g., Binary Search Trees, Photosynthesis, Thermodynamics"
              className="w-full bg-slate-50 border border-slate-300 text-slate-900 text-sm rounded-xl focus:ring-purple-500 focus:border-purple-500 block p-3"
              onKeyDown={(e) => e.key === 'Enter' && handleGenerate()}
            />
          </div>
          <div className="w-full sm:w-48">
            <label className="block text-sm font-medium text-slate-700 mb-2">Difficulty</label>
            <select
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value)}
              className="w-full bg-slate-50 border border-slate-300 text-slate-900 text-sm rounded-xl focus:ring-purple-500 focus:border-purple-500 block p-3"
            >
              <option value="Easy">Easy</option>
              <option value="Medium">Medium</option>
              <option value="Hard">Hard</option>
              <option value="Legendary">Legendary</option>
            </select>
          </div>
          <div className="flex items-end">
            <button
              onClick={handleGenerate}
              disabled={isLoading || !topic.trim()}
              className="w-full sm:w-auto px-6 py-3 bg-purple-600 text-white font-semibold rounded-xl hover:bg-purple-700 transition-colors flex items-center justify-center gap-2 disabled:opacity-50 h-[46px]"
            >
              {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : "Generate Quest"}
            </button>
          </div>
        </div>
      </div>

      {error && (
        <div className="p-4 bg-red-50 text-red-700 rounded-xl border border-red-200 text-sm">
          {error}
        </div>
      )}

      {/* Quest Card */}
      {quest && (
        <div className={`relative rounded-3xl shadow-xl border overflow-hidden transition-all duration-500 ${isCompleted ? 'bg-slate-50 border-emerald-200' : 'bg-white border-purple-200'}`}>
          {/* Header Ribbon */}
          <div className={`px-8 py-4 text-white flex justify-between items-center ${isCompleted ? 'bg-emerald-600' : 'bg-gradient-to-r from-purple-600 to-indigo-600'}`}>
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5" />
              <span className="font-bold tracking-wider uppercase text-sm">
                {isCompleted ? 'Quest Completed' : 'Active Quest'}
              </span>
            </div>
            <div className="flex items-center gap-2 bg-white/20 px-3 py-1 rounded-full text-xs font-bold tracking-wider uppercase backdrop-blur-sm">
              <Clock className="w-4 h-4" />
              {quest.time_limit}
            </div>
          </div>

          <div className="p-8 space-y-8">
            <div className="text-center space-y-4">
              <h3 className={`text-3xl font-extrabold tracking-tight ${isCompleted ? 'text-emerald-900' : 'text-slate-900'}`}>
                {quest.quest_title}
              </h3>
              <p className="text-lg text-slate-500 italic font-serif max-w-2xl mx-auto">
                "{quest.flavor_text}"
              </p>
            </div>

            <div className={`p-6 rounded-2xl border ${isCompleted ? 'bg-emerald-50 border-emerald-100' : 'bg-purple-50 border-purple-100'}`}>
              <div className={`flex items-center gap-2 mb-3 ${isCompleted ? 'text-emerald-700' : 'text-purple-700'}`}>
                <Target className="w-6 h-6" />
                <h4 className="font-bold uppercase tracking-wider text-sm">Mission Objective</h4>
              </div>
              <p className={`text-lg leading-relaxed ${isCompleted ? 'text-emerald-900' : 'text-purple-900'}`}>
                {quest.objective}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-amber-50 rounded-2xl p-4 border border-amber-100 flex items-center gap-4">
                <div className="bg-amber-100 p-3 rounded-xl text-amber-600">
                  <Trophy className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-xs text-amber-600 font-bold uppercase tracking-wider">XP Reward</div>
                  <div className="text-xl font-black text-amber-700">+{quest.xp_reward} XP</div>
                </div>
              </div>
              <div className="bg-blue-50 rounded-2xl p-4 border border-blue-100 flex items-center gap-4">
                <div className="bg-blue-100 p-3 rounded-xl text-blue-600">
                  <Star className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-xs text-blue-600 font-bold uppercase tracking-wider">Badge Reward</div>
                  <div className="text-lg font-bold text-blue-700">{quest.badge_reward}</div>
                </div>
              </div>
            </div>

            {!isCompleted && (
              <div className="pt-4 flex justify-center">
                <button
                  onClick={handleComplete}
                  className="px-8 py-4 bg-emerald-500 text-white font-bold rounded-2xl hover:bg-emerald-600 transition-all shadow-lg hover:shadow-xl hover:-translate-y-1 flex items-center gap-2 text-lg"
                >
                  <CheckCircle className="w-6 h-6" />
                  Complete Quest & Claim Loot
                </button>
              </div>
            )}
            
            {isCompleted && (
              <div className="pt-4 flex justify-center">
                <div className="px-8 py-4 bg-emerald-100 text-emerald-700 font-bold rounded-2xl flex items-center gap-2 text-lg border border-emerald-200">
                  <CheckCircle className="w-6 h-6" />
                  Quest Completed!
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
