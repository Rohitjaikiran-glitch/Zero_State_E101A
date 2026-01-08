import { motion } from 'framer-motion';
import { Level } from '@/types/learning';

interface LevelBadgeProps {
  level: Level;
  size?: 'sm' | 'md' | 'lg';
}

const levelConfig = {
  beginner: {
    label: 'Beginner',
    gradient: 'level-badge-beginner',
    icon: '🌱',
  },
  intermediate: {
    label: 'Intermediate',
    gradient: 'level-badge-intermediate',
    icon: '🌿',
  },
  advanced: {
    label: 'Advanced',
    gradient: 'level-badge-advanced',
    icon: '🌳',
  },
};

const sizeClasses = {
  sm: 'px-2 py-1 text-xs',
  md: 'px-3 py-1.5 text-sm',
  lg: 'px-4 py-2 text-base',
};

export function LevelBadge({ level, size = 'md' }: LevelBadgeProps) {
  const config = levelConfig[level];

  return (
    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      className={`${config.gradient} ${sizeClasses[size]} rounded-full inline-flex items-center gap-1.5 font-semibold text-foreground shadow-lg`}
    >
      <span>{config.icon}</span>
      <span>{config.label}</span>
    </motion.div>
  );
}
