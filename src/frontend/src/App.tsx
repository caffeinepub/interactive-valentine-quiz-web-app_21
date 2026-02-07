import { useState } from 'react';
import { Heart } from 'lucide-react';
import FloatingHearts from '@/components/FloatingHearts';
import ValentinePromptScreen from '@/features/valentinePrompt/ValentinePromptScreen';
import GoodChoiceScreen from '@/features/valentinePrompt/GoodChoiceScreen';

type View = 'prompt' | 'accepted';

export default function App() {
  const [view, setView] = useState<View>('prompt');

  const handleYes = () => {
    setView('accepted');
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-valentine-light via-valentine-medium to-valentine-accent p-4 overflow-hidden relative">
      <FloatingHearts />

      <main className="w-full max-w-2xl z-10">
        {view === 'prompt' && <ValentinePromptScreen onYes={handleYes} />}
        {view === 'accepted' && <GoodChoiceScreen />}
      </main>
      
      <footer className="absolute bottom-4 text-white/80 text-sm z-10">
        © 2026. Built with <Heart className="inline fill-white text-white" size={14} /> using{' '}
        <a href="https://caffeine.ai" target="_blank" rel="noopener noreferrer" className="underline hover:text-white">
          caffeine.ai
        </a>
      </footer>
    </div>
  );
}
