import React, { useMemo, useState } from 'react';
import {
  Grid,
  Heart,
  Menu,
  Search,
  ShieldCheck,
  ShoppingBag,
  User,
  X,
} from 'lucide-react';
import { useSantix } from '../context/SantixContext';
import { formatearMXN, obtenerSugerenciasBusqueda } from '../services/catalogService';
import type { CategoriaOficial, RutaVista } from '../types/santix';
import { PWAInstallButton } from './PWAInstallButton';
import { ProductVisual } from './ProductVisual';
import { SantixLogo } from './SantixLogo';

const CATEGORIAS_NAV: { label: string; cat: CategoriaOficial }[] = [
  { label: 'Ropa', cat: 'Ropa para hombre' },
  { label: 'Deportivo', cat: 'Ropa deportiva' },
  { label: 'Tenis', cat: 'Tenis' },
  { label: 'Perfumes', cat: 'Perfumes' },
  { label: 'Accesorios', cat: 'Accesorios' },
  { label: 'Calzado', cat: 'Calzado' },
];

export const HeaderNav: React.FC<{
  drawerAbierto: boolean;
  setDrawerAbierto: (v: boolean) => void;
}> = ({ drawerAbierto, setDrawerAbierto }) => {
  const {
    vistaActual,
    navegarA,
    irACategoria,
    productos,
    filtros,
    setFiltros,
    abrirProducto,
    cantidadTotalCarrito,
    usuario,
    comparadorIds,
  } = useSantix();

  const [buscadorAbierto, setBuscadorAbierto] = useState(false);
  const [queryLocal, setQueryLocal] = useState(filtros.busqueda);

  const sugerencias = useMemo(
    () => obtenerSugerenciasBusqueda(productos, queryLocal, 6),
    [productos, queryLocal]
  );

  const ejecutarBusqueda = (e: React.FormEvent) => {
    e.preventDefault();
    setFiltros((prev) => ({
      ...prev,
      busqueda: queryLocal,
      ordenarPor: queryLocal.trim() ? 'relevancia' : prev.ordenarPor,
    }));
    setBuscadorAbierto(false);
    navegarA('catalogo');
  };

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-[#050505]/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          {/* Zona 1: Logotipo */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setDrawerAbierto(true)}
              aria-label="Abrir menú de colecciones y ecosistema"
              className="p-2 text-zinc-300 hover:text-[#D4AF37] transition-colors lg:hidden"
            >
              <Menu className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => navegarA('inicio')}
              className="text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] rounded"
            >
              <SantixLogo />
            </button>
          </div>

          {/* Zona 2: Navegación Principal (Escritorio) */}
          <nav
            aria-label="Navegación principal"
            className="hidden lg:flex items-center gap-4 xl:gap-5 text-xs font-medium tracking-wide text-zinc-300"
          >
            <button
              type="button"
              onClick={() => navegarA('inicio')}
              className={`whitespace-nowrap shrink-0 py-1 transition-colors hover:text-white ${
                vistaActual === 'inicio' ? 'text-[#D4AF37] border-b border-[#D4AF37]' : ''
              }`}
            >
              Inicio
            </button>
            <button
              type="button"
              onClick={() => setDrawerAbierto(true)}
              className="whitespace-nowrap shrink-0 py-1 transition-colors hover:text-[#D4AF37] inline-flex items-center gap-1"
            >
              <Grid className="w-3.5 h-3.5" />
              Colecciones
            </button>
            {CATEGORIAS_NAV.map((item) => {
              const activa = vistaActual === 'catalogo' && filtros.categoria === item.cat;
              return (
                <button
                  key={item.cat}
                  type="button"
                  onClick={() => irACategoria(item.cat)}
                  className={`whitespace-nowrap shrink-0 py-1 transition-colors hover:text-white ${
                    activa ? 'text-[#D4AF37] border-b border-[#D4AF37]' : ''
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zona 3: Acciones */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            <div className="hidden xl:block">
              <PWAInstallButton />
            </div>

            <button
              type="button"
              onClick={() => setBuscadorAbierto((v) => !v)}
              aria-label="Buscar en SANTIX"
              className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-2 text-xs text-zinc-300 hover:bg-white/[0.06] hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              <Search className="w-4 h-4" />
              <span className="hidden md:inline">Buscar</span>
            </button>

            <button
              type="button"
              onClick={() => navegarA('cuenta')}
              aria-label="Favoritos y cuenta"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-md px-2.5 py-2 text-xs text-zinc-300 hover:bg-white/[0.06] hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              <Heart className="w-4 h-4" />
              <span className="tabular-nums text-[11px] text-[#D4AF37]">
                {usuario.favoritosIds.length}
              </span>
            </button>

            <button
              type="button"
              onClick={() => navegarA('cuenta')}
              aria-label="Mi cuenta"
              className={`hidden sm:inline-flex items-center gap-1.5 rounded-md px-2.5 py-2 text-xs transition-colors whitespace-nowrap shrink-0 ${
                vistaActual === 'cuenta'
                  ? 'bg-white/10 text-[#D4AF37]'
                  : 'text-zinc-300 hover:bg-white/[0.06] hover:text-white'
              }`}
            >
              <User className="w-4 h-4" />
              <span className="hidden xl:inline">Cuenta</span>
            </button>

            <button
              type="button"
              onClick={() => navegarA('admin')}
              aria-label="Panel administrativo"
              className={`hidden md:inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1.5 text-xs transition-colors whitespace-nowrap shrink-0 ${
                vistaActual === 'admin'
                  ? 'border-[#D4AF37] bg-[#D4AF37]/15 text-[#D4AF37]'
                  : 'border-white/15 text-zinc-300 hover:border-[#D4AF37]/50 hover:text-white'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Admin</span>
            </button>

            <button
              type="button"
              onClick={() => navegarA('carrito')}
              aria-label="Carrito de compras"
              className="inline-flex items-center gap-1.5 rounded-md bg-[#D4AF37] px-3 py-2 text-xs font-semibold text-[#050505] hover:bg-[#E5C158] transition-colors whitespace-nowrap shrink-0"
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="tabular-nums">{cantidadTotalCarrito}</span>
            </button>
          </div>
        </div>

        {/* Barra de Búsqueda Expandible con Sugerencias */}
        {buscadorAbierto && (
          <div className="border-t border-white/[0.08] bg-[#0A0A0A] px-4 py-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl">
              <form onSubmit={ejecutarBusqueda} className="flex items-center gap-2">
                <div className="relative flex-1">
                  <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
                  <input
                    type="text"
                    value={queryLocal}
                    onChange={(e) => setQueryLocal(e.target.value)}
                    placeholder="Buscar por marca, modelo, SKU o categoría (ej. Sauvage, Jordan, Blazer)..."
                    autoFocus
                    className="w-full rounded-md border border-white/15 bg-[#141417] py-2.5 pl-10 pr-4 text-sm text-white placeholder-zinc-500 focus:border-[#D4AF37] focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="rounded-md bg-[#D4AF37] px-4 py-2.5 text-xs font-semibold text-[#050505] hover:bg-[#E5C158] whitespace-nowrap"
                >
                  Buscar
                </button>
                <button
                  type="button"
                  onClick={() => setBuscadorAbierto(false)}
                  aria-label="Cerrar buscador"
                  className="rounded-md border border-white/10 p-2.5 text-zinc-400 hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              </form>

              {sugerencias.length > 0 && (
                <div className="mt-3 divide-y divide-white/[0.06] rounded-md border border-white/10 bg-[#111114]">
                  {sugerencias.map((prod) => (
                    <button
                      key={prod.id}
                      type="button"
                      onClick={() => {
                        setBuscadorAbierto(false);
                        abrirProducto(prod.id);
                      }}
                      className="flex w-full items-center justify-between gap-4 px-4 py-2.5 text-left hover:bg-white/[0.04] transition-colors"
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <div className="h-11 w-11 shrink-0 overflow-hidden rounded border border-white/10">
                          <ProductVisual
                            producto={prod}
                            aspect="1/1"
                            compact
                            showPendingNotice={false}
                          />
                        </div>
                        <div className="min-w-0">
                          <div className="truncate text-sm font-medium text-white">
                            {prod.nombre}
                          </div>
                          <div className="text-xs text-zinc-400">
                            {prod.marca} · {prod.categoria} · {prod.sku}
                          </div>
                        </div>
                      </div>
                      <span className="text-xs font-semibold text-[#D4AF37] tabular-nums shrink-0">
                        {formatearMXN(prod.precioMXN)}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </header>

      {/* Drawer de Colecciones y Ecosistema SANTIX */}
      {drawerAbierto && (
        <div className="fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
            onClick={() => setDrawerAbierto(false)}
          />
          <aside className="relative z-10 flex h-full w-full max-w-md flex-col overflow-y-auto border-r border-white/10 bg-[#0A0A0A] p-6">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <SantixLogo />
              <button
                type="button"
                onClick={() => setDrawerAbierto(false)}
                aria-label="Cerrar menú"
                className="rounded-md p-2 text-zinc-400 hover:bg-white/5 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-6 space-y-6">
              <div>
                <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D4AF37]">
                  Seis Categorías Oficiales
                </h2>
                <div className="mt-3 grid grid-cols-1 gap-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      irACategoria('Todas');
                      setDrawerAbierto(false);
                    }}
                    className="flex items-center justify-between rounded-md px-3 py-2.5 text-sm font-medium text-white hover:bg-white/[0.06] text-left"
                  >
                    <span>Catálogo Completo</span>
                    <span className="text-xs text-zinc-400 tabular-nums">{productos.length}</span>
                  </button>
                  {CATEGORIAS_NAV.map((c) => (
                    <button
                      key={c.cat}
                      type="button"
                      onClick={() => {
                        irACategoria(c.cat);
                        setDrawerAbierto(false);
                      }}
                      className="flex items-center justify-between rounded-md px-3 py-2 text-sm text-zinc-300 hover:bg-white/[0.06] hover:text-white text-left"
                    >
                      <span>{c.cat}</span>
                      <span className="text-xs text-zinc-500 tabular-nums">
                        {productos.filter((p) => p.categoria === c.cat).length}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D4AF37]">
                  Exclusivo SANTIX COMPANY
                </h2>
                <div className="mt-3 grid grid-cols-2 gap-2">
                  {(
                    [
                      ['stylist', 'SANTIX Stylist'],
                      ['club', 'SANTIX Club'],
                      ['drops', 'SANTIX Drops'],
                      ['wallet', 'SANTIX Wallet'],
                      ['prime', 'SANTIX Prime'],
                      ['autenticidad', 'Autenticidad'],
                      ['comparador', `Comparador (${comparadorIds.length})`],
                      ['ofertas', 'Para Ti'],
                      ['probador', 'Probador AR (Prep)'],
                      ['escaner', 'Escáner (Prep)'],
                    ] as [RutaVista, string][]
                  ).map(([ruta, titulo]) => (
                    <button
                      key={ruta}
                      type="button"
                      onClick={() => {
                        navegarA(ruta);
                        setDrawerAbierto(false);
                      }}
                      className="rounded-md border border-white/[0.08] bg-[#141417] px-3 py-2.5 text-left text-xs font-medium text-zinc-200 hover:border-[#D4AF37]/50 hover:text-white transition-colors"
                    >
                      {titulo}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D4AF37]">
                  Experiencias y Negocio
                </h2>
                <div className="mt-3 grid grid-cols-2 gap-2">
                  {(
                    [
                      ['outfit', 'Build Your Outfit'],
                      ['bundles', 'SANTIX Bundles'],
                      ['tradein', 'Trade-In'],
                      ['resale', 'SANTIX Resale'],
                      ['mysterybox', 'Mystery Box'],
                      ['ediciones', 'Ediciones Limitadas'],
                      ['giftcards', 'Tarjetas de Regalo'],
                      ['business', 'SANTIX Business'],
                      ['marketplace', 'Marketplace'],
                      ['admin', 'Panel Administrativo'],
                    ] as [RutaVista, string][]
                  ).map(([ruta, titulo]) => (
                    <button
                      key={ruta}
                      type="button"
                      onClick={() => {
                        navegarA(ruta);
                        setDrawerAbierto(false);
                      }}
                      className="rounded-md border border-white/[0.08] bg-[#141417] px-3 py-2.5 text-left text-xs font-medium text-zinc-200 hover:border-[#D4AF37]/50 hover:text-white transition-colors"
                    >
                      {titulo}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-2">
                <PWAInstallButton />
              </div>
            </div>
          </aside>
        </div>
      )}
    </>
  );
};
