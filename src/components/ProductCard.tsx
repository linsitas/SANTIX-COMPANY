import React from 'react';
import { GitCompare, Heart, ShoppingBag, Star } from 'lucide-react';
import { useSantix } from '../context/SantixContext';
import { formatearMXN } from '../services/catalogService';
import type { Producto } from '../types/santix';
import { ProductVisual } from './ProductVisual';

interface ProductCardProps {
  producto: Producto;
}

export const ProductCard: React.FC<ProductCardProps> = ({ producto }) => {
  const {
    abrirProducto,
    agregarAlCarrito,
    usuario,
    toggleFavorito,
    comparadorIds,
    toggleComparador,
  } = useSantix();

  const esFavorito = usuario.favoritosIds.includes(producto.id);
  const enComparador = comparadorIds.includes(producto.id);
  const etiquetaPrincipal = producto.etiquetas[0] || null;

  return (
    <article className="group flex flex-col bg-[#111114] border border-white/[0.07] rounded-lg overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D4AF37]/40">
      <div className="relative">
        <button
          type="button"
          onClick={() => abrirProducto(producto.id)}
          className="block w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
          aria-label={`Ver detalles de ${producto.nombre}`}
        >
          <ProductVisual producto={producto} />
        </button>

        {etiquetaPrincipal && (
          <span className="pointer-events-none absolute top-3 left-3 text-[11px] font-medium tracking-wider uppercase text-[#D4AF37] bg-[#050505]/85 backdrop-blur-sm px-2.5 py-1 rounded">
            {etiquetaPrincipal}
          </span>
        )}

        <div className="absolute top-3 right-3 flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => toggleComparador(producto.id)}
            title={enComparador ? 'Quitar del comparador' : 'Comparar producto'}
            aria-label={enComparador ? 'Quitar del comparador' : 'Comparar producto'}
            className={`p-2 rounded-md border transition-colors min-w-[36px] min-h-[36px] flex items-center justify-center ${
              enComparador
                ? 'bg-[#D4AF37] text-[#050505] border-[#D4AF37]'
                : 'bg-[#050505]/80 text-zinc-300 border-white/10 hover:text-white hover:border-white/30'
            }`}
          >
            <GitCompare className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => toggleFavorito(producto.id)}
            title={esFavorito ? 'Quitar de favoritos' : 'Agregar a favoritos'}
            aria-label={esFavorito ? 'Quitar de favoritos' : 'Agregar a favoritos'}
            className={`p-2 rounded-md border transition-colors min-w-[36px] min-h-[36px] flex items-center justify-center ${
              esFavorito
                ? 'bg-[#D4AF37]/20 text-[#D4AF37] border-[#D4AF37]/60'
                : 'bg-[#050505]/80 text-zinc-300 border-white/10 hover:text-white hover:border-white/30'
            }`}
          >
            <Heart className={`w-4 h-4 ${esFavorito ? 'fill-[#D4AF37]' : ''}`} />
          </button>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-center justify-between gap-2 text-xs text-zinc-400">
          <span className="uppercase tracking-wider truncate">
            {producto.marca} · {producto.subcategoria}
          </span>
          <span className="inline-flex items-center gap-1 text-zinc-300 tabular-nums shrink-0">
            <Star className="w-3.5 h-3.5 text-[#D4AF37] fill-[#D4AF37]" />
            {producto.calificacion.toFixed(1)}
          </span>
        </div>

        <button
          type="button"
          onClick={() => abrirProducto(producto.id)}
          className="mt-1.5 text-left text-[15px] font-semibold leading-snug text-white hover:text-[#D4AF37] transition-colors line-clamp-2"
        >
          {producto.nombre}
        </button>

        <div className="mt-2 flex items-center gap-1.5">
          {producto.colores.map((c) => (
            <span
              key={c.nombre}
              title={c.nombre}
              className="h-3 w-3 rounded-full border border-white/20"
              style={{ backgroundColor: c.hex }}
            />
          ))}
          <span className="ml-1 text-xs text-zinc-500">
            {producto.nivelPrecio}
          </span>
        </div>

        <div className="mt-auto pt-4 flex items-end justify-between gap-3 border-t border-white/[0.06]">
          <div>
            {producto.precioAnteriorMXN && (
              <div className="text-xs text-zinc-500 line-through tabular-nums">
                {formatearMXN(producto.precioAnteriorMXN)}
              </div>
            )}
            <div className="text-[15px] font-semibold text-white tabular-nums">
              {formatearMXN(producto.precioMXN)}
            </div>
          </div>

          <button
            type="button"
            onClick={() => agregarAlCarrito(producto)}
            className="inline-flex items-center gap-1.5 rounded-md bg-[#D4AF37] px-3 py-2 text-xs font-semibold text-[#050505] hover:bg-[#E5C158] transition-colors whitespace-nowrap shrink-0 min-h-[38px]"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            Agregar
          </button>
        </div>
      </div>
    </article>
  );
};
