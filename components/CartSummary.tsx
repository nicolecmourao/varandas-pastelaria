'use client';

import { useMemo } from 'react';
import { useProductStore } from '../store/productStore';
import { formatCurrency } from '../lib/format';

export default function CartSummary() {
  const cart = useProductStore((state) => state.cart);
  const removeItem = useProductStore((state) => state.removeItem);
  const updateQuantity = useProductStore((state) => state.updateQuantity);

  const total = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cart]
  );

  return (
    <section className="rounded-[28px] border border-slate-200/80 bg-white/90 p-5 shadow-soft">
      <div className="mb-6 flex items-center justify-between gap-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-orange-500">Carrinho</p>
          <h2 className="mt-2 text-2xl font-semibold text-slate-950">Seu pedido</h2>
        </div>
        <span className="rounded-full bg-orange-100 px-3 py-1 text-sm font-semibold text-orange-700">
          {cart.length} {cart.length === 1 ? 'item' : 'itens'}
        </span>
      </div>

      <div className="space-y-4">
        {cart.length === 0 ? (
          <p className="text-sm leading-6 text-slate-600">Adicione um item para começar seu pedido.</p>
        ) : (
          cart.map((item) => (
            <div key={item.id} className="rounded-3xl bg-slate-50 px-4 py-3">
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-slate-950">
                    {item.name} • {item.size}
                  </p>
                  {item.addon && (
                    <p className="mt-1 text-xs text-slate-600">
                      Acréscimo: {item.addon.name} (+ R$ {formatCurrency(item.addon.price)})
                    </p>
                  )}
                  {item.observation && (
                    <p className="mt-1 text-xs text-slate-600">Obs: {item.observation}</p>
                  )}
                </div>
                <p className="flex-shrink-0 text-sm font-semibold text-slate-900">
                  R$ {formatCurrency(item.price * item.quantity)}
                </p>
              </div>
              <div className="mt-3 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => removeItem(item.id)}
                  aria-label={`Diminuir quantidade de ${item.name}`}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-slate-200 text-base text-slate-700 transition hover:bg-slate-300"
                >
                  −
                </button>
                <span className="min-w-[1.5rem] text-center text-sm font-semibold text-slate-700">
                  {item.quantity}
                </span>
                <button
                  type="button"
                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  aria-label={`Aumentar quantidade de ${item.name}`}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-orange-500 text-base text-white transition hover:bg-orange-600"
                >
                  +
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      <div className="mt-6 rounded-3xl bg-slate-50 px-4 py-4">
        <div className="flex items-center justify-between text-sm text-slate-600">
          <span>Subtotal</span>
          <strong className="text-base text-slate-950">R$ {formatCurrency(total)}</strong>
        </div>
      </div>
    </section>
  );
}
