import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Camera,
  Check,
  GitCompare,
  Heart,
  ShieldCheck,
  ShoppingBag,
  Star,
} from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { ProductVisual } from '../components/ProductVisual';
import { useSantix } from '../context/SantixContext';
import { formatearMXN, obtenerProductosRelacionados } from '../services/catalogService';

export const ProductDetailPage: React.FC = () => {
  const {
    productos,
    productoSeleccionadoId,
    navegarA,
    agregarAlCarrito,
    usuario,
    toggleFavorito,
    toggleComparador,
    comparadorIds,
  } = useSantix();

  const producto = useMemo(
    () => productos.find((p) => p.id === productoSeleccionadoId) || productos[0],
    [productos, productoSeleccionadoId]
  );

  const [tallaSel, setTallaSel] = useState<string>(producto.tallas[0] || 'Unitalla');
  const [colorSel, setColorSel] = useState<string>(
    producto.colores[0]?.nombre || 'Negro Obsidiana'
  );

  const relacionados = useMemo(
    () => obtenerProductosRelacionados(productos, producto, 3),
    [productos, producto]
  );

  const varianteActual = useMemo(
    () =>
      producto.variantes.find((v) => v.talla === tallaSel && v.color === colorSel) ||
      producto.variantes[0],
    [producto, tallaSel, colorSel]
  );

  const esFavorito = usuario.favoritosIds.includes(producto.id);
  const enComparador = comparadorIds.includes(producto.id);

  const handleComprarAhora = () => {
    agregarAlCarrito(producto, tallaSel, colorSel, 1);
    navegarA('checkout');
  };

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-8 sm:px-6 lg:px-8">
      <button
        type="button"
        onClick={() => navegarA('catalogo')}
        className="inline-flex items-center gap-2 text-xs font-medium text-zinc-400 hover:text-[#D4AF37] transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Volver al catálogo
      </button>

      {/* Módulo Contiguo de Compra (Galería + Compra) */}
      <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
        {/* Columna Izquierda: Galería Visual */}
        <div className="lg:col-span-7 space-y-4">
          <div className="overflow-hidden rounded-lg border border-white/[0.08] bg-[#111114]">
            <ProductVisual producto={producto} aspect="4/3" />
          </div>
          <div className="flex items-center justify-between text-xs text-zinc-400 px-1">
            <span>
              {producto.galeria[0]?.url
                ? 'Fotografía de estudio oficial SANTIX'
                : 'Marcador de estudio: fotografía oficial del modelo pendiente de carga'}
            </span>
            <span className="font-mono text-zinc-500 tabular-nums">
              SKU: {varianteActual?.skuVariante || producto.sku}
            </span>
          </div>
        </div>

        {/* Columna Derecha: Módulo de Compra */}
        <div className="lg:col-span-5 lg:sticky lg:top-24 rounded-lg border border-white/[0.08] bg-[#111114] p-6 sm:p-8">
          <div className="flex items-center justify-between gap-2 text-xs text-[#D4AF37]">
            <span className="uppercase tracking-[0.18em] font-semibold">
              {producto.marca} · {producto.subcategoria}
            </span>
            <span className="text-zinc-400">{producto.nivelPrecio}</span>
          </div>

          <h1 className="mt-2 font-display text-3xl font-semibold text-white">
            {producto.nombre}
          </h1>

          <div className="mt-3 flex items-center gap-3 text-xs text-zinc-300">
            <span className="inline-flex items-center gap-1 tabular-nums">
              <Star className="w-4 h-4 text-[#D4AF37] fill-[#D4AF37]" />
              {producto.calificacion.toFixed(1)}
            </span>
            <span aria-hidden="true">·</span>
            <span>{producto.resenasDemo.length} reseñas (demostración)</span>
            <span aria-hidden="true">·</span>
            <span className="text-emerald-400">{producto.disponibilidad}</span>
          </div>

          <div className="mt-5 flex items-baseline gap-3">
            <span className="text-2xl font-semibold text-white tabular-nums">
              {formatearMXN(producto.precioMXN)}
            </span>
            {producto.precioAnteriorMXN && (
              <span className="text-sm text-zinc-500 line-through tabular-nums">
                {formatearMXN(producto.precioAnteriorMXN)}
              </span>
            )}
          </div>

          <p className="mt-4 text-sm leading-relaxed text-zinc-300">{producto.descripcion}</p>

          {/* Selector de Color */}
          <div className="mt-6">
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium text-zinc-300">Color</span>
              <span className="text-zinc-400">{colorSel}</span>
            </div>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {producto.colores.map((c) => (
                <button
                  key={c.nombre}
                  type="button"
                  onClick={() => setColorSel(c.nombre)}
                  className={`inline-flex items-center gap-2 rounded-md border px-3 py-1.5 text-xs transition-colors ${
                    colorSel === c.nombre
                      ? 'border-[#D4AF37] bg-[#D4AF37]/15 text-white'
                      : 'border-white/10 text-zinc-400 hover:border-white/30'
                  }`}
                >
                  <span
                    className="h-3 w-3 rounded-full border border-white/25"
                    style={{ backgroundColor: c.hex }}
                  />
                  <span>{c.nombre}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Selector de Talla */}
          <div className="mt-5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium text-zinc-300">Talla / Presentación</span>
              <span className="text-zinc-400 tabular-nums">
                Stock demo: {varianteActual?.stock ?? producto.stockTotal} pzas
              </span>
            </div>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {producto.tallas.map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTallaSel(t)}
                  className={`min-w-[48px] rounded-md border px-3 py-2 text-xs font-medium transition-colors ${
                    tallaSel === t
                      ? 'border-[#D4AF37] bg-[#D4AF37] text-[#050505] font-semibold'
                      : 'border-white/15 text-zinc-300 hover:border-white/40'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          {/* Botones de Acción */}
          <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => agregarAlCarrito(producto, tallaSel, colorSel, 1)}
              className="inline-flex items-center justify-center gap-2 rounded-md border border-[#D4AF37] bg-transparent px-5 py-3.5 text-xs font-bold uppercase tracking-wider text-[#D4AF37] hover:bg-[#D4AF37]/10 transition-colors"
            >
              <ShoppingBag className="w-4 h-4" />
              Agregar al carrito
            </button>
            <button
              type="button"
              onClick={handleComprarAhora}
              className="inline-flex items-center justify-center gap-2 rounded-md bg-[#D4AF37] px-5 py-3.5 text-xs font-bold uppercase tracking-wider text-[#050505] hover:bg-[#E5C158] transition-colors"
            >
              <Check className="w-4 h-4" />
              Comprar ahora
            </button>
          </div>

          <div className="mt-4 grid grid-cols-3 gap-2">
            <button
              type="button"
              onClick={() => toggleFavorito(producto.id)}
              className={`inline-flex items-center justify-center gap-1.5 rounded-md border py-2 text-xs transition-colors ${
                esFavorito
                  ? 'border-[#D4AF37] text-[#D4AF37]'
                  : 'border-white/10 text-zinc-400 hover:text-white'
              }`}
            >
              <Heart className={`w-3.5 h-3.5 ${esFavorito ? 'fill-[#D4AF37]' : ''}`} />
              <span>Favorito</span>
            </button>
            <button
              type="button"
              onClick={() => toggleComparador(producto.id)}
              className={`inline-flex items-center justify-center gap-1.5 rounded-md border py-2 text-xs transition-colors ${
                enComparador
                  ? 'border-[#D4AF37] text-[#D4AF37]'
                  : 'border-white/10 text-zinc-400 hover:text-white'
              }`}
            >
              <GitCompare className="w-3.5 h-3.5" />
              <span>Comparar</span>
            </button>
            <button
              type="button"
              onClick={() => navegarA('probador')}
              className="inline-flex items-center justify-center gap-1.5 rounded-md border border-white/10 py-2 text-xs text-zinc-400 hover:text-white transition-colors"
            >
              <Camera className="w-3.5 h-3.5" />
              <span>Probador</span>
            </button>
          </div>

          {/* Especificaciones Técnicas */}
          <div className="mt-7 border-t border-white/[0.08] pt-5">
            <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D4AF37]">
              Especificaciones de la Pieza
            </h2>
            <dl className="mt-3 divide-y divide-white/[0.06] text-xs">
              {Object.entries(producto.caracteristicas).map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4 py-2">
                  <dt className="text-zinc-400">{k}</dt>
                  <dd className="text-right font-medium text-zinc-200">{v}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="mt-5 flex items-center gap-2 text-xs text-zinc-400">
            <ShieldCheck className="w-4 h-4 text-[#D4AF37] shrink-0" />
            <span>Elegible para verificación simulada en SANTIX Authenticity.</span>
          </div>
        </div>
      </div>

      {/* Reseñas de Demostración */}
      <section className="mt-14 border-t border-white/[0.08] pt-10">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
          <h2 className="font-display text-2xl font-semibold text-white">
            Opiniones de Demostración
          </h2>
          <span className="text-xs text-zinc-400">
            Reseñas ilustrativas locales claramente identificadas como demostración
          </span>
        </div>
        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
          {producto.resenasDemo.map((rev) => (
            <div
              key={rev.id}
              className="rounded-lg border border-white/[0.07] bg-[#111114] p-5"
            >
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-white">{rev.autor}</span>
                <span className="text-zinc-500">Reseña de demostración · {rev.fecha}</span>
              </div>
              <div className="mt-2 flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star
                    key={idx}
                    className={`w-3.5 h-3.5 ${
                      idx < Math.round(rev.calificacion)
                        ? 'text-[#D4AF37] fill-[#D4AF37]'
                        : 'text-zinc-700'
                    }`}
                  />
                ))}
              </div>
              <p className="mt-2.5 text-sm text-zinc-300">{rev.comentario}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Productos Relacionados */}
      <section className="mt-14 border-t border-white/[0.08] pt-10">
        <h2 className="font-display text-2xl font-semibold text-white">
          Piezas Relacionadas en {producto.categoria}
        </h2>
        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {relacionados.map((rel) => (
            <ProductCard key={rel.id} producto={rel} />
          ))}
        </div>
      </section>
    </div>
  );
};
