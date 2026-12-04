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
    <div className="mb-6 rounded-3xl border border-amber-200 bg-amber-50 px-5 py-4 text-sm text-amber-900">
      <p className="font-semibold">Estamos fechados no momento.</p>
      <p className="mt-1">
        Atendemos {HOURS_TEXT} (horário de Manaus). Você pode montar o pedido agora, mas ele só será
        respondido quando abrirmos.
      </p>
    </div>
  );
}
