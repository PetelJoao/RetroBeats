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
  Loader2,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useBeats } from '../../hooks/useBeats';
import { logout } from '../../services/authService';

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

function formatPriceBRL(value) {
  if (Number.isNaN(value)) return 'R$ 0,00';
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    minimumFractionDigits: 2,
  }).format(value);
}

export default function AdminDashboard() {
  const navigate = useNavigate();
  const { beats, loading, error, createBeatWithUpload, deleteBeat } = useBeats();

  const [form, setForm] = useState({
    nome: '',
    bpm: '',
    chave: '',
    categoria: '',
    preco: '',
    file: null,
  });

  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const beatsCount = beats.length;

  const baseInput =
    'input-field bg-black/70 border border-neutral-800/70 focus:border-[#dc2626] focus:ring-0 text-sm placeholder:text-neutral-500';
  const baseSelect =
    'select-field bg-black/70 border border-neutral-800/70 focus:border-[#dc2626] focus:ring-0 text-sm';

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
      nome: '',
      bpm: '',
      chave: '',
      categoria: '',
      preco: '',
      file: null,
    });
    setEditingId(null);
    setErrors({});
  }

  function validateForm() {
    const newErrors = {};

    if (!form.nome.trim()) newErrors.nome = 'Nome é obrigatório.';

    const bpmNumber = Number(form.bpm);
    if (!form.bpm) newErrors.bpm = 'BPM é obrigatório.';
    else if (Number.isNaN(bpmNumber) || bpmNumber <= 0)
      newErrors.bpm = 'Informe um BPM válido.';

    if (!form.chave) newErrors.chave = 'Selecione a chave musical.';

    if (!form.categoria) newErrors.categoria = 'Selecione a categoria.';

    const priceNumber = Number(form.preco);
    if (!form.preco) newErrors.preco = 'Preço é obrigatório.';
    else if (Number.isNaN(priceNumber) || priceNumber <= 0)
      newErrors.preco = 'Informe um preço válido.';

    if (!form.file && !editingId)
      newErrors.file = 'Selecione um arquivo de áudio.';

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  }

  async function handleSubmit(e) {
    e.preventDefault();

    if (!validateForm()) return;

    setSubmitting(true);
    try {
      await createBeatWithUpload({
        nome: form.nome.trim(),
        bpm: Number(form.bpm),
        chave: form.chave,
        categoria: form.categoria,
        preco: Number(form.preco),
        file: form.file,
      });
      resetForm();
    } catch {
      // erro já tratado no hook
    } finally {
      setSubmitting(false);
    }
  }

  function handleEdit(beat) {
    setEditingId(beat.id);
    setForm({
      nome: beat.nome,
      bpm: String(beat.bpm),
      chave: beat.chave,
      categoria: beat.categoria,
      preco: String(beat.preco),
      file: null,
    });
    setErrors({});
  }

  async function handleConfirmDelete() {
    if (!deleteTarget) return;

    try {
      await deleteBeat(deleteTarget.id);
      if (editingId === deleteTarget.id) resetForm();
    } finally {
      setDeleteTarget(null);
    }
  }

  async function handleLogout() {
    try {
      await logout();
    } finally {
      navigate('/admin/login', { replace: true });
    }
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
            {error && (
              <div className="hidden sm:flex items-center gap-2 rounded-2xl border border-[#dc2626]/40 bg-[#450a0a] px-3 py-2 text-xs text-red-100">
                <AlertTriangle className="h-3.5 w-3.5" />
                <span className="truncate max-w-[200px]">{error}</span>
              </div>
            )}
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
                    Upload de áudio + dados gravados diretamente no Supabase.
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full border border-[#dc2626]/40 bg-[#dc2626]/10 px-2.5 py-1 text-[11px] text-[#fecaca]">
                  <UploadCloud className="h-3.5 w-3.5" />
                  Storage beats-audio
                </span>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-xs text-neutral-300">Nome</label>
                  <input
                    type="text"
                    name="nome"
                    className={`${baseInput} ${
                      errors.nome ? 'border-red-500/80 focus:border-red-500' : ''
                    }`}
                    placeholder="Ex: Midnight Skyline"
                    value={form.nome}
                    onChange={handleFormChange}
                  />
                  {errors.nome && (
                    <p className="text-[11px] text-red-500">{errors.nome}</p>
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
                      name="chave"
                      className={`${baseSelect} ${
                        errors.chave
                          ? 'border-red-500/80 focus:border-red-500'
                          : ''
                      }`}
                      value={form.chave}
                      onChange={handleFormChange}
                    >
                      <option value="">Selecione a chave</option>
                      {ALL_KEYS.map((k) => (
                        <option key={k} value={k}>
                          {k}
                        </option>
                      ))}
                    </select>
                    {errors.chave && (
                      <p className="text-[11px] text-red-500">{errors.chave}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <label className="text-xs text-neutral-300">Categoria</label>
                    <select
                      name="categoria"
                      className={`${baseSelect} ${
                        errors.categoria
                          ? 'border-red-500/80 focus:border-red-500'
                          : ''
                      }`}
                      value={form.categoria}
                      onChange={handleFormChange}
                    >
                      <option value="">Selecione</option>
                      {CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                    {errors.categoria && (
                      <p className="text-[11px] text-red-500">
                        {errors.categoria}
                      </p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs text-neutral-300">Preço (R$)</label>
                    <input
                      type="number"
                      name="preco"
                      min="0"
                      step="0.01"
                      className={`${baseInput} ${
                        errors.preco
                          ? 'border-red-500/80 focus:border-red-500'
                          : ''
                      }`}
                      placeholder="Ex: 79,90"
                      value={form.preco}
                      onChange={handleFormChange}
                    />
                    {errors.preco && (
                      <p className="text-[11px] text-red-500">{errors.preco}</p>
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
                  disabled={submitting || loading}
                  className="mt-1 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#dc2626] px-4 py-2.5 text-sm font-medium text-white shadow-[0_0_30px_rgba(220,38,38,0.65)] transition-colors hover:bg-[#b91c1c] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {submitting ? (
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
                  Todos os dados são persistidos em Supabase (tabela{' '}
                  <span className="font-mono text-neutral-300">beats</span> e
                  bucket{' '}
                  <span className="font-mono text-neutral-300">
                    beats-audio
                  </span>
                  ).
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
                    Beats carregados diretamente da tabela{' '}
                    <span className="font-mono">beats</span>.
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full border border-neutral-800 bg-neutral-900 px-2.5 py-1 text-[11px] text-neutral-300">
                  <Music2 className="h-3.5 w-3.5 text-[#dc2626]" />
                  {beatsCount} itens
                </span>
              </div>

              <div className="flex-1 overflow-auto custom-scrollbar">
                {loading ? (
                  <div className="flex h-40 items-center justify-center text-xs text-neutral-400">
                    Carregando beats...
                  </div>
                ) : beats.length === 0 ? (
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
                              {beat.nome}
                            </span>
                            {editingId === beat.id && (
                              <span className="rounded-full bg-[#dc2626]/10 px-2 py-0.5 text-[10px] uppercase tracking-[0.16em] text-[#fecaca]">
                                Editando
                              </span>
                            )}
                          </div>
                          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-neutral-400">
                            <span>{beat.bpm} BPM</span>
                            <span>Key {beat.chave}</span>
                            <span>{beat.categoria}</span>
                            <span className="text-[#fed7d7] font-medium">
                              {formatPriceBRL(beat.preco)}
                            </span>
                            {beat.audio_url && (
                              <a
                                href={beat.audio_url}
                                target="_blank"
                                rel="noreferrer"
                                className="truncate max-w-[140px] text-[10px] text-blue-300 hover:text-blue-200 underline-offset-2 hover:underline"
                              >
                                Preview áudio
                              </a>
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
                            onClick={() => setDeleteTarget(beat)}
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
        {deleteTarget && (
          <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/70 backdrop-blur-sm">
            <div className="w-full max-w-sm rounded-2xl border border-neutral-800 bg-black/90 p-5 shadow-[0_0_40px_rgba(0,0,0,0.9)]">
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
                      {deleteTarget.nome}
                    </span>
                    ? Essa ação não pode ser desfeita.
                  </p>
                </div>
              </div>

              <div className="flex justify-end gap-2 text-xs">
                <button
                  type="button"
                  onClick={() => setDeleteTarget(null)}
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

