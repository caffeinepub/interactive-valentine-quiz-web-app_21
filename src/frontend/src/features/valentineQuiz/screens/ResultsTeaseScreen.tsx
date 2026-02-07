import { Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import CopyLinkButton from '@/components/CopyLinkButton';
import ValentineTrick from '../components/ValentineTrick';

interface ResultsTeaseScreenProps {
  score: number;
  totalQuestions: number;
  onRestart: () => void;
}

export default function ResultsTeaseScreen({ score, totalQuestions, onRestart }: ResultsTeaseScreenProps) {
  return (
    <div className="animate-fade-in-scale">
      <Card className="bg-white/95 backdrop-blur-sm p-8 md:p-12 rounded-3xl shadow-2xl border-4 border-white/50">
        <div className="text-center">
          <h1 className="text-3xl md:text-4xl font-bold text-valentine-dark mb-4">
            Hmm… not perfect 👀
          </h1>
          
          <p className="text-xl md:text-2xl text-valentine-accent font-semibold mb-2">
            Score: {score}/{totalQuestions}
          </p>
          
          <p className="text-lg text-valentine-dark/80 mb-8">
            You need to do better… but I still love you.
          </p>
          
          <div className="mb-8">
            <img 
              src="/assets/generated/valentine-teasing-meme.dim_600x600.png" 
              alt="Teasing meme"
              className="rounded-3xl shadow-2xl mx-auto max-w-md w-full border-4 border-valentine-accent"
            />
          </div>
          
          <ValentineTrick />
          
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              onClick={onRestart}
              variant="outline"
              size="lg"
              className="border-2 border-valentine-accent text-valentine-dark hover:bg-valentine-light rounded-full px-8"
            >
              <Heart className="mr-2" size={20} />
              Try Again
            </Button>
            <CopyLinkButton />
          </div>
        </div>
      </Card>
    </div>
  );
}
