import React, { useState } from 'react';
import {
  Briefcase,
  Gift,
  Layers,
  PackageOpen,
  RefreshCw,
  Repeat,
  ShoppingBag,
  Sparkles,
  Store,
} from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { useSantix } from '../context/SantixContext';
import { formatearMXN } from '../services/catalogService';
import type { CategoriaOficial } from '../types/santix';

export const BusinessModelsPage: React.FC = () => {
  const {
    vistaActual,
    productos,
    agregarAlCarrito,
    bundles,
    mysteryBoxes,
    solicitudesTradeIn,
    registrarTradeInDemo,
    publicacionesResale,
    agregarPublicacionResale,
    tarjetasRegalo,
    crearTarjetaRegaloDemo,
    vendedoresMarketplace,
    registrarVendedorMarketplace,
    abrirProducto,
    mostrarToast,
  } = useSantix();

  // Build Your Outfit state
  const ropaList = productos.filter((p) => p.categoria === 'Ropa para hombre');
  const calzadoList = productos.filter(
    (p) => p.categoria === 'Tenis' || p.categoria === 'Calzado'
  );
  const perfumeList = productos.filter((p) => p.categoria === 'Perfumes');
  const accList = productos.filter((p) => p.categoria === 'Accesorios');

  const [selRopa, setSelRopa] = useState(ropaList[0]?.id || '');
  const [selCalzado, setSelCalzado] = useState(calzadoList[0]?.id || '');
  const [selPerfume, setSelPerfume] = useState(perfumeList[0]?.id || '');
  const [selAcc, setSelAcc] = useState(accList[0]?.id || '');

  // Trade-In state
  const [tiCat, setTiCat] = useState<CategoriaOficial>('Tenis');
  const [tiMarca, setTiMarca] = useState('Jordan');
  const [tiModelo, setTiModelo] = useState('');
  const [tiCondicion, setTiCondicion] = useState<'Como nuevo' | 'Excelente' | 'Buen estado'>(
    'Excelente'
  );
  const [tiTalla, setTiTalla] = useState('27 MX');

  // Resale state
  const [resProdId, setResProdId] = useState('stx-ten-012');
  const [resVendedor, setResVendedor] = useState('');
  const [resTalla, setResTalla] = useState('27 MX');
  const [resPrecio, setResPrecio] = useState(4500);

  // Gift card state
  const [gcDest, setGcDest] = useState('');
  const [gcRem, setGcRem] = useState('Santiago Suárez');
  const [gcMonto, setGcMonto] = useState(3000);
  const [gcMensaje, setGcMensaje] = useState('El estilo no se impone. Se distingue.');
  const [gcConsulta, setGcConsulta] = useState('SANTIX-GIFT-2026');

  // Business B2B state
  const [bizEmpresa, setBizEmpresa] = useState('');
  const [bizPiezas, setBizPiezas] = useState(25);
  const [bizCat, setBizCat] = useState<CategoriaOficial>('Ropa para hombre');

  // Marketplace state
  const [mktTienda, setMktTienda] = useState('');
  const [mktResp, setMktResp] = useState('');
  const [mktEsp, setMktEsp] = useState<CategoriaOficial>('Accesorios');

  if (vistaActual === 'outfit') {
    const pRopa = productos.find((p) => p.id === selRopa);
    const pCal = productos.find((p) => p.id === selCalzado);
    const pPer = productos.find((p) => p.id === selPerfume);
    const pAcc = productos.find((p) => p.id === selAcc);
    const elegidos = [pRopa, pCal, pPer, pAcc].filter((x): x is NonNullable<typeof x> => Boolean(x));
    const total = elegidos.reduce((s, p) => s + p.precioMXN, 0);

    return (
      <div className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6 lg:px-8">
        <div className="border-b border-white/[0.08] pb-6">
          <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
            <Layers className="w-4 h-4" />
            Configurador de Conjunto Masculino
          </p>
          <h1 className="mt-1 font-display text-3xl font-semibold text-white">
            Build Your Outfit
          </h1>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5 rounded-lg border border-white/[0.08] bg-[#111114] p-6 space-y-4">
            <div>
              <label className="block text-xs text-zinc-400 mb-1">1. Ropa para hombre</label>
              <select
                value={selRopa}
                onChange={(e) => setSelRopa(e.target.value)}
                className="w-full rounded-md border border-white/15 bg-[#18181D] px-3 py-2 text-xs text-white"
              >
                {ropaList.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.marca} — {p.nombre} ({formatearMXN(p.precioMXN)})
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs text-zinc-400 mb-1">2. Tenis o Calzado</label>
              <select
                value={selCalzado}
                onChange={(e) => setSelCalzado(e.target.value)}
                className="w-full rounded-md border border-white/15 bg-[#18181D] px-3 py-2 text-xs text-white"
              >
                {calzadoList.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.marca} — {p.nombre} ({formatearMXN(p.precioMXN)})
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs text-zinc-400 mb-1">3. Perfume</label>
              <select
                value={selPerfume}
                onChange={(e) => setSelPerfume(e.target.value)}
                className="w-full rounded-md border border-white/15 bg-[#18181D] px-3 py-2 text-xs text-white"
              >
                {perfumeList.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.marca} — {p.nombre} ({formatearMXN(p.precioMXN)})
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs text-zinc-400 mb-1">4. Accesorio</label>
              <select
                value={selAcc}
                onChange={(e) => setSelAcc(e.target.value)}
                className="w-full rounded-md border border-white/15 bg-[#18181D] px-3 py-2 text-xs text-white"
              >
                {accList.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.marca} — {p.nombre} ({formatearMXN(p.precioMXN)})
                  </option>
                ))}
              </select>
            </div>

            <div className="border-t border-white/[0.08] pt-4">
              <div className="flex justify-between text-sm">
                <span className="text-zinc-400">Inversión del outfit</span>
                <span className="font-semibold text-[#D4AF37] tabular-nums">
                  {formatearMXN(total)}
                </span>
              </div>
              <button
                type="button"
                onClick={() => {
                  elegidos.forEach((p) => agregarAlCarrito(p));
                  mostrarToast('Conjunto completo añadido al carrito', 'exito');
                }}
                className="mt-4 w-full rounded-md bg-[#D4AF37] py-3 text-xs font-bold uppercase tracking-wider text-[#050505]"
              >
                Agregar conjunto al carrito
              </button>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {elegidos.map((p) => (
              <ProductCard key={p.id} producto={p} />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (vistaActual === 'bundles') {
    return (
      <div className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6 lg:px-8">
        <div className="border-b border-white/[0.08] pb-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
            Paquetes Curados (Demostración)
          </p>
          <h1 className="mt-1 font-display text-3xl font-semibold text-white">SANTIX Bundles</h1>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {bundles.map((b) => {
            const items = b.productosIds
              .map((id) => productos.find((p) => p.id === id))
              .filter((x): x is NonNullable<typeof x> => Boolean(x));
            const regular = items.reduce((s, p) => s + p.precioMXN, 0);
            const conDesc = Math.round(regular * (1 - b.descuentoPct / 100));
            return (
              <div
                key={b.id}
                className="flex flex-col justify-between rounded-lg border border-white/[0.08] bg-[#111114] p-6"
              >
                <div>
                  <span className="text-xs font-semibold text-[#D4AF37]">
                    Ahorro simulado {b.descuentoPct}%
                  </span>
                  <h2 className="mt-1 font-display text-2xl text-white">{b.nombre}</h2>
                  <p className="mt-2 text-sm text-zinc-400">{b.descripcion}</p>
                  <ul className="mt-5 space-y-2 border-t border-white/[0.06] pt-4 text-xs text-zinc-300">
                    {items.map((it) => (
                      <li key={it.id} className="flex justify-between gap-2">
                        <span className="truncate">
                          {it.marca} · {it.nombre}
                        </span>
                        <span className="tabular-nums text-zinc-400">
                          {formatearMXN(it.precioMXN)}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 border-t border-white/[0.08] pt-4">
                  <div className="flex items-baseline justify-between">
                    <span className="text-xs text-zinc-500 line-through tabular-nums">
                      {formatearMXN(regular)}
                    </span>
                    <span className="text-xl font-semibold text-[#D4AF37] tabular-nums">
                      {formatearMXN(conDesc)}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      items.forEach((it) => agregarAlCarrito(it));
                      mostrarToast(`${b.nombre} agregado a la bolsa`, 'exito');
                    }}
                    className="mt-4 w-full rounded-md bg-[#D4AF37] py-2.5 text-xs font-bold uppercase tracking-wider text-[#050505]"
                  >
                    Agregar paquete
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  if (vistaActual === 'tradein') {
    return (
      <div className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6 lg:px-8">
        <div className="border-b border-white/[0.08] pb-6">
          <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
            <RefreshCw className="w-4 h-4" />
            Valuación Simulada de Artículos
          </p>
          <h1 className="mt-1 font-display text-3xl font-semibold text-white">SANTIX Trade-In</h1>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              registrarTradeInDemo({
                categoria: tiCat,
                marca: tiMarca,
                modelo: tiModelo || 'Modelo seleccionado',
                condicion: tiCondicion,
                talla: tiTalla,
              });
              setTiModelo('');
            }}
            className="lg:col-span-5 rounded-lg border border-white/[0.08] bg-[#111114] p-6 space-y-4"
          >
            <h2 className="font-display text-2xl text-white">Registrar Artículo Usado</h2>
            <div>
              <label className="block text-xs text-zinc-400 mb-1">Categoría</label>
              <select
                value={tiCat}
                onChange={(e) => setTiCat(e.target.value as CategoriaOficial)}
                className="w-full rounded-md border border-white/15 bg-[#18181D] px-3 py-2 text-xs text-white"
              >
                <option value="Tenis">Tenis</option>
                <option value="Calzado">Calzado</option>
                <option value="Accesorios">Accesorios</option>
                <option value="Ropa para hombre">Ropa para hombre</option>
              </select>
            </div>
            <input
              type="text"
              required
              placeholder="Marca (ej. Jordan, Tissot, Hugo Boss)"
              value={tiMarca}
              onChange={(e) => setTiMarca(e.target.value)}
              className="w-full rounded-md border border-white/15 bg-[#18181D] px-3 py-2 text-xs text-white"
            />
            <input
              type="text"
              required
              placeholder="Modelo exacto"
              value={tiModelo}
              onChange={(e) => setTiModelo(e.target.value)}
              className="w-full rounded-md border border-white/15 bg-[#18181D] px-3 py-2 text-xs text-white"
            />
            <div className="grid grid-cols-2 gap-3">
              <select
                value={tiCondicion}
                onChange={(e) => setTiCondicion(e.target.value as typeof tiCondicion)}
                className="rounded-md border border-white/15 bg-[#18181D] px-3 py-2 text-xs text-white"
              >
                <option value="Como nuevo">Como nuevo</option>
                <option value="Excelente">Excelente</option>
                <option value="Buen estado">Buen estado</option>
              </select>
              <input
                type="text"
                value={tiTalla}
                onChange={(e) => setTiTalla(e.target.value)}
                placeholder="Talla"
                className="rounded-md border border-white/15 bg-[#18181D] px-3 py-2 text-xs text-white"
              />
            </div>
            <button
              type="submit"
              className="w-full rounded-md bg-[#D4AF37] py-3 text-xs font-bold uppercase tracking-wider text-[#050505]"
            >
              Obtener cotización simulada
            </button>
          </form>

          <div className="lg:col-span-7 space-y-4">
            <h2 className="font-display text-2xl text-white">Cotizaciones Registradas (Demo)</h2>
            {solicitudesTradeIn.map((s) => (
              <div
                key={s.id}
                className="flex items-center justify-between rounded-lg border border-white/[0.08] bg-[#111114] p-5"
              >
                <div>
                  <p className="text-xs text-[#D4AF37]">
                    {s.categoria} · {s.condicion} · Talla {s.talla}
                  </p>
                  <p className="text-base font-semibold text-white">
                    {s.marca} — {s.modelo}
                  </p>
                  <p className="text-xs text-zinc-500">
                    {s.fecha} · {s.estado}
                  </p>
                </div>
                <span className="text-lg font-semibold text-[#D4AF37] tabular-nums">
                  {formatearMXN(s.cotizacionMXN)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (vistaActual === 'resale') {
    return (
      <div className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6 lg:px-8">
        <div className="border-b border-white/[0.08] pb-6">
          <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
            <Repeat className="w-4 h-4" />
            Reventa Curada · Verificación Simulada
          </p>
          <h1 className="mt-1 font-display text-3xl font-semibold text-white">SANTIX Resale</h1>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {publicacionesResale.map((pub) => {
              const prod = productos.find((p) => p.id === pub.productoId);
              if (!prod) return null;
              return (
                <div
                  key={pub.id}
                  className="rounded-lg border border-white/[0.08] bg-[#111114] p-5 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-[#D4AF37] font-semibold">
                        Verificación: {pub.estadoVerificacion} (Demo)
                      </span>
                      <span className="text-zinc-400">★ {pub.reputacion.toFixed(1)}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => abrirProducto(prod.id)}
                      className="mt-2 text-left text-base font-semibold text-white hover:text-[#D4AF37]"
                    >
                      {prod.marca} · {prod.nombre}
                    </button>
                    <p className="mt-1 text-xs text-zinc-400">
                      Vendedor: {pub.vendedor} · Talla {pub.talla} · {pub.condicion}
                    </p>
                  </div>
                  <div className="mt-5 flex items-center justify-between border-t border-white/[0.06] pt-4">
                    <span className="text-lg font-semibold text-white tabular-nums">
                      {formatearMXN(pub.precioResaleMXN)}
                    </span>
                    <button
                      type="button"
                      onClick={() => agregarAlCarrito(prod, pub.talla)}
                      className="inline-flex items-center gap-1.5 rounded bg-[#D4AF37] px-3 py-2 text-xs font-bold text-[#050505]"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      Comprar demo
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              agregarPublicacionResale({
                productoId: resProdId,
                vendedor: resVendedor || 'Coleccionista_MX',
                reputacion: 4.9,
                talla: resTalla,
                condicion: 'Nuevo sin usar (Deadstock)',
                precioResaleMXN: resPrecio,
              });
              setResVendedor('');
            }}
            className="lg:col-span-4 rounded-lg border border-white/[0.08] bg-[#111114] p-6 space-y-4 h-fit"
          >
            <h2 className="font-display text-2xl text-white">Publicar Pieza en Resale</h2>
            <select
              value={resProdId}
              onChange={(e) => setResProdId(e.target.value)}
              className="w-full rounded-md border border-white/15 bg-[#18181D] px-3 py-2 text-xs text-white"
            >
              {productos
                .filter((p) => p.categoria === 'Tenis' || p.categoria === 'Accesorios')
                .slice(0, 15)
                .map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.marca} — {p.nombre}
                  </option>
                ))}
            </select>
            <input
              type="text"
              required
              placeholder="Tu alias de vendedor"
              value={resVendedor}
              onChange={(e) => setResVendedor(e.target.value)}
              className="w-full rounded-md border border-white/15 bg-[#18181D] px-3 py-2 text-xs text-white"
            />
            <div className="grid grid-cols-2 gap-3">
              <input
                type="text"
                value={resTalla}
                onChange={(e) => setResTalla(e.target.value)}
                placeholder="Talla"
                className="rounded-md border border-white/15 bg-[#18181D] px-3 py-2 text-xs text-white"
              />
              <input
                type="number"
                min={500}
                value={resPrecio}
                onChange={(e) => setResPrecio(Number(e.target.value))}
                className="rounded-md border border-white/15 bg-[#18181D] px-3 py-2 text-xs text-white"
              />
            </div>
            <button
              type="submit"
              className="w-full rounded-md bg-[#D4AF37] py-3 text-xs font-bold uppercase tracking-wider text-[#050505]"
            >
              Enviar a revisión simulada
            </button>
          </form>
        </div>
      </div>
    );
  }

  if (vistaActual === 'mysterybox') {
    return (
      <div className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6 lg:px-8">
        <div className="border-b border-white/[0.08] pb-6">
          <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
            <PackageOpen className="w-4 h-4" />
            Curaduría Sorpresa (Demostración)
          </p>
          <h1 className="mt-1 font-display text-3xl font-semibold text-white">
            SANTIX Mystery Box
          </h1>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {mysteryBoxes.map((m) => (
            <div
              key={m.id}
              className="flex flex-col justify-between rounded-lg border border-white/[0.08] bg-[#111114] p-7"
            >
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#D4AF37]">
                  {m.nivel}
                </p>
                <h2 className="mt-2 font-display text-2xl font-semibold text-white">{m.nombre}</h2>
                <p className="mt-3 text-sm text-zinc-300">{m.contenidoDesc}</p>
                <p className="mt-4 text-xs text-zinc-500 tabular-nums">
                  Valor comercial estimado: {formatearMXN(m.valorEstimadoMXN)}
                </p>
              </div>
              <div className="mt-6 border-t border-white/[0.08] pt-4">
                <p className="text-2xl font-semibold text-white tabular-nums">
                  {formatearMXN(m.precioMXN)}
                </p>
                <button
                  type="button"
                  onClick={() =>
                    mostrarToast(`${m.nombre} reservada en modo demostración`, 'exito')
                  }
                  className="mt-4 w-full rounded-md bg-[#D4AF37] py-3 text-xs font-bold uppercase tracking-wider text-[#050505]"
                >
                  Reservar Mystery Box (Demo)
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (vistaActual === 'ediciones') {
    const limitadas = productos.filter(
      (p) =>
        p.etiquetas.includes('Edición Limitada') ||
        p.etiquetas.includes('Exclusivo') ||
        p.disponibilidad === 'Edición limitada'
    );
    return (
      <div className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6 lg:px-8">
        <div className="border-b border-white/[0.08] pb-6">
          <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
            <Sparkles className="w-4 h-4" />
            Disponibilidad Simulada Acotada
          </p>
          <h1 className="mt-1 font-display text-3xl font-semibold text-white">
            Ediciones Limitadas y Exclusivas
          </h1>
        </div>
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {limitadas.slice(0, 18).map((p) => (
            <ProductCard key={p.id} producto={p} />
          ))}
        </div>
      </div>
    );
  }

  if (vistaActual === 'giftcards') {
    const encontrada = tarjetasRegalo.find(
      (t) => t.codigo.toUpperCase() === gcConsulta.trim().toUpperCase()
    );
    return (
      <div className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6 lg:px-8">
        <div className="border-b border-white/[0.08] pb-6">
          <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
            <Gift className="w-4 h-4" />
            Tarjetas Digitales Demostrativas
          </p>
          <h1 className="mt-1 font-display text-3xl font-semibold text-white">
            Tarjetas de Regalo SANTIX
          </h1>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const nueva = crearTarjetaRegaloDemo({
                destinatario: gcDest,
                remitente: gcRem,
                montoMXN: gcMonto,
                mensaje: gcMensaje,
              });
              setGcConsulta(nueva.codigo);
              setGcDest('');
            }}
            className="lg:col-span-6 rounded-lg border border-white/[0.08] bg-[#111114] p-6 space-y-4"
          >
            <h2 className="font-display text-2xl text-white">Emitir Tarjeta Demo</h2>
            <input
              type="text"
              required
              placeholder="Nombre del destinatario"
              value={gcDest}
              onChange={(e) => setGcDest(e.target.value)}
              className="w-full rounded-md border border-white/15 bg-[#18181D] px-3 py-2 text-xs text-white"
            />
            <input
              type="text"
              required
              placeholder="De parte de"
              value={gcRem}
              onChange={(e) => setGcRem(e.target.value)}
              className="w-full rounded-md border border-white/15 bg-[#18181D] px-3 py-2 text-xs text-white"
            />
            <div className="grid grid-cols-4 gap-2">
              {[1000, 2500, 5000, 10000].map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setGcMonto(m)}
                  className={`rounded border py-2 text-xs tabular-nums ${
                    gcMonto === m
                      ? 'border-[#D4AF37] bg-[#D4AF37] text-[#050505] font-bold'
                      : 'border-white/10 text-zinc-300'
                  }`}
                >
                  ${m.toLocaleString('es-MX')}
                </button>
              ))}
            </div>
            <input
              type="text"
              value={gcMensaje}
              onChange={(e) => setGcMensaje(e.target.value)}
              placeholder="Mensaje personal"
              className="w-full rounded-md border border-white/15 bg-[#18181D] px-3 py-2 text-xs text-white"
            />
            <button
              type="submit"
              className="w-full rounded-md bg-[#D4AF37] py-3 text-xs font-bold uppercase tracking-wider text-[#050505]"
            >
              Generar tarjeta demo
            </button>
          </form>

          <div className="lg:col-span-6 space-y-5">
            <div className="rounded-lg border border-white/[0.08] bg-[#111114] p-6">
              <h2 className="font-display text-2xl text-white">Consultar Saldo Demo</h2>
              <input
                type="text"
                value={gcConsulta}
                onChange={(e) => setGcConsulta(e.target.value)}
                className="mt-3 w-full rounded-md border border-white/15 bg-[#18181D] px-3 py-2 text-sm font-mono uppercase text-white"
              />
              {encontrada ? (
                <div className="mt-4 rounded border border-[#D4AF37]/40 bg-[#16140E] p-4">
                  <p className="font-mono text-sm text-[#D4AF37]">{encontrada.codigo}</p>
                  <p className="mt-1 text-lg font-semibold text-white tabular-nums">
                    Saldo disponible: {formatearMXN(encontrada.saldoDisponibleMXN)}
                  </p>
                  <p className="mt-1 text-xs text-zinc-300">
                    Para {encontrada.destinatario} · &ldquo;{encontrada.mensaje}&rdquo;
                  </p>
                </div>
              ) : (
                <p className="mt-3 text-xs text-zinc-500">
                  Prueba con SANTIX-GIFT-2026 o genera una nueva tarjeta.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (vistaActual === 'business') {
    const descuentoVolumen = bizPiezas >= 100 ? 18 : bizPiezas >= 50 ? 12 : bizPiezas >= 20 ? 8 : 4;
    const precioPromedio = 2800;
    const estimadoMXN = Math.round(bizPiezas * precioPromedio * (1 - descuentoVolumen / 100));

    return (
      <div className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6 lg:px-8">
        <div className="border-b border-white/[0.08] pb-6">
          <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
            <Briefcase className="w-4 h-4" />
            Compras por Volumen y Clientes Corporativos
          </p>
          <h1 className="mt-1 font-display text-3xl font-semibold text-white">SANTIX Business</h1>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              mostrarToast(
                `Cotización corporativa demo generada para ${bizEmpresa || 'Empresa'}`,
                'exito'
              );
              setBizEmpresa('');
            }}
            className="lg:col-span-6 rounded-lg border border-white/[0.08] bg-[#111114] p-6 space-y-4"
          >
            <h2 className="font-display text-2xl text-white">Simulador Corporativo</h2>
            <input
              type="text"
              required
              placeholder="Razón social o empresa"
              value={bizEmpresa}
              onChange={(e) => setBizEmpresa(e.target.value)}
              className="w-full rounded-md border border-white/15 bg-[#18181D] px-3 py-2.5 text-xs text-white"
            />
            <select
              value={bizCat}
              onChange={(e) => setBizCat(e.target.value as CategoriaOficial)}
              className="w-full rounded-md border border-white/15 bg-[#18181D] px-3 py-2.5 text-xs text-white"
            >
              <option value="Ropa para hombre">Uniformes Ejecutivos / Sastrería</option>
              <option value="Accesorios">Regalos Corporativos (Relojes / Carteras)</option>
              <option value="Perfumes">Kits de Fragancias Ejecutivas</option>
              <option value="Ropa deportiva">Equipamiento Deportivo Empresarial</option>
            </select>
            <div>
              <div className="flex justify-between text-xs text-zinc-300 mb-1">
                <span>Volumen de piezas</span>
                <span className="font-semibold text-[#D4AF37] tabular-nums">{bizPiezas} uds</span>
              </div>
              <input
                type="range"
                min={10}
                max={250}
                step={5}
                value={bizPiezas}
                onChange={(e) => setBizPiezas(Number(e.target.value))}
                className="w-full accent-[#D4AF37]"
              />
            </div>
            <button
              type="submit"
              className="w-full rounded-md bg-[#D4AF37] py-3 text-xs font-bold uppercase tracking-wider text-[#050505]"
            >
              Solicitar propuesta demostrativa
            </button>
          </form>

          <div className="lg:col-span-6 rounded-lg border border-[#D4AF37]/30 bg-[#111114] p-7 flex flex-col justify-center">
            <p className="text-xs uppercase tracking-widest text-[#D4AF37]">
              Estimación de Volumen ({bizCat})
            </p>
            <p className="mt-3 font-display text-4xl font-semibold text-white tabular-nums">
              {formatearMXN(estimadoMXN)}
            </p>
            <p className="mt-2 text-sm text-zinc-300">
              Incluye descuento escalonado simulado del{' '}
              <strong className="text-[#D4AF37]">{descuentoVolumen}%</strong> por {bizPiezas}{' '}
              unidades.
            </p>
          </div>
        </div>
      </div>
    );
  }

  // Marketplace
  return (
    <div className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6 lg:px-8">
      <div className="border-b border-white/[0.08] pb-6">
        <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
          <Store className="w-4 h-4" />
          Boutiques y Vendedores Autorizados (Demostración)
        </p>
        <h1 className="mt-1 font-display text-3xl font-semibold text-white">
          SANTIX Marketplace
        </h1>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7 space-y-4">
          {vendedoresMarketplace.map((v) => (
            <div
              key={v.id}
              className="flex flex-wrap items-center justify-between gap-4 rounded-lg border border-white/[0.08] bg-[#111114] p-5"
            >
              <div>
                <h2 className="text-base font-semibold text-white">{v.nombreTienda}</h2>
                <p className="text-xs text-zinc-400">
                  Responsable: {v.responsable} · Especialidad: {v.especialidad}
                </p>
                <p className="mt-1 text-xs text-zinc-500 tabular-nums">
                  Comisión plataforma: {v.comisionPct}% · Ventas demo: {v.ventasDemo}
                </p>
              </div>
              <span
                className={`text-xs font-semibold ${
                  v.estadoRevision === 'Aprobado' ? 'text-emerald-400' : 'text-[#D4AF37]'
                }`}
              >
                {v.estadoRevision}
              </span>
            </div>
          ))}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            registrarVendedorMarketplace({
              nombreTienda: mktTienda,
              responsable: mktResp,
              especialidad: mktEsp,
              comisionPct: 12,
            });
            setMktTienda('');
            setMktResp('');
          }}
          className="lg:col-span-5 rounded-lg border border-white/[0.08] bg-[#111114] p-6 space-y-4 h-fit"
        >
          <h2 className="font-display text-2xl text-white">Registro de Vendedor (Demo)</h2>
          <input
            type="text"
            required
            placeholder="Nombre de boutique o distribuidor"
            value={mktTienda}
            onChange={(e) => setMktTienda(e.target.value)}
            className="w-full rounded-md border border-white/15 bg-[#18181D] px-3 py-2 text-xs text-white"
          />
          <input
            type="text"
            required
            placeholder="Nombre del responsable"
            value={mktResp}
            onChange={(e) => setMktResp(e.target.value)}
            className="w-full rounded-md border border-white/15 bg-[#18181D] px-3 py-2 text-xs text-white"
          />
          <select
            value={mktEsp}
            onChange={(e) => setMktEsp(e.target.value as CategoriaOficial)}
            className="w-full rounded-md border border-white/15 bg-[#18181D] px-3 py-2 text-xs text-white"
          >
            <option value="Ropa para hombre">Ropa para hombre</option>
            <option value="Ropa deportiva">Ropa deportiva</option>
            <option value="Tenis">Tenis</option>
            <option value="Perfumes">Perfumes</option>
            <option value="Accesorios">Accesorios</option>
            <option value="Calzado">Calzado</option>
          </select>
          <button
            type="submit"
            className="w-full rounded-md bg-[#D4AF37] py-3 text-xs font-bold uppercase tracking-wider text-[#050505]"
          >
            Enviar solicitud demo
          </button>
        </form>
      </div>
    </div>
  );
};
