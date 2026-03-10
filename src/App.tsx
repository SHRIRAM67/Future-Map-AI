import React, { useState } from 'react';
import { ForwardMode } from './ForwardMode';
import { ReverseMode } from './ReverseMode';
import { TimelineMode } from './TimelineMode';
import { ExperienceMode } from './ExperienceMode';
import { CohortMode } from './CohortMode';
import { KnowledgeGraphMode } from './KnowledgeGraphMode';
import { ButterflyMode } from './ButterflyMode';
import { SmartFlashcardMode } from './SmartFlashcardMode';
import { SideQuestMode } from './SideQuestMode';
import { CodeMedicMode } from './CodeMedicMode';
import { Compass, Target, GraduationCap, CalendarDays, Sparkles, Network, GitBranch, BookOpen, ShieldAlert, Sword } from 'lucide-react';

const TABS = [
  { id: 'forward', label: 'Forward', icon: Compass },
  { id: 'reverse', label: 'Reverse', icon: Target },
  { id: 'timeline', label: 'Timeline', icon: CalendarDays },
  { id: 'experience', label: 'Experience', icon: GraduationCap },
  { id: 'cohort', label: 'Cohort', icon: Network },
  { id: 'graph', label: 'Knowledge Graph', icon: GitBranch },
  { id: 'butterfly', label: 'Butterfly', icon: Sparkles },
  { id: 'smartflashcard', label: 'Flashcards', icon: BookOpen },
  { id: 'sidequest', label: 'Side Quests', icon: Sword },
  { id: 'codemedic', label: 'Code Medic', icon: ShieldAlert },
] as const;

export default function App() {
  const [activeTab, setActiveTab] = useState<typeof TABS[number]['id']>('forward');

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-slate-200 flex flex-col shrink-0 h-screen sticky top-0">
        <div className="p-6 border-b border-slate-200">
          <h1 className="text-xl font-bold text-slate-800 flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-indigo-600" />
            Learning Hub
          </h1>
        </div>
        <nav className="flex-1 overflow-y-auto p-4 space-y-1">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive 
                    ? 'bg-indigo-50 text-indigo-700' 
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                <Icon className={`w-5 h-5 ${isActive ? 'text-indigo-600' : 'text-slate-400'}`} />
                {tab.label}
              </button>
            );
          })}
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto h-screen">
        <div className="max-w-5xl mx-auto p-8">
          <div className="bg-white shadow-sm border border-slate-200 rounded-2xl p-8 min-h-[800px]">
            {activeTab === 'forward' && <ForwardMode />}
            {activeTab === 'reverse' && <ReverseMode />}
            {activeTab === 'timeline' && <TimelineMode />}
            {activeTab === 'experience' && <ExperienceMode />}
            {activeTab === 'cohort' && <CohortMode />}
            {activeTab === 'graph' && <KnowledgeGraphMode />}
            {activeTab === 'butterfly' && <ButterflyMode />}
            {activeTab === 'smartflashcard' && <SmartFlashcardMode />}
            {activeTab === 'sidequest' && <SideQuestMode />}
            {activeTab === 'codemedic' && <CodeMedicMode />}
          </div>
        </div>
      </main>
    </div>
  );
}
