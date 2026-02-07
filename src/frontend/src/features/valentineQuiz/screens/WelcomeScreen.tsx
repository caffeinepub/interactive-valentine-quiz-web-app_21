import { Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import CopyLinkButton from '@/components/CopyLinkButton';

interface WelcomeScreenProps {
  onStart: () => void;
}

export default function WelcomeScreen({ onStart }: WelcomeScreenProps) {
  return (
    <div className="animate-fade-in">
      <Card className="bg-white/95 backdrop-blur-sm p-8 md:p-12 rounded-3xl shadow-2xl border-4 border-white/50">
        <div className="text-center">
          <div className="mb-6 animate-float">
            <Heart className="mx-auto fill-valentine-accent text-valentine-accent" size={64} />
          </div>
          
          <h1 className="text-4xl md:text-5xl font-bold text-valentine-dark mb-4">
            How Well Do You Know Your Husband? 💖
          </h1>
          
          <p className="text-lg md:text-xl text-valentine-dark/80 mb-8">
            A tiny test made with love just for you
          </p>
          
          <Button
            onClick={onStart}
            size="lg"
            className="bg-valentine-accent hover:bg-valentine-dark text-white text-xl px-12 py-6 rounded-full shadow-lg transform transition-all duration-300 hover:scale-105 font-bold"
          >
            Start the Love Test →
          </Button>
          
          <div className="mt-8">
            <CopyLinkButton />
          </div>
        </div>
      </Card>
    </div>
  );
}
