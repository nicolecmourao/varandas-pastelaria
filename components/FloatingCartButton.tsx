'use client';

import { useEffect, useMemo, useState } from 'react';
import { useProductStore } from '../store/productStore';
import { formatCurrency } from '../lib/format';

// Barra fixa embaixo (celular e tablet) com a quantidade de itens e o total.
export default function FloatingCartButton() {
  const cart = useProductStore((state) => state.cart);

  // Esconde a barra enquanto o carrinho/checkout já está na tela (senão ela tapa os campos).
  const [orderAreaVisible, setOrderAreaVisible] = useState(false);
  useEffect(() => {
    const el = document.getElementById('order-area');
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setOrderAreaVisible(entry.isIntersecting), {
      threshold: 0.15
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const totalItems = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );
  const total = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cart]
  );

  if (cart.length === 0 || orderAreaVisible) {
    return null;
  }

  const handleClick = () => {
    document.getElementById('cart-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] xl:hidden">
      <button
        type="button"
        onClick={handleClick}
        className="mx-auto flex w-full max-w-xl items-center justify-between gap-3 rounded-2xl bg-brand-500 px-5 py-3.5 text-white shadow-[0_12px_35px_rgba(214,58,42,0.35)] transition active:scale-[0.99] hover:bg-brand-600"
        aria-label={`Ver carrinho com ${totalItems} item${totalItems === 1 ? '' : 's'}, total R$ ${formatCurrency(total)}`}
      >
        <span className="flex items-center gap-2 text-sm font-semibold">
          <span aria-hidden="true">🛒</span>
          Ver carrinho · {totalItems} {totalItems === 1 ? 'item' : 'itens'}
        </span>
        <span className="text-base font-bold">R$ {formatCurrency(total)}</span>
      </button>
    </div>
  );
}
