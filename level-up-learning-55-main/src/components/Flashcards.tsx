import { useState } from 'react';
import { motion } from 'framer-motion';
import { RotateCcw, ChevronLeft, ChevronRight, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Flashcard } from '@/types/learning';

interface FlashcardsProps {
  flashcards: Flashcard[];
  onComplete: () => void;
}

export function Flashcards({ flashcards, onComplete }: FlashcardsProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [viewedCards, setViewedCards] = useState<Set<number>>(new Set());

  const handleFlip = () => {
    setIsFlipped(!isFlipped);
    setViewedCards(prev => new Set(prev).add(currentIndex));
  };

  const handleNext = () => {
    if (currentIndex < flashcards.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setIsFlipped(false);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
      setIsFlipped(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="text-center mb-4">
        <p className="text-muted-foreground">Card {currentIndex + 1} of {flashcards.length}</p>
      </div>

      <div className="flex justify-center" style={{ perspective: '1000px' }}>
        <motion.div
          onClick={handleFlip}
          className="w-full max-w-md h-64 cursor-pointer"
          style={{ transformStyle: 'preserve-3d' }}
          animate={{ rotateY: isFlipped ? 180 : 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="absolute inset-0 w-full h-full rounded-xl bg-gradient-to-br from-primary/20 to-primary/5 border border-primary/30 p-6 flex items-center justify-center" style={{ backfaceVisibility: 'hidden' }}>
            <p className="text-xl font-medium text-center text-foreground">{flashcards[currentIndex].front}</p>
          </div>
          <div className="absolute inset-0 w-full h-full rounded-xl bg-gradient-to-br from-accent/20 to-accent/5 border border-accent/30 p-6 flex items-center justify-center" style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}>
            <p className="text-lg text-center text-foreground">{flashcards[currentIndex].back}</p>
          </div>
        </motion.div>
      </div>

      <div className="flex items-center justify-center gap-4">
        <Button variant="outline" size="icon" onClick={handlePrev} disabled={currentIndex === 0}>
          <ChevronLeft className="w-4 h-4" />
        </Button>
        <Button variant="outline" onClick={handleFlip}>
          <RotateCcw className="w-4 h-4 mr-2" />
          Flip
        </Button>
        <Button variant="outline" size="icon" onClick={handleNext} disabled={currentIndex === flashcards.length - 1}>
          <ChevronRight className="w-4 h-4" />
        </Button>
      </div>

      <Button onClick={onComplete} variant="outline" className="w-full">
        <Check className="w-4 h-4 mr-2" />
        Mark as Complete ({viewedCards.size}/{flashcards.length} viewed)
      </Button>
    </div>
  );
}
