import React, { useState } from 'react';
import { ArrowLeft, CheckCircle2, CreditCard, Lock, MapPin, Truck } from 'lucide-react';
import { useSantix } from '../context/SantixContext';
import { formatearMXN } from '../services/catalogService';
import type { DireccionDemo, MetodoPagoDemo, PedidoDemo } from '../types/santix';

export const CheckoutPage: React.FC = () => {
  const {
    carrito,
    productos,
    usuario,
    resumenCarrito,
    metodoEnvio,
    setMetodoEnvio,
    completarPedidoDemo,
    navegarA,
  } = useSantix();

  const [nombre, setNombre] = useState(usuario.nombre);
  const [email, setEmail] = useState(usuario.email);
  const [telefono, setTelefono] = useState(usuario.telefono);
  const [direccionId, setDireccionId] = useState(usuario.direcciones[0]?.id || 'nueva');
  const [calleCustom, setCalleCustom] = useState('');
  const [coloniaCustom, setColoniaCustom] = useState('');
  const [ciudadCustom, setCiudadCustom] = useState('Ciudad de México');
  const [estadoCustom, setEstadoCustom] = useState('CDMX');
  const [cpCustom, setCpCustom] = useState('');
  const [metodoPago, setMetodoPago] = useState<MetodoPagoDemo>('tarjeta_demo');
  const [pedidoConfirmado, setPedidoConfirmado] = useState<PedidoDemo | null>(null);

  const mapaProductos = new Map(productos.map((p) => [p.id, p]));

  if (pedidoConfirmado) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
        <div className="rounded-lg border border-[#D4AF37]/40 bg-[#111114] p-8 text-center">
          <CheckCircle2 className="mx-auto w-12 h-12 text-[#D4AF37]" />
          <p className="mt-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
            Confirmación Simulada · Fase 1
          </p>
          <h1 className="mt-2 font-display text-3xl font-semibold text-white">
            Pedido {pedidoConfirmado.folio} Confirmado
          </h1>
          <p className="mt-2 text-sm text-zinc-300">
            Este proceso es una simulación visual de demostración. No se ha procesado ningún cobro
            ni envío real.
          </p>

          <div className="mt-8 rounded-md border border-white/[0.08] bg-[#0A0A0A] p-5 text-left text-sm space-y-3">
            <div className="flex justify-between text-zinc-400">
              <span>Fecha</span>
              <span className="text-white tabular-nums">{pedidoConfirmado.fecha}</span>
            </div>
            <div className="flex justify-between text-zinc-400">
              <span>Dirección de entrega (Demo)</span>
              <span className="text-right text-white">
                {pedidoConfirmado.direccion.calle}, {pedidoConfirmado.direccion.ciudad}
              </span>
            </div>
            <div className="flex justify-between text-zinc-400">
              <span>Total simulado</span>
              <span className="font-semibold text-[#D4AF37] tabular-nums">
                {formatearMXN(pedidoConfirmado.totalMXN)}
              </span>
            </div>
            <div className="flex justify-between text-zinc-400">
              <span>Puntos SANTIX Club ganados</span>
              <span className="font-semibold text-emerald-400 tabular-nums">
                +{pedidoConfirmado.puntosGanados} pts
              </span>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => navegarA('cuenta')}
              className="rounded-md bg-[#D4AF37] px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#050505] hover:bg-[#E5C158]"
            >
              Ver en historial de cuenta
            </button>
            <button
              type="button"
              onClick={() => navegarA('catalogo')}
              className="rounded-md border border-white/15 px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white hover:border-[#D4AF37]"
            >
              Seguir explorando
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (carrito.length === 0) {
    return (
      <div className="mx-auto max-w-xl px-4 py-16 text-center">
        <h1 className="font-display text-3xl text-white">Sin artículos para finalizar</h1>
        <p className="mt-2 text-sm text-zinc-400">
          Agrega productos a tu bolsa para recorrer el flujo visual de checkout demostrativo.
        </p>
        <button
          type="button"
          onClick={() => navegarA('catalogo')}
          className="mt-6 rounded-md bg-[#D4AF37] px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#050505]"
        >
          Explorar catálogo
        </button>
      </div>
    );
  }

  const manejarConfirmacion = (e: React.FormEvent) => {
    e.preventDefault();
    const direccionSeleccionada: DireccionDemo =
      usuario.direcciones.find((d) => d.id === direccionId) || {
        id: `dir-${Date.now()}`,
        alias: 'Entrega personalizada (Demo)',
        calle: calleCustom || 'Av. Reforma 250',
        colonia: coloniaCustom || 'Juárez',
        ciudad: ciudadCustom || 'Ciudad de México',
        estado: estadoCustom || 'CDMX',
        cp: cpCustom || '06600',
        esPrincipal: false,
      };

    const orden = completarPedidoDemo({
      nombre,
      email,
      telefono,
      direccion: direccionSeleccionada,
      metodoPago,
    });
    setPedidoConfirmado(orden);
  };

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6 lg:px-8">
      <button
        type="button"
        onClick={() => navegarA('carrito')}
        className="inline-flex items-center gap-2 text-xs text-zinc-400 hover:text-[#D4AF37]"
      >
        <ArrowLeft className="w-4 h-4" />
        Volver a la bolsa
      </button>

      <div className="mt-4 flex flex-col justify-between gap-2 border-b border-white/[0.08] pb-6 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
            Checkout Demostrativo
          </p>
          <h1 className="mt-1 font-display text-3xl font-semibold text-white">
            Finalizar Compra Simulada
          </h1>
        </div>
        <span className="inline-flex items-center gap-1.5 text-xs text-zinc-400">
          <Lock className="w-3.5 h-3.5 text-[#D4AF37]" />
          Entorno de demostración local · Sin pagos reales
        </span>
      </div>

      <form onSubmit={manejarConfirmacion} className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7 space-y-6">
          {/* 1. Datos del cliente */}
          <section className="rounded-lg border border-white/[0.08] bg-[#111114] p-6">
            <h2 className="font-display text-xl font-semibold text-white">
              01. Datos del Cliente
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs text-zinc-400 mb-1">Nombre completo</label>
                <input
                  type="text"
                  required
                  value={nombre}
                  onChange={(e) => setNombre(e.target.value)}
                  className="w-full rounded-md border border-white/15 bg-[#18181D] px-3 py-2.5 text-sm text-white focus:border-[#D4AF37] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs text-zinc-400 mb-1">Correo electrónico</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-md border border-white/15 bg-[#18181D] px-3 py-2.5 text-sm text-white focus:border-[#D4AF37] focus:outline-none"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs text-zinc-400 mb-1">Teléfono de contacto</label>
                <input
                  type="tel"
                  required
                  value={telefono}
                  onChange={(e) => setTelefono(e.target.value)}
                  className="w-full rounded-md border border-white/15 bg-[#18181D] px-3 py-2.5 text-sm text-white focus:border-[#D4AF37] focus:outline-none"
                />
              </div>
            </div>
          </section>

          {/* 2. Dirección */}
          <section className="rounded-lg border border-white/[0.08] bg-[#111114] p-6">
            <h2 className="flex items-center gap-2 font-display text-xl font-semibold text-white">
              <MapPin className="w-5 h-5 text-[#D4AF37]" />
              02. Dirección de Entrega (Demo)
            </h2>
            <div className="mt-4 space-y-2.5">
              {usuario.direcciones.map((dir) => (
                <label
                  key={dir.id}
                  className={`flex cursor-pointer items-start gap-3 rounded-md border p-3.5 text-xs ${
                    direccionId === dir.id
                      ? 'border-[#D4AF37] bg-[#D4AF37]/10'
                      : 'border-white/10'
                  }`}
                >
                  <input
                    type="radio"
                    name="dir"
                    checked={direccionId === dir.id}
                    onChange={() => setDireccionId(dir.id)}
                    className="mt-0.5 accent-[#D4AF37]"
                  />
                  <div>
                    <p className="font-semibold text-white">{dir.alias}</p>
                    <p className="mt-0.5 text-zinc-400">
                      {dir.calle}, {dir.colonia}, {dir.ciudad}, {dir.estado} CP {dir.cp}
                    </p>
                  </div>
                </label>
              ))}
              <label
                className={`flex cursor-pointer items-center gap-3 rounded-md border p-3.5 text-xs ${
                  direccionId === 'nueva'
                    ? 'border-[#D4AF37] bg-[#D4AF37]/10'
                    : 'border-white/10'
                }`}
              >
                <input
                  type="radio"
                  name="dir"
                  checked={direccionId === 'nueva'}
                  onChange={() => setDireccionId('nueva')}
                  className="accent-[#D4AF37]"
                />
                <span className="font-semibold text-white">Ingresar otra dirección de prueba</span>
              </label>
            </div>

            {direccionId === 'nueva' && (
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <input
                  type="text"
                  required
                  placeholder="Calle y número"
                  value={calleCustom}
                  onChange={(e) => setCalleCustom(e.target.value)}
                  className="sm:col-span-2 rounded-md border border-white/15 bg-[#18181D] px-3 py-2 text-xs text-white"
                />
                <input
                  type="text"
                  required
                  placeholder="Colonia"
                  value={coloniaCustom}
                  onChange={(e) => setColoniaCustom(e.target.value)}
                  className="rounded-md border border-white/15 bg-[#18181D] px-3 py-2 text-xs text-white"
                />
                <input
                  type="text"
                  required
                  placeholder="Código Postal"
                  value={cpCustom}
                  onChange={(e) => setCpCustom(e.target.value)}
                  className="rounded-md border border-white/15 bg-[#18181D] px-3 py-2 text-xs text-white"
                />
                <input
                  type="text"
                  required
                  placeholder="Ciudad"
                  value={ciudadCustom}
                  onChange={(e) => setCiudadCustom(e.target.value)}
                  className="rounded-md border border-white/15 bg-[#18181D] px-3 py-2 text-xs text-white"
                />
                <input
                  type="text"
                  required
                  placeholder="Estado"
                  value={estadoCustom}
                  onChange={(e) => setEstadoCustom(e.target.value)}
                  className="rounded-md border border-white/15 bg-[#18181D] px-3 py-2 text-xs text-white"
                />
              </div>
            )}
          </section>

          {/* 3. Envío y Pago Simulado */}
          <section className="rounded-lg border border-white/[0.08] bg-[#111114] p-6 space-y-5">
            <div>
              <h2 className="flex items-center gap-2 font-display text-xl font-semibold text-white">
                <Truck className="w-5 h-5 text-[#D4AF37]" />
                03. Método de Envío
              </h2>
              <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3">
                {(
                  [
                    ['estandar', 'Estándar', '3 a 5 días'],
                    ['express', 'Express', '24 a 48 horas'],
                    ['vip_concierge', 'Concierge VIP', 'Mismo día'],
                  ] as const
                ).map(([id, t, sub]) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setMetodoEnvio(id)}
                    className={`rounded-md border p-3 text-left text-xs transition-colors ${
                      metodoEnvio === id
                        ? 'border-[#D4AF37] bg-[#D4AF37]/10 text-white'
                        : 'border-white/10 text-zinc-400'
                    }`}
                  >
                    <p className="font-semibold">{t}</p>
                    <p className="mt-0.5 opacity-80">{sub}</p>
                  </button>
                ))}
              </div>
            </div>

            <div className="border-t border-white/[0.08] pt-5">
              <h2 className="flex items-center gap-2 font-display text-xl font-semibold text-white">
                <CreditCard className="w-5 h-5 text-[#D4AF37]" />
                04. Método de Pago de Demostración
              </h2>
              <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {(
                  [
                    ['tarjeta_demo', 'Tarjeta Crédito/Débito (Simulación)'],
                    ['transferencia_spei_demo', 'Transferencia SPEI (Simulación)'],
                    ['santix_wallet_demo', 'SANTIX Wallet (Saldo Demo)'],
                    ['pago_contra_entrega_demo', 'Pago contra entrega (Simulación)'],
                  ] as [MetodoPagoDemo, string][]
                ).map(([id, label]) => (
                  <label
                    key={id}
                    className={`flex cursor-pointer items-center gap-2.5 rounded-md border p-3 text-xs ${
                      metodoPago === id
                        ? 'border-[#D4AF37] bg-[#D4AF37]/10 text-white'
                        : 'border-white/10 text-zinc-400'
                    }`}
                  >
                    <input
                      type="radio"
                      name="pago"
                      checked={metodoPago === id}
                      onChange={() => setMetodoPago(id)}
                      className="accent-[#D4AF37]"
                    />
                    <span>{label}</span>
                  </label>
                ))}
              </div>
            </div>
          </section>
        </div>

        {/* Resumen derecho */}
        <aside className="lg:col-span-5">
          <div className="sticky top-24 rounded-lg border border-white/[0.08] bg-[#111114] p-6">
            <h2 className="font-display text-2xl font-semibold text-white">
              Resumen de Compra
            </h2>
            <div className="mt-4 divide-y divide-white/[0.06] max-h-72 overflow-y-auto pr-1">
              {carrito.map((item, idx) => {
                const prod = mapaProductos.get(item.productoId);
                if (!prod) return null;
                return (
                  <div key={idx} className="flex items-center justify-between gap-3 py-3 text-xs">
                    <div className="min-w-0">
                      <p className="truncate font-medium text-white">{prod.nombre}</p>
                      <p className="text-zinc-400">
                        {item.talla} · {item.color} · Cant: {item.cantidad}
                      </p>
                    </div>
                    <span className="font-semibold text-white tabular-nums shrink-0">
                      {formatearMXN(prod.precioMXN * item.cantidad)}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="mt-4 space-y-2 border-t border-white/[0.08] pt-4 text-sm">
              <div className="flex justify-between text-zinc-400">
                <span>Subtotal</span>
                <span className="tabular-nums text-white">
                  {formatearMXN(resumenCarrito.subtotalMXN)}
                </span>
              </div>
              {resumenCarrito.descuentoMXN > 0 && (
                <div className="flex justify-between text-emerald-400">
                  <span>Descuento</span>
                  <span className="tabular-nums">
                    -{formatearMXN(resumenCarrito.descuentoMXN)}
                  </span>
                </div>
              )}
              <div className="flex justify-between text-zinc-400">
                <span>Envío</span>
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
            </div>

            <button
              type="submit"
              className="mt-6 w-full rounded-md bg-[#D4AF37] py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-[#050505] hover:bg-[#E5C158] transition-colors"
            >
              Confirmar Pedido (Demostración)
            </button>
          </div>
        </aside>
      </form>
    </div>
  );
};
