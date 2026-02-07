import { Heart, Sparkles } from 'lucide-react';

export default function GoodChoiceScreen() {
  return (
    <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl p-8 md:p-12 animate-fade-in-scale">
      <div className="text-center">
        <div className="flex justify-center mb-6">
          <div className="relative">
            <Heart className="fill-valentine-accent text-valentine-accent animate-pulse-gentle" size={100} />
            <Sparkles className="absolute -top-2 -right-2 text-yellow-400 animate-bounce-gentle" size={32} />
            <Sparkles className="absolute -bottom-2 -left-2 text-yellow-400 animate-bounce-gentle" size={24} />
          </div>
        </div>

        <h1 className="text-5xl md:text-6xl font-bold text-valentine-dark mb-6">
          Good choice ❤️
        </h1>

        <div className="my-8 flex justify-center">
          <img
            src="/assets/generated/valentine-good-choice-meme.dim_600x600.png"
            alt="Good choice meme"
            className="rounded-2xl shadow-xl max-w-full h-auto"
            style={{ maxWidth: '400px' }}
          />
        </div>

        <p className="text-2xl text-valentine-dark/80 font-medium mb-4">
          I knew you'd say yes! 💕
        </p>
        
        <div className="flex justify-center gap-2 mt-8">
          <Heart className="fill-valentine-accent text-valentine-accent animate-pulse-gentle" size={24} />
          <Heart className="fill-valentine-accent text-valentine-accent animate-pulse-gentle" size={24} style={{ animationDelay: '0.2s' }} />
          <Heart className="fill-valentine-accent text-valentine-accent animate-pulse-gentle" size={24} style={{ animationDelay: '0.4s' }} />
        </div>
      </div>
    </div>
  );
}
