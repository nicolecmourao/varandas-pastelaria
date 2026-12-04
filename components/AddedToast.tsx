'use client';

import { useEffect, useState } from 'react';
import { useProductStore } from '../store/productStore';

// Aviso rápido "X adicionado ao carrinho" quando um item entra no pedido.
export default function AddedToast() {
  const lastAdded = useProductStore((state) => state.lastAdded);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!lastAdded) return;
    setVisible(true);
    const id = setTimeout(() => setVisible(false), 2200);
    return () => clearTimeout(id);
  }, [lastAdded]);

  if (!visible || !lastAdded) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="pointer-events-none fixed left-1/2 top-4 z-[60] w-[calc(100%-2rem)] max-w-sm -translate-x-1/2 rounded-2xl bg-slate-900 px-4 py-3 text-center text-sm font-medium text-white shadow-lg"
    >
      ✓ {lastAdded.label} adicionado ao carrinho
    </div>
  );
}
