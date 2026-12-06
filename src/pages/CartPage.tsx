import React, { useState } from 'react';
import {
  ArrowRight,
  Bookmark,
  Minus,
  Plus,
  ShoppingBag,
  Tag,
  Trash2,
} from 'lucide-react';
import { ProductVisual } from '../components/ProductVisual';
import { useSantix } from '../context/SantixContext';
import { formatearMXN } from '../services/catalogService';
import type { MetodoEnvio } from '../types/santix';

export const CartPage: React.FC = () => {
  const {
    carrito,
    productos,
    actualizarCantidadCarrito,
    cambiarVarianteCarrito,
    eliminarDelCarrito,
    guardarParaDespues,
    moverDeGuardadosAlCarrito,
    usuario,
    cuponAplicado,
    aplicarCupon,
    quitarCupon,
    cuponesDisponibles,
    metodoEnvio,
    setMetodoEnvio,
    usarSaldoWallet,
    setUsarSaldoWallet,
    resumenCarrito,
    navegarA,
    abrirProducto,
  } = useSantix();

  const [codigoInput, setCodigoInput] = useState('');
  const [mensajeCupon, setMensajeCupon] = useState<{ ok: boolean; texto: string } | null>(null);

  const mapaProductos = new Map(productos.map((p) => [p.id, p]));

  const handleAplicarCupon = (e: React.FormEvent) => {
    e.preventDefault();
    const res = aplicarCupon(codigoInput);
    setMensajeCupon({ ok: res.ok, texto: res.mensaje });
    if (res.ok) setCodigoInput('');
  };

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6 lg:px-8">
      <div className="border-b border-white/[0.08] pb-6">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
          Bolsa de Compras
        </p>
        <h1 className="mt-1 font-display text-3xl font-semibold text-white sm:text-4xl">
          Tu Selección SANTIX
        </h1>
      </div>

      {carrito.length === 0 ? (
        <div className="mt-10 rounded-lg border border-white/[0.08] bg-[#111114] p-12 text-center">
          <ShoppingBag className="mx-auto w-10 h-10 text-[#D4AF37]/70" />
          <h2 className="mt-4 font-display text-2xl text-white">Tu bolsa está vacía</h2>
          <p className="mt-2 text-sm text-zinc-400">
            Explora nuestras seis categorías masculinas o arma un conjunto con SANTIX Stylist.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => navegarA('catalogo')}
              className="rounded-md bg-[#D4AF37] px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#050505] hover:bg-[#E5C158]"
            >
              Ir al catálogo
            </button>
            <button
              type="button"
              onClick={() => navegarA('stylist')}
              className="rounded-md border border-white/15 px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white hover:border-[#D4AF37]"
            >
              Usar SANTIX Stylist
            </button>
          </div>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Lista de productos */}
          <div className="lg:col-span-8 space-y-4">
            {carrito.map((item, idx) => {
              const prod = mapaProductos.get(item.productoId);
              if (!prod) return null;

              return (
                <div
                  key={`${item.productoId}-${item.talla}-${item.color}-${idx}`}
                  className="flex flex-col gap-4 rounded-lg border border-white/[0.08] bg-[#111114] p-4 sm:flex-row sm:items-center"
                >
                  <button
                    type="button"
                    onClick={() => abrirProducto(prod.id)}
                    className="w-full sm:w-36 shrink-0 overflow-hidden rounded-md border border-white/10"
                  >
                    <ProductVisual producto={prod} showPendingNotice={false} />
                  </button>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-xs uppercase tracking-wider text-[#D4AF37]">
                          {prod.marca} · {prod.sku}
                        </p>
                        <button
                          type="button"
                          onClick={() => abrirProducto(prod.id)}
                          className="mt-0.5 text-left text-base font-semibold text-white hover:text-[#D4AF37]"
                        >
                          {prod.nombre}
                        </button>
                      </div>
                      <p className="text-sm font-semibold text-white tabular-nums shrink-0">
                        {formatearMXN(prod.precioMXN * item.cantidad)}
                      </p>
                    </div>

                    {/* Variantes editables */}
                    <div className="mt-3 flex flex-wrap gap-3">
                      <label className="text-xs text-zinc-400 flex items-center gap-1.5">
                        <span>Talla:</span>
                        <select
                          value={item.talla}
                          onChange={(e) =>
                            cambiarVarianteCarrito(idx, e.target.value, item.color)
                          }
                          className="rounded border border-white/15 bg-[#18181D] px-2 py-1 text-xs text-white focus:border-[#D4AF37] focus:outline-none"
                        >
                          {prod.tallas.map((t) => (
                            <option key={t} value={t}>
                              {t}
                            </option>
                          ))}
                        </select>
                      </label>

                      <label className="text-xs text-zinc-400 flex items-center gap-1.5">
                        <span>Color:</span>
                        <select
                          value={item.color}
                          onChange={(e) =>
                            cambiarVarianteCarrito(idx, item.talla, e.target.value)
                          }
                          className="rounded border border-white/15 bg-[#18181D] px-2 py-1 text-xs text-white focus:border-[#D4AF37] focus:outline-none"
                        >
                          {prod.colores.map((c) => (
                            <option key={c.nombre} value={c.nombre}>
                              {c.nombre}
                            </option>
                          ))}
                        </select>
                      </label>
                    </div>

                    {/* Cantidad y acciones */}
                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                      <div className="inline-flex items-center rounded-md border border-white/15 bg-[#18181D]">
                        <button
                          type="button"
                          onClick={() => actualizarCantidadCarrito(idx, -1)}
                          aria-label="Disminuir cantidad"
                          className="p-2 text-zinc-300 hover:text-white"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="px-3 text-xs font-semibold text-white tabular-nums">
                          {item.cantidad}
                        </span>
                        <button
                          type="button"
                          onClick={() => actualizarCantidadCarrito(idx, 1)}
                          aria-label="Aumentar cantidad"
                          className="p-2 text-zinc-300 hover:text-white"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => guardarParaDespues(idx)}
                          className="inline-flex items-center gap-1 text-xs text-zinc-400 hover:text-[#D4AF37]"
                        >
                          <Bookmark className="w-3.5 h-3.5" />
                          Guardar para después
                        </button>
                        <button
                          type="button"
                          onClick={() => eliminarDelCarrito(idx)}
                          className="inline-flex items-center gap-1 text-xs text-zinc-400 hover:text-red-400"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          Eliminar
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Resumen financiero */}
          <aside className="lg:col-span-4">
            <div className="sticky top-24 rounded-lg border border-white/[0.08] bg-[#111114] p-6 space-y-5">
              <h2 className="font-display text-2xl font-semibold text-white">
                Resumen del Pedido
              </h2>

              {/* Cupón */}
              <div>
                <form onSubmit={handleAplicarCupon} className="flex gap-2">
                  <input
                    type="text"
                    value={codigoInput}
                    onChange={(e) => setCodigoInput(e.target.value)}
                    placeholder="Código demo (ej. SANTIX10)"
                    className="flex-1 rounded-md border border-white/15 bg-[#18181D] px-3 py-2 text-xs text-white uppercase placeholder-zinc-500 focus:border-[#D4AF37] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="rounded-md border border-[#D4AF37] px-3 py-2 text-xs font-semibold text-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#050505] transition-colors"
                  >
                    Aplicar
                  </button>
                </form>
                <p className="mt-1.5 text-[11px] text-zinc-500">
                  Cupones demo: {cuponesDisponibles.map((c) => c.codigo).join(' · ')}
                </p>
                {mensajeCupon && (
                  <p
                    className={`mt-1.5 text-xs ${
                      mensajeCupon.ok ? 'text-emerald-400' : 'text-amber-400'
                    }`}
                  >
                    {mensajeCupon.texto}
                  </p>
                )}
                {cuponAplicado && (
                  <div className="mt-2 flex items-center justify-between rounded bg-[#D4AF37]/10 px-3 py-1.5 text-xs text-[#D4AF37]">
                    <span className="inline-flex items-center gap-1.5 font-medium">
                      <Tag className="w-3.5 h-3.5" />
                      {cuponAplicado.codigo}
                    </span>
                    <button
                      type="button"
                      onClick={quitarCupon}
                      className="underline hover:text-white"
                    >
                      Quitar
                    </button>
                  </div>
                )}
              </div>

              {/* Método de envío */}
              <div>
                <span className="block text-xs font-medium text-zinc-300 mb-2">
                  Simulación de Envío
                </span>
                <div className="space-y-1.5">
                  {(
                    [
                      ['estandar', 'Envío Estándar (3-5 días)', 'Gratis desde $2,999 o Prime'],
                      ['express', 'Envío Express (24-48 hrs)', '$349 MXN ($149 Prime)'],
                      ['vip_concierge', 'Concierge Privado CDMX/MTY/GDL', '$599 MXN ($299 Prime)'],
                    ] as [MetodoEnvio, string, string][]
                  ).map(([id, titulo, desc]) => (
                    <label
                      key={id}
                      className={`flex cursor-pointer items-center justify-between rounded-md border p-2.5 text-xs ${
                        metodoEnvio === id
                          ? 'border-[#D4AF37] bg-[#D4AF37]/10 text-white'
                          : 'border-white/10 text-zinc-400'
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <input
                          type="radio"
                          name="metodoEnvio"
                          checked={metodoEnvio === id}
                          onChange={() => setMetodoEnvio(id)}
                          className="accent-[#D4AF37]"
                        />
                        <span>{titulo}</span>
                      </span>
                      <span className="text-[11px] opacity-80">{desc}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Wallet Promo Balance */}
              {usuario.saldoPromocionalMXN > 0 && (
                <label className="flex items-center justify-between rounded-md border border-white/10 bg-[#18181D] p-3 text-xs cursor-pointer">
                  <span className="text-zinc-200">
                    Usar saldo promocional SANTIX Wallet (
                    <strong className="text-[#D4AF37] tabular-nums">
                      {formatearMXN(usuario.saldoPromocionalMXN)}
                    </strong>
                    )
                  </span>
                  <input
                    type="checkbox"
                    checked={usarSaldoWallet}
                    onChange={(e) => setUsarSaldoWallet(e.target.checked)}
                    className="accent-[#D4AF37]"
                  />
                </label>
              )}

              {/* Totales */}
              <div className="space-y-2 border-t border-white/[0.08] pt-4 text-sm">
                <div className="flex justify-between text-zinc-400">
                  <span>Subtotal</span>
                  <span className="tabular-nums text-white">
                    {formatearMXN(resumenCarrito.subtotalMXN)}
                  </span>
                </div>
                {resumenCarrito.descuentoMXN > 0 && (
                  <div className="flex justify-between text-emerald-400">
                    <span>Descuentos y saldo</span>
                    <span className="tabular-nums">
                      -{formatearMXN(resumenCarrito.descuentoMXN)}
                    </span>
                  </div>
                )}
                <div className="flex justify-between text-zinc-400">
                  <span>Envío estimado</span>
                  <span className="tabular-nums text-white">
                    {resumenCarrito.envioMXN === 0
                      ? 'Sin costo'
                      : formatearMXN(resumenCarrito.envioMXN)}
                  </span>
                </div>
                <div className="flex justify-between border-t border-white/[0.08] pt-3 text-base font-semibold text-white">
                  <span>Total (MXN)</span>
                  <span className="tabular-nums text-[#D4AF37]">
                    {formatearMXN(resumenCarrito.totalMXN)}
                  </span>
                </div>
                <p className="text-xs text-zinc-400 tabular-nums">
                  Acumulas +{resumenCarrito.puntosEstimados} puntos SANTIX Club en esta compra demo.
                </p>
              </div>

              <button
                type="button"
                onClick={() => navegarA('checkout')}
                className="flex w-full items-center justify-center gap-2 rounded-md bg-[#D4AF37] py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-[#050505] hover:bg-[#E5C158] transition-colors"
              >
                Proceder al checkout
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </aside>
        </div>
      )}

      {/* Guardados para después */}
      {usuario.guardadosParaDespues.length > 0 && (
        <section className="mt-14 border-t border-white/[0.08] pt-10">
          <h2 className="font-display text-2xl font-semibold text-white">
            Guardados para después ({usuario.guardadosParaDespues.length})
          </h2>
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {usuario.guardadosParaDespues.map((g, i) => {
              const prod = mapaProductos.get(g.productoId);
              if (!prod) return null;
              return (
                <div
                  key={`${g.productoId}-${i}`}
                  className="flex items-center justify-between gap-4 rounded-lg border border-white/[0.08] bg-[#111114] p-4"
                >
                  <div className="min-w-0">
                    <p className="text-xs text-[#D4AF37]">{prod.marca}</p>
                    <p className="truncate text-sm font-semibold text-white">{prod.nombre}</p>
                    <p className="text-xs text-zinc-400">
                      {g.talla} · {g.color} · {formatearMXN(prod.precioMXN)}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => moverDeGuardadosAlCarrito(i)}
                    className="rounded-md border border-[#D4AF37] px-3 py-1.5 text-xs font-semibold text-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#050505] whitespace-nowrap"
                  >
                    Mover a bolsa
                  </button>
                </div>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
};
