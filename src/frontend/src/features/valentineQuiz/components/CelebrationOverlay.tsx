import { useEffect } from 'react';
import { Heart } from 'lucide-react';
import { useAudio } from '@/hooks/useAudio';

export default function CelebrationOverlay() {
  const audio = useAudio();

  useEffect(() => {
    audio.playCelebrate();
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      {/* Confetti hearts */}
      {Array.from({ length: 20 }).map((_, i) => (
        <div
          key={i}
          className="absolute animate-confetti-fall"
          style={{
            left: `${Math.random() * 100}%`,
            top: '-50px',
            animationDelay: `${Math.random() * 0.5}s`,
            animationDuration: `${1 + Math.random() * 0.5}s`
          }}
        >
          <Heart 
            className="fill-valentine-accent text-valentine-accent" 
            size={20 + Math.random() * 20}
          />
        </div>
      ))}
      
      {/* Center burst */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
        <div className="animate-burst">
          <Heart className="fill-valentine-accent text-valentine-accent" size={80} />
        </div>
      </div>
    </div>
  );
}
