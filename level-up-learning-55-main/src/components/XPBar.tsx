import { motion } from 'framer-motion';
import { Zap, Trophy, Flame } from 'lucide-react';

interface XPBarProps {
  currentXP: number;
  level: number;
  streak: number;
}

export function XPBar({ currentXP, level, streak }: XPBarProps) {
  const xpForNextLevel = level * 500;
  const xpProgress = (currentXP % 500) / 500;

  return (
    <div className="glass-card p-4 flex items-center gap-6">
      {/* Level Badge */}
      <div className="flex items-center gap-2">
        <div className="relative">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-emerald-400 flex items-center justify-center glow-primary">
            <Trophy className="w-6 h-6 text-primary-foreground" />
          </div>
          <motion.div 
            className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-accent flex items-center justify-center text-xs font-bold text-accent-foreground"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 500, delay: 0.2 }}
          >
            {level}
          </motion.div>
        </div>
      </div>

      {/* XP Progress */}
      <div className="flex-1">
        <div className="flex items-center justify-between mb-1">
          <div className="flex items-center gap-2">
            <Zap className="w-4 h-4 text-accent" />
            <span className="text-sm font-medium text-foreground">{currentXP} XP</span>
          </div>
          <span className="text-xs text-muted-foreground">{xpForNextLevel - (currentXP % 500)} XP to Level {level + 1}</span>
        </div>
        <div className="h-3 bg-secondary rounded-full overflow-hidden">
          <motion.div 
            className="h-full xp-bar rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${xpProgress * 100}%` }}
            transition={{ duration: 1, ease: "easeOut" }}
          />
        </div>
      </div>

      {/* Streak */}
      <div className="flex items-center gap-2 px-4 py-2 bg-secondary/50 rounded-lg">
        <Flame className="w-5 h-5 text-orange-500" />
        <span className="font-bold text-foreground">{streak}</span>
        <span className="text-sm text-muted-foreground">day streak</span>
      </div>
    </div>
  );
}
