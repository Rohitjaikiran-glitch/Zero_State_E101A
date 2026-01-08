import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, List, Lightbulb, CreditCard, Network, GitBranch, FileText, ChevronRight, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { StudyMaterial as StudyMaterialType, Level } from '@/types/learning';
import { LevelBadge } from './LevelBadge';
import { Flashcards } from './Flashcards';
import { Mindmap } from './Mindmap';
import { Flowchart } from './Flowchart';
import { CheatSheet } from './CheatSheet';

interface StudyMaterialProps {
  material: StudyMaterialType;
  level: Level;
  topic: string;
  onContinue: () => void;
}

type TabType = 'content' | 'flashcards' | 'mindmap' | 'flowchart' | 'cheatsheet';

const tabs = [
  { id: 'content' as TabType, label: 'Study Content', icon: BookOpen },
  { id: 'flashcards' as TabType, label: 'Flashcards', icon: CreditCard },
  { id: 'mindmap' as TabType, label: 'Mindmap', icon: Network },
  { id: 'flowchart' as TabType, label: 'Flowchart', icon: GitBranch },
  { id: 'cheatsheet' as TabType, label: 'Cheat Sheet', icon: FileText },
];

export function StudyMaterial({ material, level, topic, onContinue }: StudyMaterialProps) {
  const [activeTab, setActiveTab] = useState<TabType>('content');
  const [completedSections, setCompletedSections] = useState<TabType[]>([]);

  const markAsComplete = (tab: TabType) => {
    if (!completedSections.includes(tab)) {
      setCompletedSections([...completedSections, tab]);
    }
  };

  const allCompleted = completedSections.length >= 3; // Require at least 3 sections

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-5xl mx-auto"
    >
      {/* Header */}
      <div className="text-center mb-8">
        <LevelBadge level={level} size="lg" />
        <h2 className="text-3xl font-display font-bold text-foreground mt-4 mb-2">{topic}</h2>
        <p className="text-muted-foreground">
          Study the material below, then take the mastery quiz to level up!
        </p>
      </div>

      {/* Progress Indicator */}
      <div className="glass-card p-4 mb-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">Progress:</span>
            <span className="font-medium text-foreground">
              {completedSections.length} / {tabs.length} sections completed
            </span>
          </div>
          <div className="flex gap-1">
            {tabs.map((tab) => (
              <div
                key={tab.id}
                className={`w-3 h-3 rounded-full transition-colors ${
                  completedSections.includes(tab.id) ? 'bg-primary' : 'bg-muted'
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 mb-6">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-300 ${
              activeTab === tab.id
                ? 'bg-primary text-primary-foreground'
                : 'bg-secondary/50 text-muted-foreground hover:bg-secondary hover:text-foreground'
            }`}
          >
            <tab.icon className="w-4 h-4" />
            <span className="text-sm font-medium">{tab.label}</span>
            {completedSections.includes(tab.id) && (
              <Check className="w-4 h-4" />
            )}
          </button>
        ))}
      </div>

      {/* Content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="glass-card p-8"
        >
          {activeTab === 'content' && (
            <div className="space-y-8">
              {/* Explanation */}
              <section>
                <div className="flex items-center gap-2 mb-4">
                  <BookOpen className="w-5 h-5 text-primary" />
                  <h3 className="text-xl font-semibold text-foreground">Overview</h3>
                </div>
                <p className="text-foreground/90 leading-relaxed whitespace-pre-line">
                  {material.explanation}
                </p>
              </section>

              {/* Key Points */}
              <section>
                <div className="flex items-center gap-2 mb-4">
                  <List className="w-5 h-5 text-primary" />
                  <h3 className="text-xl font-semibold text-foreground">Key Points</h3>
                </div>
                <ul className="space-y-3">
                  {material.keyPoints.map((point, index) => (
                    <motion.li
                      key={index}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-start gap-3"
                    >
                      <ChevronRight className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                      <span className="text-foreground/90">{point}</span>
                    </motion.li>
                  ))}
                </ul>
              </section>

              {/* Example */}
              {material.example && (
                <section>
                  <div className="flex items-center gap-2 mb-4">
                    <Lightbulb className="w-5 h-5 text-accent" />
                    <h3 className="text-xl font-semibold text-foreground">Example: {material.example.title}</h3>
                  </div>
                  <div className="bg-accent/10 border border-accent/20 rounded-xl p-6">
                    <p className="text-foreground/90">{material.example.content}</p>
                  </div>
                </section>
              )}

              <Button onClick={() => markAsComplete('content')} variant="outline" className="w-full">
                <Check className="w-4 h-4 mr-2" />
                Mark as Complete
              </Button>
            </div>
          )}

          {activeTab === 'flashcards' && (
            <Flashcards
              flashcards={material.flashcards}
              onComplete={() => markAsComplete('flashcards')}
            />
          )}

          {activeTab === 'mindmap' && (
            <Mindmap
              mindmap={material.mindmap}
              onComplete={() => markAsComplete('mindmap')}
            />
          )}

          {activeTab === 'flowchart' && (
            <Flowchart
              steps={material.flowchart}
              onComplete={() => markAsComplete('flowchart')}
            />
          )}

          {activeTab === 'cheatsheet' && (
            <CheatSheet
              cheatSheet={material.cheatSheet}
              onComplete={() => markAsComplete('cheatsheet')}
            />
          )}
        </motion.div>
      </AnimatePresence>

      {/* Continue Button */}
      <div className="mt-8 text-center">
        <Button
          onClick={onContinue}
          variant="hero"
          size="xl"
          disabled={!allCompleted}
        >
          {allCompleted ? (
            <>
              Take Mastery Quiz
              <ChevronRight className="w-5 h-5 ml-2" />
            </>
          ) : (
            `Complete at least 3 sections to continue`
          )}
        </Button>
        {!allCompleted && (
          <p className="text-sm text-muted-foreground mt-2">
            {3 - completedSections.length} more section(s) needed
          </p>
        )}
      </div>
    </motion.div>
  );
}
