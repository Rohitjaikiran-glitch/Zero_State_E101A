import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, XCircle, ArrowRight, Brain, Target } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Question } from '@/types/learning';
import { Progress } from '@/components/ui/progress';

interface QuizProps {
  questions: Question[];
  quizType: 'pre' | 'post';
  topic: string;
  onComplete: (score: number, answers: number[]) => void;
}

export function Quiz({ questions, quizType, topic, onComplete }: QuizProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [answers, setAnswers] = useState<number[]>([]);
  const [showFeedback, setShowFeedback] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);

  const currentQuestion = questions[currentIndex];
  const isLastQuestion = currentIndex === questions.length - 1;
  const progress = ((currentIndex + 1) / questions.length) * 100;

  const handleSelectAnswer = (answerIndex: number) => {
    if (showFeedback) return;
    setSelectedAnswer(answerIndex);
  };

  const handleConfirm = () => {
    if (selectedAnswer === null) return;

    const isCorrect = selectedAnswer === currentQuestion.correctAnswer;
    if (isCorrect) {
      setCorrectCount((prev) => prev + 1);
    }

    setShowFeedback(true);
    const newAnswers = [...answers, selectedAnswer];
    setAnswers(newAnswers);

    setTimeout(() => {
      if (isLastQuestion) {
        const finalScore = ((correctCount + (isCorrect ? 1 : 0)) / questions.length) * 100;
        onComplete(finalScore, newAnswers);
      } else {
        setCurrentIndex((prev) => prev + 1);
        setSelectedAnswer(null);
        setShowFeedback(false);
      }
    }, 1500);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-3xl mx-auto"
    >
      {/* Header */}
      <div className="text-center mb-8">
        <div className="flex items-center justify-center gap-2 mb-2">
          {quizType === 'pre' ? (
            <Brain className="w-6 h-6 text-primary" />
          ) : (
            <Target className="w-6 h-6 text-accent" />
          )}
          <span className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
            {quizType === 'pre' ? 'Level Assessment' : 'Mastery Check'}
          </span>
        </div>
        <h2 className="text-2xl font-display font-bold text-foreground mb-1">{topic}</h2>
        <p className="text-muted-foreground">
          Question {currentIndex + 1} of {questions.length}
        </p>
      </div>

      {/* Progress */}
      <div className="mb-8">
        <Progress value={progress} className="h-2" />
      </div>

      {/* Question Card */}
      <div className="glass-card p-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
          >
            {/* Difficulty Badge */}
            <div className="mb-4">
              <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                currentQuestion.difficulty === 'beginner' ? 'bg-blue-500/20 text-blue-400' :
                currentQuestion.difficulty === 'intermediate' ? 'bg-purple-500/20 text-purple-400' :
                'bg-pink-500/20 text-pink-400'
              }`}>
                {currentQuestion.difficulty.charAt(0).toUpperCase() + currentQuestion.difficulty.slice(1)}
              </span>
            </div>

            {/* Question */}
            <h3 className="text-xl font-semibold text-foreground mb-6">
              {currentQuestion.question}
            </h3>

            {/* Options */}
            <div className="space-y-3">
              {currentQuestion.options.map((option, index) => {
                const isSelected = selectedAnswer === index;
                const isCorrect = index === currentQuestion.correctAnswer;
                const showCorrect = showFeedback && isCorrect;
                const showIncorrect = showFeedback && isSelected && !isCorrect;

                return (
                  <motion.button
                    key={index}
                    onClick={() => handleSelectAnswer(index)}
                    disabled={showFeedback}
                    whileHover={!showFeedback ? { scale: 1.01 } : {}}
                    whileTap={!showFeedback ? { scale: 0.99 } : {}}
                    className={`w-full p-4 rounded-xl text-left transition-all duration-300 border-2 ${
                      showCorrect
                        ? 'border-green-500 bg-green-500/10'
                        : showIncorrect
                        ? 'border-red-500 bg-red-500/10'
                        : isSelected
                        ? 'border-primary bg-primary/10'
                        : 'border-border/50 bg-secondary/30 hover:border-primary/50'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-foreground">{option}</span>
                      {showCorrect && <CheckCircle className="w-5 h-5 text-green-500" />}
                      {showIncorrect && <XCircle className="w-5 h-5 text-red-500" />}
                    </div>
                  </motion.button>
                );
              })}
            </div>

            {/* Feedback */}
            <AnimatePresence>
              {showFeedback && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mt-6 p-4 rounded-xl bg-muted/50"
                >
                  <p className="text-sm text-muted-foreground">
                    <span className="font-semibold text-foreground">Explanation: </span>
                    {currentQuestion.explanation}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </AnimatePresence>

        {/* Action Button */}
        <div className="mt-8 flex justify-end">
          <Button
            onClick={handleConfirm}
            disabled={selectedAnswer === null || showFeedback}
            variant="hero"
            size="lg"
          >
            {isLastQuestion ? 'Finish Quiz' : 'Next Question'}
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </div>

      {/* Score Preview */}
      <div className="mt-6 text-center text-sm text-muted-foreground">
        Current Score: {correctCount} / {currentIndex + (showFeedback ? 1 : 0)} correct
      </div>
    </motion.div>
  );
}
