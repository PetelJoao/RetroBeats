import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, X } from 'lucide-react';
import { useCart } from '../state/CartContext';

export default function MiniPlayer() {
  const { currentBeat, isPlaying, setIsPlaying, setCurrentBeatId } = useCart();
  const audioRef = useRef(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!currentBeat) return;
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current
        .play()
        .catch((err) => console.error('Erro ao tocar áudio', err));
    } else {
      audioRef.current.pause();
    }
  }, [isPlaying, currentBeat]);

  const handleTimeUpdate = () => {
    const audio = audioRef.current;
    if (!audio || !audio.duration) return;
    setProgress((audio.currentTime / audio.duration) * 100);
  };

  const handleSeek = (e) => {
    const audio = audioRef.current;
    if (!audio || !audio.duration) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const pct = x / rect.width;
    audio.currentTime = pct * audio.duration;
  };

  if (!currentBeat) return null;

  return (
    <div className="fixed bottom-0 inset-x-0 z-30">
      <div className="max-w-4xl mx-auto mb-4 px-4">
        <div className="glass-panel rounded-2xl px-4 py-3 flex items-center gap-3">
          <audio
            ref={audioRef}
            src={currentBeat.audioUrl}
            onTimeUpdate={handleTimeUpdate}
            onEnded={() => setIsPlaying(false)}
          />

          <button
            type="button"
            onClick={() => setIsPlaying((v) => !v)}
            className="h-9 w-9 rounded-full bg-accent flex items-center justify-center hover:bg-red-700 transition-colors"
          >
            {isPlaying ? (
              <Pause className="h-4 w-4 text-white" />
            ) : (
              <Play className="h-4 w-4 text-white translate-x-[1px]" />
            )}
          </button>

          <div className="flex-1 min-w-0">
            <p className="text-xs text-neutral-400 uppercase tracking-[0.18em] mb-0.5">
              Tocando agora
            </p>
            <p className="text-sm font-medium truncate">
              {currentBeat.name}{' '}
              <span className="text-[11px] text-neutral-400">
                • {currentBeat.category}
              </span>
            </p>
            <div
              className="mt-1 h-1.5 rounded-full bg-neutral-800 overflow-hidden cursor-pointer"
              onClick={handleSeek}
            >
              <div
                className="h-full bg-accent transition-[width]"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setCurrentBeatId(null);
            }}
            className="ml-1 text-neutral-500 hover:text-neutral-300"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

