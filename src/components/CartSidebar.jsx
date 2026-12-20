import React from 'react';
import { X, Trash2, ArrowRight } from 'lucide-react';
import { useCart } from '../state/CartContext';
import { buildWhatsappUrl, buildWhatsappMessage } from '../utils/whatsapp';

export default function CartSidebar() {
  const { items, removeFromCart, clearCart, total, toggleCart } = useCart();

  const whatsappUrl = buildWhatsappUrl(items, total);
  const previewMsg = buildWhatsappMessage(items, total);

  return (
    <div className="fixed inset-0 z-40 flex justify-end">
      <div
        className="flex-1 bg-black/50"
        onClick={toggleCart}
        aria-hidden="true"
      />
      <aside className="w-full sm:w-96 max-w-full h-full bg-black border-l border-neutral-900 p-5 flex flex-col">
        <header className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-lg font-semibold">Carrinho</h2>
            <p className="text-xs text-neutral-400">
              {items.length} {items.length === 1 ? 'beat' : 'beats'} selecionados
            </p>
          </div>
          <button
            type="button"
            onClick={toggleCart}
            className="rounded-full border border-neutral-800 p-1.5 hover:border-accent hover:bg-neutral-900 transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </header>

        <div className="flex-1 overflow-y-auto space-y-3 pr-1">
          {items.length === 0 ? (
            <p className="text-sm text-neutral-400">
              Seu carrinho está vazio. Adicione alguns beats para começar.
            </p>
          ) : (
            items.map((item) => (
              <div
                key={item.id}
                className="glass-panel rounded-xl px-3 py-2.5 flex items-center gap-3"
              >
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{item.name}</p>
                  <p className="text-[11px] text-neutral-400">
                    {item.category} • {item.bpm} BPM • {item.key}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold">
                    R$ {item.price.toFixed(2).replace('.', ',')}
                  </p>
                  <button
                    type="button"
                    onClick={() => removeFromCart(item.id)}
                    className="mt-1 text-[11px] text-red-400 hover:text-red-300 inline-flex items-center gap-1"
                  >
                    <Trash2 className="h-3 w-3" />
                    Remover
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        <footer className="mt-4 space-y-3">
          <div className="flex items-center justify-between text-sm">
            <span className="text-neutral-400">Total</span>
            <span className="text-base font-semibold">
              R$ {total.toFixed(2).replace('.', ',')}
            </span>
          </div>

          {items.length > 0 && (
            <>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-primary w-full justify-center gap-2"
              >
                Finalizar no WhatsApp
                <ArrowRight className="h-4 w-4" />
              </a>
              <button
                type="button"
                onClick={clearCart}
                className="w-full text-xs text-neutral-400 hover:text-neutral-200 flex items-center justify-center gap-1.5"
              >
                <Trash2 className="h-3 w-3" />
                Limpar carrinho
              </button>
              <div className="bg-neutral-950/80 border border-neutral-900 rounded-lg p-2.5">
                <p className="text-[10px] text-neutral-500 leading-relaxed">
                  Prévia da mensagem:
                  <br />
                  <span className="text-[10px] text-neutral-300">
                    {previewMsg || 'Nenhum beat no carrinho ainda.'}
                  </span>
                </p>
              </div>
            </>
          )}
        </footer>
      </aside>
    </div>
  );
}

