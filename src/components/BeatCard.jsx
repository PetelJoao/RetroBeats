import React from 'react';
import { Play, Pause } from 'lucide-react';

export default function BeatCard({
  beat,
  isCurrent,
  isPlaying,
  onTogglePlay,
  onAddToCart,
}) {
  return (
    <article className="glass-panel rounded-2xl p-4 flex flex-col gap-3">
      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={onTogglePlay}
          className="h-11 w-11 rounded-full bg-accent flex items-center justify-center hover:bg-red-700 transition-colors"
        >
          {isCurrent && isPlaying ? (
            <Pause className="h-5 w-5 text-white" />
          ) : (
            <Play className="h-5 w-5 text-white translate-x-[1px]" />
          )}
        </button>

        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-sm sm:text-base truncate">
            {beat.name}
          </h3>
          <p className="text-[11px] text-neutral-400 uppercase tracking-[0.16em]">
            {beat.category}
          </p>
        </div>

        <div className="text-right">
          <p className="text-sm font-semibold">
            R$ {beat.price.toFixed(2).replace('.', ',')}
          </p>
          <p className="text-[11px] text-neutral-400">
            {beat.bpm} BPM • {beat.key}
          </p>
        </div>
      </div>

      <button
        type="button"
        onClick={onAddToCart}
        className="btn-primary w-full text-xs sm:text-sm mt-1"
      >
        Adicionar ao carrinho
      </button>
    </article>
  );
}

