import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Heart } from 'lucide-react';

interface ValentinePromptScreenProps {
  onYes: () => void;
}

export default function ValentinePromptScreen({ onYes }: ValentinePromptScreenProps) {
  const [noButtonPosition, setNoButtonPosition] = useState({ x: 0, y: 0 });
  const [isNoButtonRepositioned, setIsNoButtonRepositioned] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const noButtonRef = useRef<HTMLButtonElement>(null);

  const repositionNoButton = () => {
    if (!containerRef.current || !noButtonRef.current) return;

    const container = containerRef.current.getBoundingClientRect();
    const button = noButtonRef.current.getBoundingClientRect();

    // Calculate safe bounds within the container
    const maxX = container.width - button.width - 32; // 32px padding
    const maxY = container.height - button.height - 32;

    // Generate random position within bounds
    const newX = Math.random() * Math.max(0, maxX);
    const newY = Math.random() * Math.max(0, maxY);

    setNoButtonPosition({ x: newX, y: newY });
    setIsNoButtonRepositioned(true);
  };

  const handleNoPointerEnter = () => {
    repositionNoButton();
  };

  const handleNoPointerDown = (e: React.PointerEvent) => {
    e.preventDefault();
    e.stopPropagation();
    repositionNoButton();
  };

  const handleNoTouchStart = (e: React.TouchEvent) => {
    e.preventDefault();
    repositionNoButton();
  };

  // Prevent click from ever firing on No button
  const handleNoClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    repositionNoButton();
  };

  return (
    <div 
      ref={containerRef}
      className="relative min-h-[500px] bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl p-8 md:p-12 animate-fade-in-scale"
    >
      <div className="text-center mb-12">
        <div className="flex justify-center mb-6">
          <Heart className="fill-valentine-accent text-valentine-accent animate-pulse-gentle" size={80} />
        </div>
        <h1 className="text-4xl md:text-5xl font-bold text-valentine-dark mb-4">
          Will you be my Valentine?
        </h1>
        <p className="text-lg text-valentine-dark/70">
          Choose wisely... 💕
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-6 justify-center items-center relative">
        {/* Yes Button - Fixed position */}
        <Button
          onClick={onYes}
          size="lg"
          className="bg-valentine-accent hover:bg-valentine-dark text-white font-semibold text-xl px-12 py-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 z-10"
        >
          Yes! 💖
        </Button>

        {/* No Button - Evasive */}
        <Button
          ref={noButtonRef}
          onPointerEnter={handleNoPointerEnter}
          onPointerDown={handleNoPointerDown}
          onTouchStart={handleNoTouchStart}
          onClick={handleNoClick}
          variant="outline"
          size="lg"
          className={`border-2 border-valentine-accent text-valentine-accent hover:bg-valentine-accent/10 font-semibold text-xl px-12 py-6 rounded-2xl shadow-lg transition-all duration-200 ${
            isNoButtonRepositioned ? 'absolute' : 'relative'
          }`}
          style={
            isNoButtonRepositioned
              ? {
                  left: `${noButtonPosition.x}px`,
                  top: `${noButtonPosition.y}px`,
                  transform: 'none',
                }
              : {}
          }
        >
          No
        </Button>
      </div>

      <div className="mt-12 text-center text-sm text-valentine-dark/60">
        <p className="italic">Hint: There's only one right answer 😉</p>
      </div>
    </div>
  );
}
