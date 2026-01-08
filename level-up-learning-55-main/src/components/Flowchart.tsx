import { motion } from 'framer-motion';
import { ArrowDown, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { FlowchartStep } from '@/types/learning';

interface FlowchartProps {
  steps: FlowchartStep[];
  onComplete: () => void;
}

export function Flowchart({ steps, onComplete }: FlowchartProps) {
  return (
    <div className="space-y-6">
      <div className="flex flex-col items-center space-y-2">
        {steps.map((step, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="w-full max-w-lg"
          >
            <div className="bg-secondary/50 rounded-xl p-4 border border-border/50">
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                  <span className="text-sm font-bold text-primary-foreground">{step.step}</span>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground">{step.title}</h4>
                  <p className="text-sm text-muted-foreground mt-1">{step.description}</p>
                </div>
              </div>
            </div>
            {index < steps.length - 1 && (
              <div className="flex justify-center py-2">
                <ArrowDown className="w-5 h-5 text-muted-foreground" />
              </div>
            )}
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
