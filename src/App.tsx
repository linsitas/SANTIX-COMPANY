/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Footer } from './components/Footer';
import { HeaderNav } from './components/HeaderNav';
import { MobileBottomBar } from './components/MobileBottomBar';
import { OfflineIndicator } from './components/OfflineIndicator';
import { SantixProvider, useSantix } from './context/SantixContext';
import { AccountPage } from './pages/AccountPage';
import { AdminPage } from './pages/AdminPage';
import { BusinessModelsPage } from './pages/BusinessModelsPage';
import { CartPage } from './pages/CartPage';
import { CatalogPage } from './pages/CatalogPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { HomePage } from './pages/HomePage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { SantixExclusivesPage } from './pages/SantixExclusivesPage';

const SantixShell: React.FC = () => {
  const { vistaActual, toast } = useSantix();
  const [drawerAbierto, setDrawerAbierto] = useState(false);

  const renderVista = () => {
    switch (vistaActual) {
      case 'inicio':
        return <HomePage />;
      case 'catalogo':
        return <CatalogPage />;
      case 'producto':
        return <ProductDetailPage />;
      case 'carrito':
        return <CartPage />;
      case 'checkout':
        return <CheckoutPage />;
      case 'cuenta':
        return <AccountPage />;
      case 'stylist':
      case 'club':
      case 'drops':
      case 'wallet':
      case 'prime':
      case 'autenticidad':
      case 'comparador':
      case 'probador':
      case 'escaner':
      case 'ofertas':
        return <SantixExclusivesPage />;
      case 'outfit':
      case 'bundles':
      case 'tradein':
      case 'resale':
      case 'mysterybox':
      case 'ediciones':
      case 'giftcards':
      case 'business':
      case 'marketplace':
        return <BusinessModelsPage />;
      case 'admin':
        return <AdminPage />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#050505] text-white">
      <HeaderNav drawerAbierto={drawerAbierto} setDrawerAbierto={setDrawerAbierto} />

      <main className="flex-1">{renderVista()}</main>

      <Footer />

      <MobileBottomBar onOpenCategories={() => setDrawerAbierto(true)} />
      <OfflineIndicator />

      {toast && (
        <div
          role="status"
          className={`fixed top-20 right-4 z-50 rounded-md border px-4 py-3 text-xs font-medium shadow-xl transition-all ${
            toast.tipo === 'alerta'
              ? 'border-amber-500/50 bg-[#1B160D] text-amber-200'
              : 'border-[#D4AF37]/50 bg-[#141417] text-white'
          }`}
        >
          {toast.mensaje}
        </div>
      )}
    </div>
  );
};

export default function App() {
  return (
    <SantixProvider>
      <SantixShell />
    </SantixProvider>
  );
}
