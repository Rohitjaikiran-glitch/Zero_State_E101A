import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Mindmap as MindmapType } from '@/types/learning';

interface MindmapProps {
  mindmap: MindmapType;
  onComplete: () => void;
}

export function Mindmap({ mindmap, onComplete }: MindmapProps) {
  return (
    <div className="space-y-6">
      <div className="flex flex-col items-center">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="w-40 h-16 rounded-xl bg-gradient-to-r from-primary to-emerald-400 flex items-center justify-center mb-8"
        >
          <span className="font-bold text-primary-foreground text-center px-2">{mindmap.center}</span>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
          {mindmap.branches.map((branch, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-secondary/50 rounded-xl p-4"
            >
              <h4 className="font-semibold text-foreground mb-3 text-center">{branch.name}</h4>
              <ul className="space-y-2">
                {branch.children.map((child, childIndex) => (
                  <li key={childIndex} className="text-sm text-muted-foreground pl-4 border-l-2 border-primary/30">
                    {child}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>

      <Button onClick={onComplete} variant="outline" className="w-full">
        <Check className="w-4 h-4 mr-2" />
        Mark as Complete
      </Button>
    </div>
  );
}
