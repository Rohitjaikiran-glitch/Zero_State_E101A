import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/hooks/useAuth';
import { XPBar } from '@/components/XPBar';
import { TopicSelector } from '@/components/TopicSelector';
import { Quiz } from '@/components/Quiz';
import { StudyMaterial } from '@/components/StudyMaterial';
import { LevelBadge } from '@/components/LevelBadge';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';
import { Level, LearningStep, QuizData, StudyMaterial as StudyMaterialType, Question } from '@/types/learning';

export default function Dashboard() {
  const { user, signOut, loading } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState<LearningStep>('topic_selection');
  const [topic, setTopic] = useState('');
  const [level, setLevel] = useState<Level>('beginner');
  const [xp, setXp] = useState(0);
  const [streak, setStreak] = useState(0);
  const [quizData, setQuizData] = useState<Question[]>([]);
  const [studyMaterial, setStudyMaterial] = useState<StudyMaterialType | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [preQuizScore, setPreQuizScore] = useState(0);

  useEffect(() => {
    if (!loading && !user) {
      navigate('/auth');
    }
  }, [user, loading, navigate]);

  useEffect(() => {
    if (user) {
      loadUserProfile();
    }
  }, [user]);

  const loadUserProfile = async () => {
    if (!user) return;
    const { data } = await supabase
      .from('profiles')
      .select('*')
      .eq('user_id', user.id)
      .single();
    
    if (data) {
      setXp(data.total_xp || 0);
      setStreak(data.current_streak || 0);
    }
  };

  const determineLevel = (score: number): Level => {
    if (score < 40) return 'beginner';
    if (score < 80) return 'intermediate';
    return 'advanced';
  };

  const handleTopicSelect = async (selectedTopic: string) => {
    setTopic(selectedTopic);
    setIsLoading(true);
    
    try {
      const { data, error } = await supabase.functions.invoke('generate-content', {
        body: { type: 'quiz', topic: selectedTopic, quizType: 'pre' }
      });

      if (error) throw error;
      
      setQuizData(data.questions);
      setStep('pre_quiz');
    } catch (error) {
      console.error('Error generating quiz:', error);
      toast.error('Failed to generate quiz. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handlePreQuizComplete = async (score: number) => {
    setPreQuizScore(score);
    const determinedLevel = determineLevel(score);
    setLevel(determinedLevel);
    setIsLoading(true);

    toast.success(`You scored ${score.toFixed(0)}%! Starting at ${determinedLevel} level.`);

    try {
      const { data, error } = await supabase.functions.invoke('generate-content', {
        body: { type: 'study_material', topic, level: determinedLevel }
      });

      if (error) throw error;
      
      setStudyMaterial(data);
      setStep('study_material');
    } catch (error) {
      console.error('Error generating study material:', error);
      toast.error('Failed to generate study material. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleStudyComplete = async () => {
    setIsLoading(true);
    
    try {
      const { data, error } = await supabase.functions.invoke('generate-content', {
        body: { type: 'quiz', topic, level, quizType: 'post' }
      });

      if (error) throw error;
      
      setQuizData(data.questions);
      setStep('post_quiz');
    } catch (error) {
      console.error('Error generating post quiz:', error);
      toast.error('Failed to generate quiz. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handlePostQuizComplete = async (score: number) => {
    const passed = score >= 75;
    const earnedXp = passed ? 100 : 50;
    const newXp = xp + earnedXp;
    setXp(newXp);

    if (user) {
      await supabase
        .from('profiles')
        .update({ total_xp: newXp })
        .eq('user_id', user.id);
    }

    if (passed) {
      toast.success(`🎉 Congratulations! You scored ${score.toFixed(0)}% and earned ${earnedXp} XP!`);
      if (level === 'beginner') {
        setLevel('intermediate');
        toast.success('You leveled up to Intermediate! 🌿');
      } else if (level === 'intermediate') {
        setLevel('advanced');
        toast.success('You leveled up to Advanced! 🌳');
      } else {
        toast.success('You mastered this topic! 🏆');
      }
    } else {
      toast.info(`You scored ${score.toFixed(0)}%. Keep practicing to reach 75%!`);
    }

    setStep('results');
  };

  const handleSignOut = async () => {
    await signOut();
    navigate('/');
  };

  const resetLearning = () => {
    setStep('topic_selection');
    setTopic('');
    setQuizData([]);
    setStudyMaterial(null);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-pulse text-foreground">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="border-b border-border/50 bg-card/50 backdrop-blur-xl sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between mb-4">
            <motion.h1
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-2xl font-display font-bold text-foreground"
            >
              LearnAI
            </motion.h1>
            <Button variant="ghost" size="sm" onClick={handleSignOut}>
              <LogOut className="w-4 h-4 mr-2" />
              Sign Out
            </Button>
          </div>
          <XPBar currentXP={xp} level={Math.floor(xp / 500) + 1} streak={streak} />
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {isLoading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 bg-background/80 backdrop-blur-sm flex items-center justify-center z-50"
          >
            <div className="glass-card p-8 text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full border-4 border-primary border-t-transparent animate-spin" />
              <p className="text-foreground font-medium">AI is preparing your content...</p>
              <p className="text-sm text-muted-foreground mt-2">This may take a moment</p>
            </div>
          </motion.div>
        )}

        {step === 'topic_selection' && (
          <TopicSelector onSelectTopic={handleTopicSelect} isLoading={isLoading} />
        )}

        {step === 'pre_quiz' && quizData.length > 0 && (
          <Quiz
            questions={quizData}
            quizType="pre"
            topic={topic}
            onComplete={handlePreQuizComplete}
          />
        )}

        {step === 'study_material' && studyMaterial && (
          <StudyMaterial
            material={studyMaterial}
            level={level}
            topic={topic}
            onContinue={handleStudyComplete}
          />
        )}

        {step === 'post_quiz' && quizData.length > 0 && (
          <Quiz
            questions={quizData}
            quizType="post"
            topic={topic}
            onComplete={handlePostQuizComplete}
          />
        )}

        {step === 'results' && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-2xl mx-auto text-center"
          >
            <div className="glass-card p-12">
              <div className="text-6xl mb-6">🎓</div>
              <h2 className="text-3xl font-display font-bold text-foreground mb-4">
                Session Complete!
              </h2>
              <div className="flex justify-center mb-6">
                <LevelBadge level={level} size="lg" />
              </div>
              <p className="text-muted-foreground mb-8">
                Great job! You've completed your learning session on "{topic}".
              </p>
              <div className="flex gap-4 justify-center">
                <Button variant="outline" onClick={resetLearning}>
                  Learn Something New
                </Button>
                <Button variant="hero" onClick={() => setStep('study_material')}>
                  Review Material
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </main>
    </div>
  );
}
