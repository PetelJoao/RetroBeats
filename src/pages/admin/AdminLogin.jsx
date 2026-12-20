import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Music2, AlertTriangle, ChevronRight } from 'lucide-react';
import { loginWithEmailPassword } from '../../services/authService';

export default function AdminLogin() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from || '/admin';

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setError('');
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');

    if (!form.email.trim() || !form.password.trim()) {
      setError('Preencha email e senha.');
      return;
    }

    setLoading(true);
    try {
      await loginWithEmailPassword(form.email, form.password);
      navigate(from, { replace: true });
    } catch (err) {
      setError(err.message || 'Falha ao autenticar.');
    } finally {
      setLoading(false);
    }
  }

  const inputBase =
    'input-field bg-black/70 border border-neutral-800/70 focus:border-[#dc2626] focus:ring-0 text-sm placeholder:text-neutral-500';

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
                  Login RetroBeats
                </h1>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs text-neutral-300">Email</label>
                <input
                  type="email"
                  name="email"
                  autoComplete="email"
                  className={inputBase}
                  placeholder="admin@retrobeats.com"
                  value={form.email}
                  onChange={handleChange}
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs text-neutral-300">Senha</label>
                <input
                  type="password"
                  name="password"
                  autoComplete="current-password"
                  className={inputBase}
                  placeholder="••••••••"
                  value={form.password}
                  onChange={handleChange}
                />
              </div>

              {error && (
                <p className="text-xs text-red-500 flex items-center gap-1.5">
                  <AlertTriangle className="h-3.5 w-3.5" />
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#dc2626] px-4 py-2.5 text-sm font-medium text-white shadow-[0_0_25px_rgba(220,38,38,0.55)] transition-colors hover:bg-[#b91c1c] disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#dc2626]/80 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
              >
                {loading ? 'Entrando...' : 'Entrar'}
                {!loading && <ChevronRight className="h-4 w-4" />}
              </button>

              <p className="pt-1 text-[11px] text-neutral-500">
                Este login usa Supabase Auth (email e senha). Garanta que o
                usuário admin foi criado no projeto Supabase.
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

