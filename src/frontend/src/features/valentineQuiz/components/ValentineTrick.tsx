import { useState } from 'react';
import { Button } from '@/components/ui/button';
import CelebrationOverlay from './CelebrationOverlay';

export default function ValentineTrick() {
  const [noClicks, setNoClicks] = useState(0);
  const [showFinalMessage, setShowFinalMessage] = useState(false);
  const [showCelebration, setShowCelebration] = useState(false);

  const handleNoClick = () => {
    setNoClicks(prev => prev + 1);
  };

  const handleYesClick = () => {
    setShowFinalMessage(true);
    setShowCelebration(true);
    setTimeout(() => setShowCelebration(false), 2000);
  };

  if (showFinalMessage) {
    return (
      <div className="animate-fade-in-scale">
        <div className="bg-gradient-to-r from-valentine-light to-valentine-medium p-8 rounded-2xl border-4 border-valentine-accent">
          <h2 className="text-3xl md:text-4xl font-bold text-valentine-dark mb-4">
            YAY!!! You are my Valentine forever 💖🌹
          </h2>
        </div>
        {showCelebration && <CelebrationOverlay />}
      </div>
    );
  }

  const getPromptText = () => {
    if (noClicks === 0) return 'Will you still be my Valentine? 💘';
    if (noClicks === 1) return 'Are you sure?? 🥺';
    return 'You have no escape 😌';
  };

  const yesButtonScale = 1 + (noClicks * 0.5);
  const noButtonScale = Math.max(0.3, 1 - (noClicks * 0.2));

  return (
    <div className="my-8">
      <h3 className="text-2xl md:text-3xl font-bold text-valentine-dark mb-6">
        {getPromptText()}
      </h3>
      
      <div className="flex gap-4 justify-center items-center flex-wrap">
        <Button
          onClick={handleYesClick}
          size="lg"
          className="bg-valentine-accent hover:bg-valentine-dark text-white font-bold rounded-full shadow-lg transition-all duration-500"
          style={{
            transform: `scale(${yesButtonScale})`,
            fontSize: `${1 + (noClicks * 0.2)}rem`,
            padding: `${1 + (noClicks * 0.3)}rem ${2 + (noClicks * 0.5)}rem`
          }}
        >
          Yes 💖
        </Button>
        
        <Button
          onClick={handleNoClick}
          variant="outline"
          size="lg"
          className="border-2 border-valentine-dark text-valentine-dark hover:bg-valentine-light font-bold rounded-full transition-all duration-500"
          style={{
            transform: `scale(${noButtonScale})`,
            fontSize: `${noButtonScale}rem`,
            padding: `${noButtonScale * 0.75}rem ${noButtonScale * 1.5}rem`
          }}
        >
          No 😈
        </Button>
      </div>
    </div>
  );
}
