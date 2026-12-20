import React from 'react';
import BeatCard from './BeatCard';

export default function BeatGrid({
  beats,
  currentBeatId,
  isPlaying,
  onTogglePlay,
  onAddToCart,
}) {
  if (!beats.length) {
    return (
      <div className="text-center text-neutral-400 py-12 text-sm">
        Nenhum beat encontrado com os filtros atuais.
      </div>
    );
  }

  return (
    <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {beats.map((beat) => (
        <BeatCard
          key={beat.id}
          beat={beat}
          isCurrent={beat.id === currentBeatId}
          isPlaying={isPlaying}
          onTogglePlay={() => onTogglePlay(beat)}
          onAddToCart={() => onAddToCart(beat)}
        />
      ))}
    </section>
  );
}

