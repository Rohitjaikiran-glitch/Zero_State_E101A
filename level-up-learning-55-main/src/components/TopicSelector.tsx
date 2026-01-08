import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Sparkles, BookOpen, Zap, Brain } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

interface TopicSelectorProps {
  onSelectTopic: (topic: string) => void;
  isLoading: boolean;
}

const suggestedTopics = [
  { topic: 'Fundamentals of Electrical Engineering', icon: Zap },
  { topic: 'Introduction to Machine Learning', icon: Brain },
  { topic: 'Web Development with React', icon: BookOpen },
  { topic: 'Data Structures and Algorithms', icon: Sparkles },
];

export function TopicSelector({ onSelectTopic, isLoading }: TopicSelectorProps) {
  const [customTopic, setCustomTopic] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (customTopic.trim()) {
      onSelectTopic(customTopic.trim());
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-2xl mx-auto"
    >
      <div className="text-center mb-8">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 300, delay: 0.2 }}
          className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-primary to-emerald-400 flex items-center justify-center glow-primary"
        >
          <BookOpen className="w-10 h-10 text-primary-foreground" />
        </motion.div>
        <h2 className="text-3xl font-display font-bold text-foreground mb-3">
          What do you want to learn?
        </h2>
        <p className="text-muted-foreground">
          Enter a topic or choose from our suggestions. We'll assess your level and create a personalized learning path.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="mb-8">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Enter any topic (e.g., 'Quantum Physics', 'JavaScript Basics')"
            value={customTopic}
            onChange={(e) => setCustomTopic(e.target.value)}
            className="pl-12 pr-32 h-14 text-lg bg-card border-border/50 focus:border-primary"
            disabled={isLoading}
          />
          <Button
            type="submit"
            variant="hero"
            size="lg"
            className="absolute right-2 top-1/2 -translate-y-1/2"
            disabled={!customTopic.trim() || isLoading}
          >
            {isLoading ? (
              <span className="animate-pulse">Preparing...</span>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                Start
              </>
            )}
          </Button>
        </div>
      </form>

      <div className="space-y-3">
        <p className="text-sm text-muted-foreground text-center mb-4">Or choose a popular topic:</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {suggestedTopics.map((item, index) => (
            <motion.button
              key={item.topic}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 + index * 0.1 }}
              onClick={() => onSelectTopic(item.topic)}
              disabled={isLoading}
              className="glass-card p-4 flex items-center gap-4 hover:bg-card/80 transition-all duration-300 hover:scale-[1.02] disabled:opacity-50 disabled:pointer-events-none text-left"
            >
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <item.icon className="w-5 h-5 text-primary" />
              </div>
              <span className="font-medium text-foreground">{item.topic}</span>
            </motion.button>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
