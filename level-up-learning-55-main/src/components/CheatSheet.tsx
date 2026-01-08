import { motion } from 'framer-motion';
import { Check, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { CheatSheet as CheatSheetType } from '@/types/learning';

interface CheatSheetProps {
  cheatSheet: CheatSheetType;
  onComplete: () => void;
}

export function CheatSheet({ cheatSheet, onComplete }: CheatSheetProps) {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 mb-4">
        <FileText className="w-5 h-5 text-accent" />
        <h3 className="text-xl font-semibold text-foreground">{cheatSheet.title}</h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {cheatSheet.sections.map((section, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-accent/10 border border-accent/20 rounded-xl p-4"
          >
            <h4 className="font-semibold text-foreground mb-3">{section.heading}</h4>
            <ul className="space-y-2">
              {section.items.map((item, itemIndex) => (
                <li key={itemIndex} className="text-sm text-muted-foreground flex items-start gap-2">
                  <span className="text-accent">•</span>
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>

      <Button onClick={onComplete} variant="outline" className="w-full">
        <Check className="w-4 h-4 mr-2" />
        Mark as Complete
      </Button>
    </div>
  );
}
