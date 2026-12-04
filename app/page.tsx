'use client';

import AddedToast from '../components/AddedToast';
import CartSummary from '../components/CartSummary';
import CheckoutPanel from '../components/CheckoutPanel';
import FloatingCartButton from '../components/FloatingCartButton';
import MenuGrid from '../components/MenuGrid';
import StoreHoursBanner from '../components/StoreHoursBanner';
import { ProductProvider, useProductStore } from '../store/productStore';

function PageContent() {
  const cart = useProductStore((state) => state.cart);

  return (
    <main className="min-h-screen bg-[#f8fafc] px-4 py-6 pb-24 sm:px-6 xl:pb-6">
      <div className="mx-auto max-w-6xl">
        <StoreHoursBanner />
        <section className="mb-5 flex items-center gap-4 rounded-[28px] border border-slate-200/80 bg-white/90 p-4 shadow-soft sm:gap-8 sm:p-6">
          <img
            src="/logo-varandas.png"
            alt="Varandas Pastelaria"
            width={120}
            height={64}
            className="h-16 w-auto flex-shrink-0 sm:h-24"
          />
          <div className="min-w-0">
            <h1 className="text-xl font-semibold text-slate-950 sm:text-3xl">Faça seu pedido</h1>
            <p className="mt-1 text-sm leading-5 text-slate-600 sm:text-base">
              Escolha seus pastéis, sucos e bebidas e envie o pedido pelo WhatsApp. Taxa de entrega calculada pelo bairro.
            </p>
          </div>
        </section>

        <div className="grid gap-6 xl:grid-cols-[1.8fr_1fr]">
          <section className="min-w-0 space-y-6">
            <MenuGrid />
          </section>
          <aside
            id="order-area"
            className="space-y-6 xl:sticky xl:top-4 xl:max-h-[calc(100vh-2rem)] xl:self-start xl:overflow-y-auto"
          >
            <div id="cart-section">
              <CartSummary />
            </div>
            {cart.length > 0 && <CheckoutPanel />}
          </aside>
        </div>
      </div>
      <FloatingCartButton />
      <AddedToast />
    </main>
  );
}

export default function Home() {
  return (
    <ProductProvider>
      <PageContent />
    </ProductProvider>
  );
}
