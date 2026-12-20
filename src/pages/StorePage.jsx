import React, { useEffect, useMemo, useState } from 'react';
import { BEATS } from '../data/beats';
import FiltersBar from '../components/FiltersBar';
import BeatGrid from '../components/BeatGrid';
import { useCart } from '../state/CartContext';

export default function StorePage() {
  const { addToCart, currentBeatId, setCurrentBeatId, isPlaying, setIsPlaying } =
    useCart();

  const [search, setSearch] = useState('');
  const [bpm, setBpm] = useState('');
  const [keyFilter, setKeyFilter] = useState('');
  const [category, setCategory] = useState('');

  useEffect(() => {
    // Qualquer alteração em filtros poderia disparar efeitos extras aqui
  }, [search, bpm, keyFilter, category]);

  const filteredBeats = useMemo(() => {
    return BEATS.filter((beat) => {
      const term = search.toLowerCase();
      if (
        term &&
        !beat.name.toLowerCase().includes(term) &&
        !beat.category.toLowerCase().includes(term)
      ) {
        return false;
      }

      if (category && beat.category !== category) return false;
      if (keyFilter && beat.key !== keyFilter) return false;

      if (bpm) {
        const n = beat.bpm;
        if (bpm === '90' && n > 90) return false;
        if (bpm === '110' && (n < 91 || n > 110)) return false;
        if (bpm === '130' && (n < 111 || n > 130)) return false;
        if (bpm === '131' && n <= 130) return false;
      }

      return true;
    });
  }, [search, bpm, keyFilter, category]);

  const handleTogglePlay = (beat) => {
    if (currentBeatId === beat.id) {
      setIsPlaying((v) => !v);
    } else {
      setCurrentBeatId(beat.id);
      setIsPlaying(true);
    }
  };

  return (
    <div className="space-y-5">
      <section className="space-y-2">
        <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight">
          Beats prontos para o drop.
        </h1>
        <p className="text-sm text-neutral-400 max-w-xl">
          Explore o catálogo da RetroBeats, O Beat que te fará tirar o primeiro Benga encontras aqui!
        </p>
      </section>

      <FiltersBar
        search={search}
        setSearch={setSearch}
        bpm={bpm}
        setBpm={setBpm}
        keyFilter={keyFilter}
        setKeyFilter={setKeyFilter}
        category={category}
        setCategory={setCategory}
      />

      <BeatGrid
        beats={filteredBeats}
        currentBeatId={currentBeatId}
        isPlaying={isPlaying}
        onTogglePlay={handleTogglePlay}
        onAddToCart={addToCart}
      />
    </div>
  );
}
