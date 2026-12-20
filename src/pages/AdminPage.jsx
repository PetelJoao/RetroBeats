import React, { useState } from 'react';
import {
  UploadCloud,
  Save,
  Music2,
  LogOut,
  Plus,
  Edit2,
  Trash2,
  AlertTriangle,
  ChevronRight,
  Loader2,
} from 'lucide-react';

const ALL_KEYS = [
  'C',
  'Cm',
  'C#',
  'C#m',
  'D',
  'Dm',
  'D#',
  'D#m',
  'E',
  'Em',
  'F',
  'Fm',
  'F#',
  'F#m',
  'G',
  'Gm',
  'G#',
  'G#m',
  'A',
  'Am',
  'A#',
  'A#m',
  'B',
  'Bm',
];

const CATEGORIES = ['Trap', 'BoomBap', 'Drill', 'R&B', 'Afro'];

const INITIAL_BEATS = [
  {
    id: 1,
    name: 'Midnight Vibes',
    bpm: 140,
    key: 'Fm',
    category: 'Trap',
    price: 79.9,
    fileName: 'midnight-vibes.mp3',
  },
  {
    id: 2,
    name: 'Golden Era',
    bpm: 92,
    key: 'Cm',
    category: 'BoomBap',
    price: 59.9,
    fileName: 'golden-era.wav',
  },
];

function formatPriceBRL(value) {
  if (Number.isNaN(value)) return 'R$ 0,00';
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    minimumFractionDigits: 2,
  }).format(value);
}

export default function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const [loginForm, setLoginForm] = useState({
    email: '',
    password: '',
  });
  const [loginError, setLoginError] = useState('');

  const [beats, setBeats] = useState(INITIAL_BEATS);
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    name: '',
    bpm: '',
    key: '',
    category: '',
    price: '',
    file: null,
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [beatToDelete, setBeatToDelete] = useState(null);

  const beatsCount = beats.length;

  const baseInput =
    'input-field bg-black/70 border border-neutral-800/70 focus:border-[#dc2626] focus:ring-0 text-sm placeholder:text-neutral-500';
  const baseSelect =
    'select-field bg-black/70 border border-neutral-800/70 focus:border-[#dc2626] focus:ring-0 text-sm';

  function handleLoginChange(e) {
    const { name, value } = e.target;
    setLoginForm((prev) => ({ ...prev, [name]: value }));
    setLoginError('');
  }

  function handleLoginSubmit(e) {
    e.preventDefault();

    if (!loginForm.email.trim() || !loginForm.password.trim()) {
      setLoginError('Preencha email e senha para entrar (mock).');
      return;
    }

    // Mock simples: qualquer combinação é aceita
    setIsAuthenticated(true);
  }

  function handleLogout() {
    setIsAuthenticated(false);
    setLoginForm({ email: '', password: '' });
  }

  function handleFormChange(e) {
    const { name, value, files, type } = e.target;

    if (name === 'file') {
      const file = files && files[0] ? files[0] : null;
      setForm((prev) => ({ ...prev, file }));
      setErrors((prev) => ({ ...prev, file: '' }));
      return;
    }

    const finalValue = type === 'number' ? value : value;

    setForm((prev) => ({
      ...prev,
      [name]: finalValue,
    }));

    setErrors((prev) => ({ ...prev, [name]: '' }));
  }

  function resetForm() {
    setForm({
      name: '',
      bpm: '',
      key: '',
      category: '',
      price: '',
      file: null,
    });
    setEditingId(null);
    setErrors({});
  }

  function validateForm() {
    const newErrors = {};

    if (!form.name.trim()) newErrors.name = 'Nome é obrigatório.';

    const bpmNumber = Number(form.bpm);
    if (!form.bpm) newErrors.bpm = 'BPM é obrigatório.';
    else if (Number.isNaN(bpmNumber) || bpmNumber <= 0)
      newErrors.bpm = 'Informe um BPM válido.';

    if (!form.key) newErrors.key = 'Selecione a chave musical.';

    if (!form.category) newErrors.category = 'Selecione a categoria.';

    const priceNumber = Number(form.price);
    if (!form.price) newErrors.price = 'Preço é obrigatório.';
    else if (Number.isNaN(priceNumber) || priceNumber <= 0)
      newErrors.price = 'Informe um preço válido.';

    if (!form.file && !editingId)
      newErrors.file = 'Selecione um arquivo de áudio.';

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (!validateForm()) return;

    setIsSubmitting(true);

    setTimeout(() => {
      const bpmNumber = Number(form.bpm);
      const priceNumber = Number(form.price);

      if (editingId) {
        setBeats((prev) =>
          prev.map((beat) =>
            beat.id === editingId
              ? {
                  ...beat,
                  name: form.name.trim(),
                  bpm: bpmNumber,
                  key: form.key,
                  category: form.category,
                  price: priceNumber,
                  fileName: form.file?.name || beat.fileName,
                }
              : beat,
          ),
        );
      } else {
        const newBeat = {
          id: Date.now(),
          name: form.name.trim(),
          bpm: bpmNumber,
          key: form.key,
          category: form.category,
          price: priceNumber,
          fileName: form.file ? form.file.name : '',
        };

        setBeats((prev) => [newBeat, ...prev]);
      }

      resetForm();
      setIsSubmitting(false);
    }, 600);
  }

  function handleEdit(beat) {
    setEditingId(beat.id);
    setForm({
      name: beat.name,
      bpm: String(beat.bpm),
      key: beat.key,
      category: beat.category,
      price: String(beat.price),
      file: null,
    });
    setErrors({});
  }

  function handleRequestDelete(beat) {
    setBeatToDelete(beat);
    setShowDeleteModal(true);
  }

  function handleConfirmDelete() {
    if (!beatToDelete) return;

    setBeats((prev) => prev.filter((b) => b.id !== beatToDelete.id));

    if (editingId === beatToDelete.id) {
      resetForm();
    }

    setShowDeleteModal(false);
    setBeatToDelete(null);
  }

  function handleCancelDelete() {
    setShowDeleteModal(false);
    setBeatToDelete(null);
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-[calc(100vh-5rem)] flex items-center justify-center bg-[#050505]">
        <div className="w-full max-w-md px-4">
          <div className="rounded-3xl border border-neutral-900 bg-black/80 shadow-[0_0_60px_rgba(0,0,0,0.9)] p-6 sm:p-8 relative overflow-hidden">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(220,38,38,0.16),_transparent_55%)]" />

            <div className="relative">
              <div className="flex items-center gap-3 mb-6">
                <div className="h-10 w-10 rounded-2xl bg-[#dc2626] flex items-center justify-center shadow-[0_0_25px_rgba(220,38,38,0.7)]">
                  <Music2 className="h-5 w-5 text-white" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.22em] text-neutral-500">
                    Área Administrativa
                  </p>
                  <h1 className="text-xl sm:text-2xl font-semibold tracking-tight">
                    Painel RetroBeats
                  </h1>
                </div>
              </div>

              <form onSubmit={handleLoginSubmit} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-xs text-neutral-300">Email</label>
                  <input
                    type="email"
                    name="email"
                    autoComplete="email"
                    className={baseInput}
                    placeholder="admin@retrobeats.com"
                    value={loginForm.email}
                    onChange={handleLoginChange}
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs text-neutral-300">Senha</label>
                  <input
                    type="password"
                    name="password"
                    autoComplete="current-password"
                    className={baseInput}
                    placeholder="••••••••"
                    value={loginForm.password}
                    onChange={handleLoginChange}
                  />
                </div>

                {loginError && (
                  <p className="text-xs text-red-500 flex items-center gap-1.5">
                    <AlertTriangle className="h-3.5 w-3.5" />
                    {loginError}
                  </p>
                )}

                <button
                  type="submit"
                  className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#dc2626] px-4 py-2.5 text-sm font-medium text-white shadow-[0_0_25px_rgba(220,38,38,0.55)] transition-colors hover:bg-[#b91c1c] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#dc2626]/80 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
                >
                  Entrar
                  <ChevronRight className="h-4 w-4" />
                </button>

                <p className="pt-1 text-[11px] text-neutral-500">
                  Login totalmente mock. Qualquer email e senha são aceitos
                  apenas para demonstrar o fluxo visual.
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-5rem)] bg-[#050505] text-neutral-100 rounded-3xl border border-neutral-900 overflow-hidden shadow-[0_0_80px_rgba(0,0,0,0.9)] flex flex-col md:flex-row">
      {/* Sidebar */}
      <aside className="w-full md:w-60 lg:w-64 border-b md:border-b-0 md:border-r border-neutral-900 bg-black/80 backdrop-blur-xl flex md:flex-col items-center md:items-stretch justify-between md:justify-start gap-4 px-4 py-3 md:py-5">
        <div className="flex items-center gap-3 md:mb-8">
          <div className="h-9 w-9 rounded-2xl bg-[#dc2626] flex items-center justify-center shadow-[0_0_25px_rgba(220,38,38,0.7)]">
            <Music2 className="h-5 w-5 text-white" />
          </div>
          <div className="flex flex-col leading-tight">
            <span className="text-xs uppercase tracking-[0.22em] text-neutral-500">
              RetroBeats
            </span>
            <span className="text-sm font-semibold">Admin Panel</span>
          </div>
        </div>

        <nav className="hidden md:flex flex-col gap-1 text-sm flex-1">
          <button
            type="button"
            className="flex items-center gap-2 rounded-xl px-3 py-2 bg-[#111111] text-white border border-neutral-800"
          >
            <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#dc2626]/10 text-[11px] text-[#dc2626]">
              ●
            </span>
            Dashboard
          </button>
          <button
            type="button"
            className="flex items-center gap-2 rounded-xl px-3 py-2 text-neutral-300 hover:text-white hover:bg-white/5 transition-colors"
          >
            <Plus className="h-4 w-4" />
            Cadastrar Beat
          </button>
          <button
            type="button"
            className="flex items-center gap-2 rounded-xl px-3 py-2 text-neutral-300 hover:text-white hover:bg-white/5 transition-colors"
          >
            <Music2 className="h-4 w-4" />
            Lista de Beats
          </button>
        </nav>

        <button
          type="button"
          onClick={handleLogout}
          className="inline-flex items-center gap-2 rounded-xl border border-neutral-800 bg-black/70 px-3 py-2 text-xs font-medium text-neutral-300 hover:border-[#dc2626] hover:text-white hover:bg-[#111111] transition-colors"
        >
          <LogOut className="h-4 w-4" />
          Logout
        </button>
      </aside>

      {/* Conteúdo principal */}
      <div className="flex-1 flex flex-col bg-gradient-to-br from-black/90 via-black/90 to-[#050505]">
        {/* Header */}
        <header className="border-b border-neutral-900 px-4 sm:px-6 py-4 flex items-center justify-between gap-4">
          <div>
            <p className="text-[11px] uppercase tracking-[0.28em] text-neutral-500 mb-1">
              Painel RetroBeats
            </p>
            <h2 className="text-lg sm:text-xl font-semibold tracking-tight">
              Dashboard Administrativa
            </h2>
          </div>
          <div className="flex items-center gap-3">
            <div className="rounded-2xl border border-neutral-800 bg-black/70 px-3 py-2 flex flex-col text-xs">
              <span className="text-neutral-400 mb-0.5">Beats cadastrados</span>
              <span className="text-lg font-semibold text-[#dc2626]">
                {beatsCount.toString().padStart(2, '0')}
              </span>
            </div>
            <div className="hidden sm:flex items-center gap-2 rounded-2xl border border-[#dc2626]/30 bg-[#dc2626]/10 px-3 py-2 text-xs text-[#fca5a5]">
              <span className="h-2 w-2 rounded-full bg-[#dc2626] animate-pulse" />
              Sessão mock apenas para layout.
            </div>
          </div>
        </header>

        {/* Toolbar mobile */}
        <div className="flex md:hidden items-center gap-2 px-4 pt-3 text-xs">
          <span className="inline-flex items-center gap-1 rounded-full border border-neutral-800 bg-black/70 px-2 py-1 text-neutral-300">
            <span className="h-1.5 w-1.5 rounded-full bg-[#dc2626]" />
            Dashboard
          </span>
          <span className="inline-flex items-center gap-1 rounded-full border border-neutral-800 bg-black/70 px-2 py-1 text-neutral-400">
            <Plus className="h-3 w-3" />
            Novo Beat
          </span>
        </div>

        {/* Conteúdo: formulário + lista */}
        <div className="flex-1 px-4 sm:px-6 pb-6 pt-4 flex flex-col lg:flex-row gap-5 lg:gap-6">
          {/* Formulário de cadastro */}
          <section className="w-full lg:w-1/2">
            <div className="rounded-2xl border border-neutral-900 bg-black/70 p-4 sm:p-5 shadow-[0_0_40px_rgba(0,0,0,0.6)]">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-sm font-medium">Cadastrar Beat</h3>
                  <p className="text-xs text-neutral-500">
                    Preencha os campos para publicar um novo beat no marketplace.
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full border border-[#dc2626]/40 bg-[#dc2626]/10 px-2.5 py-1 text-[11px] text-[#fecaca]">
                  <UploadCloud className="h-3.5 w-3.5" />
                  Upload mock
                </span>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-xs text-neutral-300">Nome</label>
                  <input
                    type="text"
                    name="name"
                    className={`${baseInput} ${
                      errors.name ? 'border-red-500/80 focus:border-red-500' : ''
                    }`}
                    placeholder="Ex: Midnight Skyline"
                    value={form.name}
                    onChange={handleFormChange}
                  />
                  {errors.name && (
                    <p className="text-[11px] text-red-500">{errors.name}</p>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <label className="text-xs text-neutral-300">BPM</label>
                    <input
                      type="number"
                      name="bpm"
                      className={`${baseInput} ${
                        errors.bpm
                          ? 'border-red-500/80 focus:border-red-500'
                          : ''
                      }`}
                      placeholder="Ex: 140"
                      value={form.bpm}
                      onChange={handleFormChange}
                    />
                    {errors.bpm && (
                      <p className="text-[11px] text-red-500">{errors.bpm}</p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs text-neutral-300">
                      Chave (Key)
                    </label>
                    <select
                      name="key"
                      className={`${baseSelect} ${
                        errors.key
                          ? 'border-red-500/80 focus:border-red-500'
                          : ''
                      }`}
                      value={form.key}
                      onChange={handleFormChange}
                    >
                      <option value="">Selecione a chave</option>
                      {ALL_KEYS.map((k) => (
                        <option key={k} value={k}>
                          {k}
                        </option>
                      ))}
                    </select>
                    {errors.key && (
                      <p className="text-[11px] text-red-500">{errors.key}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <label className="text-xs text-neutral-300">Categoria</label>
                    <select
                      name="category"
                      className={`${baseSelect} ${
                        errors.category
                          ? 'border-red-500/80 focus:border-red-500'
                          : ''
                      }`}
                      value={form.category}
                      onChange={handleFormChange}
                    >
                      <option value="">Selecione</option>
                      {CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                    {errors.category && (
                      <p className="text-[11px] text-red-500">
                        {errors.category}
                      </p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs text-neutral-300">Preço (R$)</label>
                    <input
                      type="number"
                      name="price"
                      min="0"
                      step="0.01"
                      className={`${baseInput} ${
                        errors.price
                          ? 'border-red-500/80 focus:border-red-500'
                          : ''
                      }`}
                      placeholder="Ex: 79,90"
                      value={form.price}
                      onChange={handleFormChange}
                    />
                    {errors.price && (
                      <p className="text-[11px] text-red-500">{errors.price}</p>
                    )}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs text-neutral-300">
                    Upload de áudio
                  </label>
                  <label
                    className={`flex items-center justify-between gap-3 cursor-pointer rounded-2xl border border-dashed bg-black/70 px-4 py-3 text-xs text-neutral-300 transition-colors ${
                      errors.file
                        ? 'border-red-500/80 hover:border-red-400'
                        : 'border-neutral-700 hover:border-[#dc2626]'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <UploadCloud
                        className={`h-4 w-4 ${
                          errors.file ? 'text-red-400' : 'text-[#dc2626]'
                        }`}
                      />
                      <span className="truncate max-w-[180px] sm:max-w-xs">
                        {form.file
                          ? form.file.name
                          : editingId
                          ? 'Manter arquivo atual ou selecionar outro'
                          : 'Selecione um arquivo .mp3 / .wav'}
                      </span>
                    </div>
                    <input
                      type="file"
                      name="file"
                      className="hidden"
                      accept="audio/*"
                      onChange={handleFormChange}
                    />
                  </label>
                  {errors.file && (
                    <p className="text-[11px] text-red-500">{errors.file}</p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="mt-1 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#dc2626] px-4 py-2.5 text-sm font-medium text-white shadow-[0_0_30px_rgba(220,38,38,0.65)] transition-colors hover:bg-[#b91c1c] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Publicando...
                    </>
                  ) : (
                    <>
                      <Save className="h-4 w-4" />
                      {editingId ? 'Atualizar Beat' : 'Publicar Beat'}
                    </>
                  )}
                </button>

                <p className="text-[11px] text-neutral-500">
                  Toda a persistência é local (estado do React). Integração real
                  com API pode reutilizar este layout.
                </p>
              </form>
            </div>
          </section>

          {/* Lista de beats */}
          <section className="w-full lg:w-1/2">
            <div className="rounded-2xl border border-neutral-900 bg-black/70 p-4 sm:p-5 h-full flex flex-col">
              <div className="flex items-center justify-between mb-4 gap-3">
                <div>
                  <h3 className="text-sm font-medium">Lista de Beats</h3>
                  <p className="text-xs text-neutral-500">
                    Gerencie rapidamente o catálogo disponível na loja.
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full border border-neutral-800 bg-neutral-900 px-2.5 py-1 text-[11px] text-neutral-300">
                  <Music2 className="h-3.5 w-3.5 text-[#dc2626]" />
                  {beatsCount} itens
                </span>
              </div>

              <div className="flex-1 overflow-auto custom-scrollbar">
                {beats.length === 0 ? (
                  <div className="flex h-40 items-center justify-center text-xs text-neutral-500 border border-dashed border-neutral-800 rounded-2xl">
                    Nenhum beat cadastrado ainda. Comece adicionando um no
                    formulário ao lado.
                  </div>
                ) : (
                  <div className="space-y-3">
                    {beats.map((beat) => (
                      <div
                        key={beat.id}
                        className="flex flex-col sm:flex-row sm:items-center gap-3 rounded-2xl border border-neutral-800 bg-neutral-950/80 px-3.5 py-2.5 hover:border-[#dc2626] hover:bg-neutral-900/90 transition-colors"
                      >
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="truncate text-sm font-medium">
                              {beat.name}
                            </span>
                            {editingId === beat.id && (
                              <span className="rounded-full bg-[#dc2626]/10 px-2 py-0.5 text-[10px] uppercase tracking-[0.16em] text-[#fecaca]">
                                Editando
                              </span>
                            )}
                          </div>
                          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-neutral-400">
                            <span>{beat.bpm} BPM</span>
                            <span>Key {beat.key}</span>
                            <span>{beat.category}</span>
                            <span className="text-[#fed7d7] font-medium">
                              {formatPriceBRL(beat.price)}
                            </span>
                            {beat.fileName && (
                              <span className="truncate max-w-[140px] text-neutral-500">
                                {beat.fileName}
                              </span>
                            )}
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => handleEdit(beat)}
                            className="inline-flex items-center justify-center rounded-xl border border-neutral-700 bg-black/60 px-2.5 py-1.5 text-[11px] text-neutral-200 hover:border-[#6366f1] hover:text-white hover:bg-gradient-to-r hover:from-black hover:via-[#111827] hover:to-black transition-colors"
                          >
                            <Edit2 className="h-3.5 w-3.5 mr-1" />
                            Editar
                          </button>
                          <button
                            type="button"
                            onClick={() => handleRequestDelete(beat)}
                            className="inline-flex items-center justify-center rounded-xl border border-[#7f1d1d] bg-[#450a0a] px-2.5 py-1.5 text-[11px] text-red-100 hover:bg-[#7f1d1d] hover:border-red-600 transition-colors"
                          >
                            <Trash2 className="h-3.5 w-3.5 mr-1" />
                            Excluir
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </section>
        </div>

        {/* Modal de confirmação de exclusão */}
        {showDeleteModal && beatToDelete && (
          <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/70 backdrop-blur-sm">
            <div className="w-full max-w-sm rounded-2xl border border-neutral-800 bg-black/90 p-5 shadow-[0_0_40px_rgba(0,0,0,0.9)] animate-[fadeIn_0.18s_ease-out]">
              <div className="flex items-start gap-3 mb-4">
                <div className="mt-0.5 rounded-full bg-[#450a0a] p-1.5">
                  <AlertTriangle className="h-4 w-4 text-red-400" />
                </div>
                <div>
                  <h4 className="text-sm font-medium mb-1">
                    Confirmar exclusão
                  </h4>
                  <p className="text-xs text-neutral-400">
                    Tem certeza que deseja excluir o beat{' '}
                    <span className="font-medium text-neutral-200">
                      {beatToDelete.name}
                    </span>
                    ? Essa ação não pode ser desfeita (mock apenas visual).
                  </p>
                </div>
              </div>

              <div className="flex justify-end gap-2 text-xs">
                <button
                  type="button"
                  onClick={handleCancelDelete}
                  className="inline-flex items-center justify-center rounded-xl border border-neutral-700 bg-black/70 px-3 py-1.5 text-neutral-300 hover:bg-neutral-900 hover:text-white transition-colors"
                >
                  Cancelar
                </button>
                <button
                  type="button"
                  onClick={handleConfirmDelete}
                  className="inline-flex items-center justify-center rounded-xl border border-[#7f1d1d] bg-[#450a0a] px-3 py-1.5 text-red-100 hover:bg-[#7f1d1d] hover:border-red-600 transition-colors"
                >
                  Excluir beat
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
