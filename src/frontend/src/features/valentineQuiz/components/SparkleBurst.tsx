import { Sparkles } from 'lucide-react';

export default function SparkleBurst() {
  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      {/* Sparkle particles */}
      {Array.from({ length: 15 }).map((_, i) => (
        <div
          key={i}
          className="absolute animate-sparkle-burst"
          style={{
            left: '50%',
            top: '50%',
            animationDelay: `${i * 0.05}s`,
            '--angle': `${(i * 360) / 15}deg`,
          } as React.CSSProperties}
        >
          <Sparkles 
            className="text-yellow-400" 
            size={16 + Math.random() * 16}
          />
        </div>
      ))}
    </div>
  );
}
