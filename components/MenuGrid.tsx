'use client';

import { useMemo, useState } from 'react';
import CategoryAccordion from './CategoryAccordion';
import { useProductStore } from '../store/productStore';
import { Category } from '../types/product';

const categories: Category[] = [
  'Pastéis Salgados',
  'Pastéis Doces',
  'Saltenhas',
  'Bebidas',
  'Sucos Naturais'
];

const getMinPrice = (priceP?: number, priceG?: number): number => {
  if (priceP !== undefined && priceG !== undefined) {
    return Math.min(priceP, priceG);
  }
  return priceP ?? priceG ?? 0;
};

// Ignora maiúsculas e acentos na busca (ex.: "calabresa", "Pastéis").
const normalize = (text: string) =>
  text.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();

const categoryId = (category: string) => `categoria-${normalize(category).replace(/\s+/g, '-')}`;

export default function MenuGrid() {
  const products = useProductStore((state) => state.products);
  const [query, setQuery] = useState('');
  const [openCategories, setOpenCategories] = useState<Record<string, boolean>>({
    'Pastéis Salgados': true
  });

  const searching = normalize(query) !== '';

  const grouped = useMemo(() => {
    const q = normalize(query);
    return categories.map((category) => ({
      category,
      items: products
        .filter((product) => product.category === category)
        .filter(
          (product) =>
            q === '' || normalize(`${product.name} ${product.description ?? ''}`).includes(q)
        )
        .sort((a, b) => getMinPrice(a.priceP, a.priceG) - getMinPrice(b.priceP, b.priceG))
    }));
  }, [products, query]);

  const visibleGroups = searching ? grouped.filter((group) => group.items.length > 0) : grouped;

  const goToCategory = (category: string) => {
    setQuery('');
    setOpenCategories((current) => ({ ...current, [category]: true }));
    // Espera o acordeão abrir antes de rolar até ele.
    setTimeout(() => {
      document.getElementById(categoryId(category))?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 50);
  };

  return (
    <div className="space-y-4">
      <div className="sticky top-0 z-30 -mx-4 space-y-3 bg-[#f8fafc]/95 px-4 pb-3 pt-2 backdrop-blur sm:-mx-6 sm:px-6 xl:mx-0 xl:px-0">
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Buscar no cardápio (ex.: calabresa, suco)"
          aria-label="Buscar no cardápio"
          className="w-full rounded-3xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
        />
        <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => goToCategory(category)}
              className="flex-shrink-0 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition hover:border-orange-300 hover:text-orange-700"
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {searching && visibleGroups.length === 0 && (
        <p className="rounded-3xl border border-slate-200 bg-white px-5 py-6 text-sm text-slate-600">
          Nenhum item encontrado para “{query}”. Tente outro nome.
        </p>
      )}

      {visibleGroups.map((group) => (
        <CategoryAccordion
          key={group.category}
          id={categoryId(group.category)}
          category={group.category}
          items={group.items}
          isOpen={searching || !!openCategories[group.category]}
          onToggle={() =>
            setOpenCategories((current) => ({ ...current, [group.category]: !current[group.category] }))
          }
        />
      ))}
    </div>
  );
}
