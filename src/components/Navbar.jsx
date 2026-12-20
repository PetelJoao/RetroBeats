import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingCart, Settings } from 'lucide-react';
import { useCart } from '../state/CartContext';

export default function Navbar() {
  const { items, toggleCart } = useCart();
  const location = useLocation();
  const isAdmin = location.pathname.startsWith('/admin');

  const count = items.length;

  return (
    <header className="border-b border-neutral-900 bg-black/80 backdrop-blur-lg">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-10 py-4 flex items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-full bg-accent flex items-center justify-center text-xs font-bold tracking-tight">
            RB
          </div>
          <div className="flex flex-col leading-tight">
            <span className="font-semibold text-lg tracking-tight">
              RetroBeats
            </span>
            <span className="text-[11px] text-neutral-400 uppercase tracking-[0.2em]">
              Beat Store
            </span>
          </div>
        </Link>

        <div className="flex items-center gap-3">
          <Link
            to={isAdmin ? '/' : '/admin'}
            className="hidden sm:inline-flex items-center gap-1.5 text-xs sm:text-sm text-neutral-300 hover:text-white px-3 py-1.5 rounded-full border border-neutral-800 hover:border-accent transition-colors"
          >
            <Settings className="h-4 w-4" />
            {isAdmin ? 'Loja' : 'Admin'}
          </Link>

          <button
            type="button"
            onClick={toggleCart}
            className="relative inline-flex items-center justify-center rounded-full bg-neutral-900 border border-neutral-800 p-2 hover:border-accent hover:bg-neutral-800 transition-colors"
          >
            <ShoppingCart className="h-5 w-5 text-accent" />
            {count > 0 && (
              <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] rounded-full bg-accent text-[10px] font-semibold flex items-center justify-center px-1">
                {count}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}

