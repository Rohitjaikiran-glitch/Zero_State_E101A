export type Level = 'beginner' | 'intermediate' | 'advanced';

export interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  difficulty: Level;
  explanation: string;
}

export interface QuizData {
  questions: Question[];
}

export interface Flashcard {
  front: string;
  back: string;
}

export interface MindmapBranch {
  name: string;
  children: string[];
}

export interface Mindmap {
  center: string;
  branches: MindmapBranch[];
}

export interface FlowchartStep {
  step: number;
  title: string;
  description: string;
}

export interface CheatSheetSection {
  heading: string;
  items: string[];
}

export interface CheatSheet {
  title: string;
  sections: CheatSheetSection[];
}

export interface StudyMaterial {
  explanation: string;
  keyPoints: string[];
  example: {
    title: string;
    content: string;
  };
  flashcards: Flashcard[];
  mindmap: Mindmap;
  flowchart: FlowchartStep[];
  cheatSheet: CheatSheet;
}

export interface LearningSession {
  id: string;
  userId: string;
  topic: string;
  currentLevel: Level;
  preQuizScore?: number;
  postQuizScore?: number;
  xpEarned: number;
  completed: boolean;
  studyContent?: StudyMaterial;
}

export interface UserProfile {
  id: string;
  userId: string;
  username?: string;
  totalXp: number;
  currentStreak: number;
  longestStreak: number;
  badges: string[];
}

export type LearningStep = 
  | 'topic_selection'
  | 'pre_quiz'
  | 'study_material'
  | 'post_quiz'
  | 'results';
