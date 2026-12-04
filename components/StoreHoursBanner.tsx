'use client';

import { useEffect, useState } from 'react';
import { HOURS_TEXT, isStoreOpen } from '../lib/storeHours';

// Retorna true/false só depois de montar (evita diferença entre o HTML estático e o navegador).
export function useStoreOpen(): boolean | null {
  const [open, setOpen] = useState<boolean | null>(null);
  useEffect(() => {
    const update = () => setOpen(isStoreOpen());
    update();
    const id = setInterval(update, 60_000);
    return () => clearInterval(id);
  }, []);
  return open;
}

export default function StoreHoursBanner() {
  const open = useStoreOpen();
  if (open !== false) return null;
  return (
    <div className="mb-4 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-2 text-xs leading-5 text-amber-900 sm:text-sm">
      <strong>Fechado agora.</strong> Atendemos {HOURS_TEXT} (horário de Manaus). Pode montar o pedido: respondemos
      quando abrirmos.
    </div>
  );
}
