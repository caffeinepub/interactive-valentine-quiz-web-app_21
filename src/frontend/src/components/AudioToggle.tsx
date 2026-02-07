import { Button } from '@/components/ui/button';
import { Volume2, VolumeX } from 'lucide-react';
import { useAudio } from '@/hooks/useAudio';

export default function AudioToggle() {
  const { enabled, toggle } = useAudio();

  return (
    <Button
      onClick={toggle}
      variant="outline"
      size="icon"
      className="rounded-full bg-white/90 backdrop-blur-sm border-2 border-valentine-accent hover:bg-valentine-light"
    >
      {enabled ? (
        <Volume2 className="text-valentine-dark" size={20} />
      ) : (
        <VolumeX className="text-valentine-dark" size={20} />
      )}
    </Button>
  );
}
