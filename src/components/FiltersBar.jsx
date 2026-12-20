import React from 'react';

export default function FiltersBar({
  search,
  setSearch,
  bpm,
  setBpm,
  keyFilter,
  setKeyFilter,
  category,
  setCategory,
}) {
  return (
    <section className="glass-panel rounded-2xl p-4 sm:p-5 mb-6">
      <div className="flex flex-col md:flex-row gap-3 md:items-center justify-between">
        <div className="flex-1">
          <input
            type="text"
            className="input-field"
            placeholder="Buscar por nome ou estilo..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 md:w-[420px]">
          <select
            className="select-field"
            value={bpm}
            onChange={(e) => setBpm(e.target.value)}
          >
            <option value="">BPM</option>
            <option value="90">≤ 90</option>
            <option value="110">91 - 110</option>
            <option value="130">111 - 130</option>
            <option value="131">&gt; 130</option>
          </select>
          <select
            className="select-field"
            value={keyFilter}
            onChange={(e) => setKeyFilter(e.target.value)}
          >
            <option value="">Chave</option>
            <option value="Cm">Cm</option>
            <option value="Dm">Dm</option>
            <option value="Em">Em</option>
            <option value="Fm">Fm</option>
            <option value="Gm">Gm</option>
          </select>
          <select
            className="select-field col-span-2 sm:col-span-1"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="">Categoria</option>
            <option value="Trap">Trap</option>
            <option value="Boombap">Boombap</option>
            <option value="Drill">Drill</option>
            <option value="R&B">R&B</option>
          </select>
        </div>
      </div>
    </section>
  );
}

