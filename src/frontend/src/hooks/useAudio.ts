import { create } from 'zustand';
import { useEffect, useRef } from 'react';

interface AudioStore {
  enabled: boolean;
  toggle: () => void;
  playSelect: () => void;
  playCelebrate: () => void;
}

const useAudioStore = create<AudioStore>((set, get) => ({
  enabled: false,
  toggle: () => set((state) => ({ enabled: !state.enabled })),
  playSelect: () => {
    if (get().enabled) {
      const audio = new Audio('/assets/audio/select.mp3');
      audio.volume = 0.3;
      audio.play().catch(() => {});
    }
  },
  playCelebrate: () => {
    if (get().enabled) {
      const audio = new Audio('/assets/audio/celebrate.mp3');
      audio.volume = 0.4;
      audio.play().catch(() => {});
    }
  }
}));

export function useAudio() {
  const store = useAudioStore();
  const bgMusicRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (store.enabled && !bgMusicRef.current) {
      bgMusicRef.current = new Audio('/assets/audio/valentine-bgm.mp3');
      bgMusicRef.current.loop = true;
      bgMusicRef.current.volume = 0.2;
      bgMusicRef.current.play().catch(() => {});
    } else if (!store.enabled && bgMusicRef.current) {
      bgMusicRef.current.pause();
      bgMusicRef.current = null;
    }

    return () => {
      if (bgMusicRef.current) {
        bgMusicRef.current.pause();
        bgMusicRef.current = null;
      }
    };
  }, [store.enabled]);

  return store;
}
