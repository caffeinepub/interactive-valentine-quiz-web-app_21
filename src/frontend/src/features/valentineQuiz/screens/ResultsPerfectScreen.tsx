import { useState } from 'react';
import { Heart, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import CopyLinkButton from '@/components/CopyLinkButton';

interface ResultsPerfectScreenProps {
  onRestart: () => void;
}

export default function ResultsPerfectScreen({ onRestart }: ResultsPerfectScreenProps) {
  const [showRedeemMessage, setShowRedeemMessage] = useState(false);

  return (
    <div className="animate-fade-in-scale">
      <Card className="bg-white/95 backdrop-blur-sm p-8 md:p-12 rounded-3xl shadow-2xl border-4 border-white/50">
        <div className="text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-valentine-dark mb-4 flex items-center justify-center gap-3">
            OMG 5/5!!! 😭💖
          </h1>
          
          <p className="text-2xl md:text-3xl text-valentine-accent font-semibold mb-8">
            You are officially the BEST WIFE IN THE WORLD.
          </p>
          
          <div className="mb-8 animate-bounce-gentle">
            <img 
              src="/assets/generated/valentine-perfect-meme.dim_600x600.png" 
              alt="Perfect score celebration"
              className="rounded-3xl shadow-2xl mx-auto max-w-md w-full border-4 border-valentine-accent"
            />
          </div>
          
          <div className="bg-gradient-to-r from-valentine-light to-valentine-medium p-6 rounded-2xl mb-6 border-2 border-valentine-accent">
            <div className="flex items-center justify-center gap-2 mb-3">
              <Sparkles className="text-valentine-dark" size={24} />
              <h3 className="text-2xl font-bold text-valentine-dark">
                🎟 You have won a DATE COUPON!
              </h3>
              <Sparkles className="text-valentine-dark" size={24} />
            </div>
            
            <p className="text-lg text-valentine-dark/90 mb-4">
              Redeemable for: One full day of love, food, cuddles & surprises.
            </p>
            
            {!showRedeemMessage ? (
              <Button
                onClick={() => setShowRedeemMessage(true)}
                size="lg"
                className="bg-valentine-accent hover:bg-valentine-dark text-white text-xl px-10 py-5 rounded-full shadow-lg transform transition-all duration-300 hover:scale-105 font-bold"
              >
                Redeem My Date 💌
              </Button>
            ) : (
              <div className="animate-fade-in-scale bg-white/90 p-6 rounded-xl border-2 border-valentine-accent">
                <p className="text-xl text-valentine-dark font-semibold">
                  Your husband will contact you shortly for booking 😉
                </p>
              </div>
            )}
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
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
