import React, { useMemo, useState } from 'react';
import { RotateCcw, Search, SlidersHorizontal, X } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { useSantix } from '../context/SantixContext';
import { filtrarYOrdenarProductos, formatearMXN } from '../services/catalogService';
import type { CategoriaOficial, NivelPrecio } from '../types/santix';

const CATEGORIAS_OFICIALES: (CategoriaOficial | 'Todas')[] = [
  'Todas',
  'Ropa para hombre',
  'Ropa deportiva',
  'Tenis',
  'Perfumes',
  'Accesorios',
  'Calzado',
];

export const CatalogPage: React.FC = () => {
  const { productos, filtros, setFiltros, resetearFiltros } = useSantix();
  const [limiteVisible, setLimiteVisible] = useState(32);
  const [filtrosMovilAbierto, setFiltrosMovilAbierto] = useState(false);

  const subcategoriasDisponibles = useMemo(() => {
    const base =
      filtros.categoria === 'Todas'
        ? productos
        : productos.filter((p) => p.categoria === filtros.categoria);
    return ['Todas', ...Array.from(new Set(base.map((p) => p.subcategoria))).sort()];
  }, [productos, filtros.categoria]);

  const marcasDisponibles = useMemo(() => {
    const base =
      filtros.categoria === 'Todas'
        ? productos
        : productos.filter((p) => p.categoria === filtros.categoria);
    return ['Todas', ...Array.from(new Set(base.map((p) => p.marca))).sort()];
  }, [productos, filtros.categoria]);

  const tallasDisponibles = useMemo(() => {
    const set = new Set<string>();
    productos.forEach((p) => {
      if (filtros.categoria === 'Todas' || p.categoria === filtros.categoria) {
        p.tallas.forEach((t) => set.add(t));
      }
    });
    return ['Todas', ...Array.from(set)];
  }, [productos, filtros.categoria]);

  const coloresDisponibles = useMemo(() => {
    const set = new Set<string>();
    productos.forEach((p) => p.colores.forEach((c) => set.add(c.nombre)));
    return ['Todos', ...Array.from(set).sort()];
  }, [productos]);

  const resultados = useMemo(
    () => filtrarYOrdenarProductos(productos, filtros),
    [productos, filtros]
  );

  const visibles = resultados.slice(0, limiteVisible);

  const panelFiltros = (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D4AF37]">
          Filtros del Catálogo
        </h2>
        <button
          type="button"
          onClick={() => {
            resetearFiltros();
            setLimiteVisible(24);
          }}
          className="inline-flex items-center gap-1 text-xs text-zinc-400 hover:text-white"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Limpiar
        </button>
      </div>

      {/* Categoría */}
      <div>
        <label className="block text-xs font-medium text-zinc-300 mb-2">Categoría</label>
        <div className="space-y-1">
          {CATEGORIAS_OFICIALES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setFiltros((prev) => ({
                  ...prev,
                  categoria: cat,
                  subcategoria: 'Todas',
                  marca: 'Todas',
                  talla: 'Todas',
                }));
                setLimiteVisible(24);
              }}
              className={`flex w-full items-center justify-between rounded-md px-3 py-2 text-xs transition-colors ${
                filtros.categoria === cat
                  ? 'bg-[#D4AF37] text-[#050505] font-semibold'
                  : 'text-zinc-300 hover:bg-white/[0.05]'
              }`}
            >
              <span>{cat}</span>
              <span className="tabular-nums opacity-75">
                {cat === 'Todas'
                  ? productos.length
                  : productos.filter((p) => p.categoria === cat).length}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Subcategoría */}
      <div>
        <label htmlFor="f-subcat" className="block text-xs font-medium text-zinc-300 mb-1.5">
          Subcategoría
        </label>
        <select
          id="f-subcat"
          value={filtros.subcategoria}
          onChange={(e) => setFiltros((p) => ({ ...p, subcategoria: e.target.value }))}
          className="w-full rounded-md border border-white/15 bg-[#141417] px-3 py-2 text-xs text-white focus:border-[#D4AF37] focus:outline-none"
        >
          {subcategoriasDisponibles.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>

      {/* Marca */}
      <div>
        <label htmlFor="f-marca" className="block text-xs font-medium text-zinc-300 mb-1.5">
          Marca reconocida
        </label>
        <select
          id="f-marca"
          value={filtros.marca}
          onChange={(e) => setFiltros((p) => ({ ...p, marca: e.target.value }))}
          className="w-full rounded-md border border-white/15 bg-[#141417] px-3 py-2 text-xs text-white focus:border-[#D4AF37] focus:outline-none"
        >
          {marcasDisponibles.map((m) => (
            <option key={m} value={m}>
              {m}
            </option>
          ))}
        </select>
      </div>

      {/* Nivel de Precio */}
      <div>
        <span className="block text-xs font-medium text-zinc-300 mb-2">Nivel de Precio</span>
        <div className="grid grid-cols-2 gap-1.5">
          {(['Todos', 'Económico', 'Intermedio', 'Premium'] as (NivelPrecio | 'Todos')[]).map(
            (n) => (
              <button
                key={n}
                type="button"
                onClick={() => setFiltros((p) => ({ ...p, nivelPrecio: n }))}
                className={`rounded-md border px-2.5 py-1.5 text-xs transition-colors ${
                  filtros.nivelPrecio === n
                    ? 'border-[#D4AF37] bg-[#D4AF37]/15 text-[#D4AF37] font-semibold'
                    : 'border-white/10 text-zinc-400 hover:text-white'
                }`}
              >
                {n}
              </button>
            )
          )}
        </div>
      </div>

      {/* Precio Máximo */}
      <div>
        <div className="flex items-center justify-between text-xs text-zinc-300 mb-1.5">
          <span>Precio máximo</span>
          <span className="font-semibold text-[#D4AF37] tabular-nums">
            {formatearMXN(filtros.precioMax)}
          </span>
        </div>
        <input
          type="range"
          min={1000}
          max={160000}
          step={500}
          value={filtros.precioMax}
          onChange={(e) => setFiltros((p) => ({ ...p, precioMax: Number(e.target.value) }))}
          className="w-full accent-[#D4AF37]"
        />
      </div>

      {/* Talla y Color */}
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label htmlFor="f-talla" className="block text-xs font-medium text-zinc-300 mb-1.5">
            Talla
          </label>
          <select
            id="f-talla"
            value={filtros.talla}
            onChange={(e) => setFiltros((p) => ({ ...p, talla: e.target.value }))}
            className="w-full rounded-md border border-white/15 bg-[#141417] px-2.5 py-2 text-xs text-white focus:border-[#D4AF37] focus:outline-none"
          >
            {tallasDisponibles.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="f-color" className="block text-xs font-medium text-zinc-300 mb-1.5">
            Color
          </label>
          <select
            id="f-color"
            value={filtros.color}
            onChange={(e) => setFiltros((p) => ({ ...p, color: e.target.value }))}
            className="w-full rounded-md border border-white/15 bg-[#141417] px-2.5 py-2 text-xs text-white focus:border-[#D4AF37] focus:outline-none"
          >
            {coloresDisponibles.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Disponibilidad y Calificación */}
      <div className="space-y-3">
        <div>
          <label htmlFor="f-disp" className="block text-xs font-medium text-zinc-300 mb-1.5">
            Disponibilidad
          </label>
          <select
            id="f-disp"
            value={filtros.disponibilidad}
            onChange={(e) => setFiltros((p) => ({ ...p, disponibilidad: e.target.value }))}
            className="w-full rounded-md border border-white/15 bg-[#141417] px-3 py-2 text-xs text-white focus:border-[#D4AF37] focus:outline-none"
          >
            <option value="Todas">Todas</option>
            <option value="En stock">En stock</option>
            <option value="Pocas piezas">Pocas piezas</option>
            <option value="Edición limitada">Edición limitada</option>
          </select>
        </div>

        <div>
          <label htmlFor="f-calif" className="block text-xs font-medium text-zinc-300 mb-1.5">
            Calificación mínima (Demo)
          </label>
          <select
            id="f-calif"
            value={filtros.calificacionMin}
            onChange={(e) =>
              setFiltros((p) => ({ ...p, calificacionMin: Number(e.target.value) }))
            }
            className="w-full rounded-md border border-white/15 bg-[#141417] px-3 py-2 text-xs text-white focus:border-[#D4AF37] focus:outline-none"
          >
            <option value={0}>Todas</option>
            <option value={4.7}>4.7+ estrellas</option>
            <option value={4.8}>4.8+ estrellas</option>
            <option value={4.9}>4.9+ estrellas</option>
          </select>
        </div>

        <label className="flex items-center gap-2 text-xs text-zinc-300 cursor-pointer pt-1">
          <input
            type="checkbox"
            checked={filtros.soloPromociones}
            onChange={(e) => setFiltros((p) => ({ ...p, soloPromociones: e.target.checked }))}
            className="rounded border-white/20 accent-[#D4AF37]"
          />
          <span>Solo productos en promoción</span>
        </label>
      </div>
    </div>
  );

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6 lg:px-8">
      {/* Cabecera del catálogo */}
      <div className="flex flex-col justify-between gap-4 border-b border-white/[0.08] pb-6 lg:flex-row lg:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
            Catálogo Masculino SANTIX
          </p>
          <h1 className="mt-1 font-display text-3xl font-semibold text-white sm:text-4xl">
            {filtros.categoria === 'Todas' ? 'Colección Completa' : filtros.categoria}
          </h1>
          <p className="mt-1 text-sm text-zinc-400 tabular-nums">
            Mostrando {visibles.length} de {resultados.length} productos disponibles
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="relative flex-1 sm:w-64 sm:flex-none">
            <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
            <input
              type="text"
              value={filtros.busqueda}
              onChange={(e) => {
                const v = e.target.value;
                setFiltros((p) => ({
                  ...p,
                  busqueda: v,
                  ordenarPor: v.trim() ? 'relevancia' : 'popularidad',
                }));
              }}
              placeholder="Filtrar por texto o SKU..."
              className="w-full rounded-md border border-white/15 bg-[#141417] py-2 pl-9 pr-3 text-xs text-white placeholder-zinc-500 focus:border-[#D4AF37] focus:outline-none"
            />
          </div>

          <select
            aria-label="Ordenar productos"
            value={filtros.ordenarPor}
            onChange={(e) =>
              setFiltros((p) => ({
                ...p,
                ordenarPor: e.target.value as typeof filtros.ordenarPor,
              }))
            }
            className="rounded-md border border-white/15 bg-[#141417] px-3 py-2 text-xs text-white focus:border-[#D4AF37] focus:outline-none"
          >
            <option value="popularidad">Ordenar: Popularidad</option>
            <option value="relevancia">Ordenar: Relevancia</option>
            <option value="precio_asc">Precio: Menor a mayor</option>
            <option value="precio_desc">Precio: Mayor a menor</option>
            <option value="calificacion">Mejor calificación</option>
          </select>

          <button
            type="button"
            onClick={() => setFiltrosMovilAbierto(true)}
            className="inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-[#141417] px-3 py-2 text-xs font-medium text-white lg:hidden"
          >
            <SlidersHorizontal className="w-4 h-4 text-[#D4AF37]" />
            Filtros
          </button>
        </div>
      </div>

      {/* Selector rápido de las 6 categorías con conteo */}
      <div className="mt-5 flex flex-wrap gap-2">
        {CATEGORIAS_OFICIALES.map((cat) => {
          const totalCat =
            cat === 'Todas'
              ? productos.length
              : productos.filter((p) => p.categoria === cat).length;
          const activa = filtros.categoria === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setFiltros((prev) => ({
                  ...prev,
                  categoria: cat,
                  subcategoria: 'Todas',
                  marca: 'Todas',
                  talla: 'Todas',
                }));
                setLimiteVisible(32);
              }}
              className={`inline-flex items-center gap-2 rounded-md border px-3 py-1.5 text-xs font-medium transition-colors ${
                activa
                  ? 'border-[#D4AF37] bg-[#D4AF37] text-[#050505] font-semibold'
                  : 'border-white/10 bg-[#111114] text-zinc-300 hover:border-[#D4AF37]/40 hover:text-white'
              }`}
            >
              <span>{cat}</span>
              <span className="tabular-nums opacity-80">({totalCat})</span>
            </button>
          );
        })}
      </div>

      {/* Layout Sidebar + Grid */}
      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <aside className="hidden lg:block lg:col-span-3">
          <div className="sticky top-24 rounded-lg border border-white/[0.08] bg-[#0E0E11] p-5">
            {panelFiltros}
          </div>
        </aside>

        <div className="lg:col-span-9">
          {resultados.length === 0 ? (
            <div className="rounded-lg border border-white/[0.08] bg-[#111114] p-12 text-center">
              <p className="font-display text-2xl text-white">
                No encontramos coincidencias exactas
              </p>
              <p className="mt-2 text-sm text-zinc-400">
                Ajusta tus criterios de marca, talla o rango de precio para explorar los{' '}
                {productos.length} productos reales del catálogo.
              </p>
              <button
                type="button"
                onClick={resetearFiltros}
                className="mt-5 rounded-md bg-[#D4AF37] px-5 py-2.5 text-xs font-semibold text-[#050505] hover:bg-[#E5C158]"
              >
                Restablecer todos los filtros
              </button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {visibles.map((prod) => (
                  <ProductCard key={prod.id} producto={prod} />
                ))}
              </div>

              {visibles.length < resultados.length && (
                <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => setLimiteVisible((n) => n + 32)}
                    className="rounded-md border border-[#D4AF37]/50 px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#050505] transition-colors"
                  >
                    Cargar 32 más ({resultados.length - visibles.length} restantes)
                  </button>
                  <button
                    type="button"
                    onClick={() => setLimiteVisible(resultados.length)}
                    className="rounded-md border border-white/15 px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-zinc-300 hover:border-[#D4AF37] hover:text-white transition-colors"
                  >
                    Ver todos ({resultados.length})
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* Drawer de Filtros Móvil */}
      {filtrosMovilAbierto && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/75"
            onClick={() => setFiltrosMovilAbierto(false)}
          />
          <div className="relative z-10 h-full w-full max-w-xs overflow-y-auto bg-[#0A0A0A] p-6 border-r border-white/10">
            <div className="flex justify-end mb-4">
              <button
                type="button"
                onClick={() => setFiltrosMovilAbierto(false)}
                className="p-2 text-zinc-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            {panelFiltros}
          </div>
        </div>
      )}
    </div>
  );
};
