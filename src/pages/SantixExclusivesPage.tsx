import React, { useEffect, useState } from 'react';
import {
  Award,
  Bell,
  Camera,
  Check,
  Clock,
  Crown,
  Flame,
  GitCompare,
  QrCode,
  ShieldCheck,
  Sparkles,
  Tag,
  Wallet,
  X,
} from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { ProductVisual } from '../components/ProductVisual';
import { useSantix } from '../context/SantixContext';
import { formatearMXN } from '../services/catalogService';
import { calcularNivelClub } from '../services/commerceService';
import {
  generarRecomendacionStylist,
  type EstiloStylist,
  type OcasionStylist,
  type PresupuestoStylist,
} from '../services/stylistService';
import type { EstadoAutenticidad } from '../types/santix';

function formatCountdown(isoTarget: string, nowMs: number) {
  const diff = Math.max(0, new Date(isoTarget).getTime() - nowMs);
  const h = Math.floor(diff / (1000 * 60 * 60));
  const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const s = Math.floor((diff % (1000 * 60)) / 1000);
  return `${String(h).padStart(2, '0')}h : ${String(m).padStart(2, '0')}m : ${String(s).padStart(2, '0')}s`;
}

export const SantixExclusivesPage: React.FC = () => {
  const {
    vistaActual,
    productos,
    usuario,
    agregarAlCarrito,
    abrirProducto,
    navegarA,
    drops,
    toggleRecordatorioDrop,
    reservarDropDemo,
    activarPrimeDemo,
    cancelarPrimeDemo,
    registrosAutenticidad,
    verificarCodigoAutenticidad,
    comparadorIds,
    toggleComparador,
    limpiarComparador,
    cuponesDisponibles,
    mostrarToast,
  } = useSantix();

  // State para SANTIX Stylist
  const [ocasion, setOcasion] = useState<OcasionStylist>('Ejecutivo y Negocios');
  const [estilo, setEstilo] = useState<EstiloStylist>('Clásico Sastre');
  const [presupuesto, setPresupuesto] = useState<PresupuestoStylist>('Premium');

  // State para Drops countdown
  const [nowMs, setNowMs] = useState(Date.now());
  useEffect(() => {
    if (vistaActual !== 'drops') return;
    const t = window.setInterval(() => setNowMs(Date.now()), 1000);
    return () => window.clearInterval(t);
  }, [vistaActual]);

  // State para Autenticidad
  const [codigoAuth, setCodigoAuth] = useState('STX-VER-88412');
  const [marcaAuth, setMarcaAuth] = useState('Jordan');
  const [modeloAuth, setModeloAuth] = useState('Air Jordan 1 Retro High OG');
  const [resultadoAuthId, setResultadoAuthId] = useState<string | null>(
    registrosAutenticidad[0]?.id || null
  );

  // State para Probador Virtual (preparado AR)
  const [estaturaCm, setEstaturaCm] = useState(178);
  const [complexion, setComplexion] = useState<'Delgada' | 'Atlética' | 'Robusta'>('Atlética');
  const [prendaProbadorId, setPrendaProbadorId] = useState(productos[0]?.id || '');

  // State para Escáner
  const [codigoEscaner, setCodigoEscaner] = useState('STX-TEN-012');

  if (vistaActual === 'stylist') {
    const recomendacion = generarRecomendacionStylist(productos, ocasion, estilo, presupuesto);
    const piezas = recomendacion
      ? [
          { rol: 'Prenda Superior', prod: recomendacion.prendaSuperior },
          { rol: 'Calzado / Tenis', prod: recomendacion.calzadoOTenis },
          { rol: 'Fragancia', prod: recomendacion.perfume },
          { rol: 'Accesorio', prod: recomendacion.accesorio },
        ]
      : [];

    return (
      <div className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6 lg:px-8">
        <div className="border-b border-white/[0.08] pb-6">
          <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
            <Sparkles className="w-4 h-4" />
            SANTIX Stylist · Motor Local Fase 1
          </p>
          <h1 className="mt-1 font-display text-3xl font-semibold text-white sm:text-4xl">
            Asistente de Estilo Masculino
          </h1>
          <p className="mt-2 text-sm text-zinc-400">
            Combina ropa, tenis o calzado, perfume y accesorios utilizando exclusivamente el
            catálogo local de SANTIX COMPANY (sin conexión a Gemini API en Fase 1).
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4 rounded-lg border border-white/[0.08] bg-[#111114] p-6 space-y-5">
            <div>
              <label className="block text-xs font-medium text-zinc-300 mb-2">Ocasión</label>
              <select
                value={ocasion}
                onChange={(e) => setOcasion(e.target.value as OcasionStylist)}
                className="w-full rounded-md border border-white/15 bg-[#18181D] px-3 py-2.5 text-sm text-white"
              >
                <option value="Ejecutivo y Negocios">Ejecutivo y Negocios</option>
                <option value="Gala y Etiqueta">Gala y Etiqueta</option>
                <option value="Urbano Nocturno">Urbano Nocturno</option>
                <option value="Entrenamiento Alto Rendimiento">Entrenamiento Alto Rendimiento</option>
                <option value="Casual Fin de Semana">Casual Fin de Semana</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-300 mb-2">Estilo</label>
              <select
                value={estilo}
                onChange={(e) => setEstilo(e.target.value as EstiloStylist)}
                className="w-full rounded-md border border-white/15 bg-[#18181D] px-3 py-2.5 text-sm text-white"
              >
                <option value="Clásico Sastre">Clásico Sastre</option>
                <option value="Minimalista Oscuro">Minimalista Oscuro</option>
                <option value="Streetwear Lujo">Streetwear Lujo</option>
                <option value="Atlético Técnico">Atlético Técnico</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-300 mb-2">
                Nivel de Presupuesto
              </label>
              <div className="grid grid-cols-2 gap-2">
                {(['Económico', 'Intermedio', 'Premium', 'Todos'] as PresupuestoStylist[]).map(
                  (p) => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => setPresupuesto(p)}
                      className={`rounded-md border py-2 text-xs font-medium ${
                        presupuesto === p
                          ? 'border-[#D4AF37] bg-[#D4AF37] text-[#050505] font-semibold'
                          : 'border-white/10 text-zinc-300'
                      }`}
                    >
                      {p}
                    </button>
                  )
                )}
              </div>
            </div>

            {recomendacion && (
              <div className="border-t border-white/[0.08] pt-4">
                <div className="flex justify-between text-sm">
                  <span className="text-zinc-400">Total del outfit</span>
                  <span className="font-semibold text-[#D4AF37] tabular-nums">
                    {formatearMXN(recomendacion.totalMXN)}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    piezas.forEach((p) => agregarAlCarrito(p.prod));
                    mostrarToast('Outfit completo agregado a tu bolsa', 'exito');
                  }}
                  className="mt-4 w-full rounded-md bg-[#D4AF37] py-3 text-xs font-bold uppercase tracking-wider text-[#050505] hover:bg-[#E5C158]"
                >
                  Agregar las 4 piezas al carrito
                </button>
              </div>
            )}
          </div>

          <div className="lg:col-span-8">
            {recomendacion && (
              <div className="space-y-6">
                <div className="rounded-lg border border-[#D4AF37]/30 bg-[#111114] p-6">
                  <h2 className="font-display text-2xl font-semibold text-white">
                    {recomendacion.titulo}
                  </h2>
                  <p className="mt-2 text-sm text-zinc-300">{recomendacion.justificacion}</p>
                </div>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  {piezas.map((item) => (
                    <div
                      key={item.prod.id}
                      className="rounded-lg border border-white/[0.08] bg-[#111114] p-4 flex flex-col"
                    >
                      <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#D4AF37] mb-2">
                        {item.rol}
                      </span>
                      <button
                        type="button"
                        onClick={() => abrirProducto(item.prod.id)}
                        className="overflow-hidden rounded-md text-left"
                      >
                        <ProductVisual producto={item.prod} />
                      </button>
                      <p className="mt-3 text-xs text-zinc-400">{item.prod.marca}</p>
                      <button
                        type="button"
                        onClick={() => abrirProducto(item.prod.id)}
                        className="text-left text-sm font-semibold text-white hover:text-[#D4AF37]"
                      >
                        {item.prod.nombre}
                      </button>
                      <p className="mt-2 text-sm font-semibold text-[#D4AF37] tabular-nums">
                        {formatearMXN(item.prod.precioMXN)}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  if (vistaActual === 'club') {
    const infoClub = calcularNivelClub(usuario.puntos);
    const niveles = [
      {
        nombre: 'Bronce',
        rango: '0 - 999 pts',
        beneficios: 'Acumulación de 5 pts por cada $100 MXN y acceso a boletín.',
      },
      {
        nombre: 'Plata',
        rango: '1,000 - 2,999 pts',
        beneficios: 'Cupones estacionales exclusivos y prioridad en soporte demo.',
      },
      {
        nombre: 'Oro',
        rango: '3,000 - 6,999 pts',
        beneficios: 'Invitación anticipada a SANTIX Drops y 15% en selección anual.',
      },
      {
        nombre: 'Titán',
        rango: '7,000+ pts',
        beneficios: 'Máximo escalafón: acceso prioritario total, concierge y regalos demo.',
      },
    ];

    return (
      <div className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6 lg:px-8">
        <div className="border-b border-white/[0.08] pb-6">
          <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
            <Award className="w-4 h-4" />
            Programa de Recompensas (Demostración)
          </p>
          <h1 className="mt-1 font-display text-3xl font-semibold text-white sm:text-4xl">
            SANTIX Club
          </h1>
        </div>

        <div className="mt-8 rounded-lg border border-[#D4AF37]/30 bg-[#111114] p-7">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <span className="text-xs uppercase tracking-widest text-[#D4AF37]">
                Tu Nivel Actual
              </span>
              <h2 className="mt-1 font-display text-3xl font-semibold text-white">
                {infoClub.nivel}
              </h2>
            </div>
            <div className="text-left sm:text-right">
              <span className="text-2xl font-semibold text-[#D4AF37] tabular-nums">
                {usuario.puntos.toLocaleString('es-MX')} pts
              </span>
              {infoClub.siguienteNivel && (
                <p className="text-xs text-zinc-400 tabular-nums">
                  Te faltan {infoClub.puntosParaSiguiente.toLocaleString('es-MX')} pts para nivel{' '}
                  {infoClub.siguienteNivel}
                </p>
              )}
            </div>
          </div>

          <div className="mt-5 h-2.5 w-full overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full bg-[#D4AF37] transition-all duration-500"
              style={{ width: `${infoClub.progresoPct}%` }}
            />
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {niveles.map((n) => (
            <div
              key={n.nombre}
              className={`rounded-lg border p-5 ${
                infoClub.nivel === n.nombre
                  ? 'border-[#D4AF37] bg-[#16140E]'
                  : 'border-white/[0.08] bg-[#111114]'
              }`}
            >
              <div className="flex items-center justify-between">
                <h3 className="font-display text-2xl font-semibold text-white">{n.nombre}</h3>
                {infoClub.nivel === n.nombre && (
                  <span className="text-xs font-semibold text-[#D4AF37]">Actual</span>
                )}
              </div>
              <p className="mt-1 font-mono text-xs text-zinc-400">{n.rango}</p>
              <p className="mt-3 text-sm text-zinc-300">{n.beneficios}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="rounded-lg border border-white/[0.08] bg-[#111114] p-6">
            <h3 className="font-display text-xl text-white">Cupones del Club</h3>
            <div className="mt-4 space-y-3">
              {cuponesDisponibles.map((c) => (
                <div
                  key={c.codigo}
                  className="flex items-center justify-between rounded border border-white/10 bg-[#18181D] p-3 text-xs"
                >
                  <div>
                    <p className="font-mono font-bold text-[#D4AF37]">{c.codigo}</p>
                    <p className="text-zinc-400">{c.descripcion}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      navigator.clipboard?.writeText(c.codigo);
                      mostrarToast(`Código ${c.codigo} copiado`, 'info');
                    }}
                    className="rounded border border-white/15 px-3 py-1.5 text-white hover:border-[#D4AF37]"
                  >
                    Copiar
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-lg border border-white/[0.08] bg-[#111114] p-6">
            <h3 className="font-display text-xl text-white">Historial Demostrativo de Puntos</h3>
            <div className="mt-4 divide-y divide-white/[0.06]">
              {usuario.movimientosWallet.map((m) => (
                <div key={m.id} className="flex items-center justify-between py-3 text-xs">
                  <div>
                    <p className="text-zinc-200">{m.concepto}</p>
                    <p className="text-zinc-500">{m.fecha}</p>
                  </div>
                  <span className="font-semibold text-[#D4AF37] tabular-nums">
                    {m.puntos ? `+${m.puntos} pts` : formatearMXN(m.montoMXN || 0)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (vistaActual === 'drops') {
    return (
      <div className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6 lg:px-8">
        <div className="border-b border-white/[0.08] pb-6">
          <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
            <Flame className="w-4 h-4" />
            Lanzamientos Exclusivos (Simulación Local)
          </p>
          <h1 className="mt-1 font-display text-3xl font-semibold text-white sm:text-4xl">
            SANTIX Drops
          </h1>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {drops.map((drop) => {
            const prod = productos.find((p) => p.id === drop.productoId);
            const recordatorio = usuario.recordatoriosDrops.includes(drop.id);
            return (
              <div
                key={drop.id}
                className="flex flex-col rounded-lg border border-white/[0.08] bg-[#111114] overflow-hidden"
              >
                {prod && (
                  <button
                    type="button"
                    onClick={() => abrirProducto(prod.id)}
                    className="text-left"
                  >
                    <ProductVisual producto={prod} />
                  </button>
                )}
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold uppercase tracking-wider text-[#D4AF37]">
                      {drop.estado}
                    </span>
                    <span className="text-zinc-400 tabular-nums">
                      {drop.piezasRestantes} / {drop.piezasTotales} pzas demo
                    </span>
                  </div>
                  <h2 className="mt-2 font-display text-2xl font-semibold text-white">
                    {drop.titulo}
                  </h2>
                  <p className="mt-2 text-sm text-zinc-400">{drop.subtitulo}</p>

                  <div className="mt-5 rounded-md border border-white/10 bg-[#0A0A0A] p-3 text-center">
                    <div className="inline-flex items-center gap-1.5 text-xs text-zinc-400">
                      <Clock className="w-3.5 h-3.5 text-[#D4AF37]" />
                      Cuenta regresiva de lanzamiento
                    </div>
                    <p className="mt-1 font-mono text-lg font-semibold text-white tabular-nums">
                      {formatCountdown(drop.fechaObjetivoISO, nowMs)}
                    </p>
                  </div>

                  {prod && (
                    <p className="mt-4 text-sm font-semibold text-white tabular-nums">
                      Precio lanzamiento: {formatearMXN(prod.precioMXN)}
                    </p>
                  )}

                  <div className="mt-auto pt-5 flex gap-2">
                    <button
                      type="button"
                      onClick={() => toggleRecordatorioDrop(drop.id)}
                      className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-md border py-2.5 text-xs font-medium ${
                        recordatorio
                          ? 'border-[#D4AF37] bg-[#D4AF37]/15 text-[#D4AF37]'
                          : 'border-white/15 text-zinc-300 hover:text-white'
                      }`}
                    >
                      <Bell className="w-3.5 h-3.5" />
                      {recordatorio ? 'Recordatorio activo' : 'Recordarme'}
                    </button>
                    <button
                      type="button"
                      onClick={() => reservarDropDemo(drop.id)}
                      className="flex-1 rounded-md bg-[#D4AF37] py-2.5 text-xs font-bold text-[#050505] hover:bg-[#E5C158]"
                    >
                      Acceso anticipado
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  if (vistaActual === 'wallet') {
    return (
      <div className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6 lg:px-8">
        <div className="border-b border-white/[0.08] pb-6">
          <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
            <Wallet className="w-4 h-4" />
            Billetera Demostrativa · No maneja dinero real
          </p>
          <h1 className="mt-1 font-display text-3xl font-semibold text-white sm:text-4xl">
            SANTIX Wallet
          </h1>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="rounded-lg border border-[#D4AF37]/30 bg-[#111114] p-6">
            <p className="text-xs uppercase tracking-wider text-zinc-400">
              Saldo Promocional Ficticio
            </p>
            <p className="mt-2 font-display text-4xl font-semibold text-[#D4AF37] tabular-nums">
              {formatearMXN(usuario.saldoPromocionalMXN)}
            </p>
            <p className="mt-2 text-xs text-zinc-500">
              Aplicable únicamente en compras de demostración dentro del carrito.
            </p>
          </div>
          <div className="rounded-lg border border-white/[0.08] bg-[#111114] p-6">
            <p className="text-xs uppercase tracking-wider text-zinc-400">Puntos SANTIX Club</p>
            <p className="mt-2 font-display text-4xl font-semibold text-white tabular-nums">
              {usuario.puntos.toLocaleString('es-MX')}
            </p>
            <p className="mt-2 text-xs text-zinc-400">Nivel actual: {usuario.nivelClub}</p>
          </div>
          <div className="rounded-lg border border-white/[0.08] bg-[#111114] p-6">
            <p className="text-xs uppercase tracking-wider text-zinc-400">Cupones Disponibles</p>
            <p className="mt-2 font-display text-4xl font-semibold text-white tabular-nums">
              {cuponesDisponibles.length}
            </p>
            <p className="mt-2 text-xs text-zinc-400">Activos para simulación en checkout</p>
          </div>
        </div>

        <div className="mt-8 rounded-lg border border-white/[0.08] bg-[#111114] p-6">
          <h2 className="font-display text-2xl text-white">Movimientos Demostrativos</h2>
          <div className="mt-4 divide-y divide-white/[0.06]">
            {usuario.movimientosWallet.map((m) => (
              <div key={m.id} className="flex items-center justify-between py-3 text-sm">
                <div>
                  <p className="text-white">{m.concepto}</p>
                  <p className="text-xs text-zinc-500">{m.fecha}</p>
                </div>
                <span className="font-semibold text-[#D4AF37] tabular-nums">
                  {m.tipo === 'puntos'
                    ? `+${m.puntos} pts`
                    : `${m.tipo === 'abono' ? '+' : '-'}${formatearMXN(m.montoMXN || 0)}`}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (vistaActual === 'prime') {
    const beneficios = [
      'Envío estándar y express preferente en modo demostración',
      'Acceso anticipado a lanzamientos SANTIX Drops',
      'Puntos dobles (2x) en cada pedido simulado',
      'Descuentos exclusivos en paquetes y atención prioritaria',
    ];
    return (
      <div className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6 lg:px-8">
        <div className="border-b border-white/[0.08] pb-6">
          <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
            <Crown className="w-4 h-4" />
            Membresía Demostrativa · Sin cobros reales
          </p>
          <h1 className="mt-1 font-display text-3xl font-semibold text-white sm:text-4xl">
            SANTIX Prime
          </h1>
        </div>

        {usuario.primeActivo && (
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-lg border border-[#D4AF37]/50 bg-[#16140E] p-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#D4AF37]">
                Estado: Membresía Prime Demo Activa ({usuario.planPrime})
              </p>
              <p className="mt-1 text-sm text-zinc-200">
                Tus pedidos simulados ya reciben envío estándar gratuito y puntos dobles.
              </p>
            </div>
            <button
              type="button"
              onClick={cancelarPrimeDemo}
              className="rounded-md border border-white/20 px-4 py-2 text-xs text-zinc-300 hover:text-white"
            >
              Pausar membresía demo
            </button>
          </div>
        )}

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="rounded-lg border border-white/[0.08] bg-[#111114] p-7 flex flex-col justify-between">
            <div>
              <p className="text-xs uppercase tracking-widest text-zinc-400">Plan Mensual Demo</p>
              <p className="mt-2 font-display text-4xl font-semibold text-white tabular-nums">
                $249 MXN <span className="text-sm font-normal text-zinc-400">/ mes</span>
              </p>
              <ul className="mt-6 space-y-2.5 text-sm text-zinc-300">
                {beneficios.map((b) => (
                  <li key={b} className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-[#D4AF37] shrink-0" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
            <button
              type="button"
              onClick={() => activarPrimeDemo('Mensual')}
              className="mt-8 w-full rounded-md border border-[#D4AF37] py-3 text-xs font-bold uppercase tracking-wider text-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#050505] transition-colors"
            >
              Activar Plan Mensual (Demo)
            </button>
          </div>

          <div className="rounded-lg border border-[#D4AF37]/50 bg-gradient-to-b from-[#16140E] to-[#111114] p-7 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between">
                <p className="text-xs uppercase tracking-widest text-[#D4AF37]">Plan Anual Demo</p>
                <span className="text-xs font-semibold text-emerald-400">Ahorra 20%</span>
              </div>
              <p className="mt-2 font-display text-4xl font-semibold text-white tabular-nums">
                $2,390 MXN <span className="text-sm font-normal text-zinc-400">/ año</span>
              </p>
              <ul className="mt-6 space-y-2.5 text-sm text-zinc-200">
                {beneficios.map((b) => (
                  <li key={b} className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-[#D4AF37] shrink-0" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
            <button
              type="button"
              onClick={() => activarPrimeDemo('Anual')}
              className="mt-8 w-full rounded-md bg-[#D4AF37] py-3 text-xs font-bold uppercase tracking-wider text-[#050505] hover:bg-[#E5C158] transition-colors"
            >
              Activar Plan Anual (Demo)
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (vistaActual === 'autenticidad') {
    const registroActual =
      registrosAutenticidad.find((r) => r.id === resultadoAuthId) || registrosAutenticidad[0];

    const colorEstado = (e: EstadoAutenticidad) => {
      if (e === 'Verificado') return 'text-emerald-400';
      if (e === 'En revisión') return 'text-[#D4AF37]';
      if (e === 'Rechazado') return 'text-red-400';
      return 'text-zinc-400';
    };

    return (
      <div className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6 lg:px-8">
        <div className="border-b border-white/[0.08] pb-6">
          <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
            <ShieldCheck className="w-4 h-4" />
            Verificación Simulada · No constituye certificado real
          </p>
          <h1 className="mt-1 font-display text-3xl font-semibold text-white sm:text-4xl">
            SANTIX Authenticity
          </h1>
          <p className="mt-2 text-sm text-zinc-400">
            Interfaz de demostración para consultar estados simulados (Pendiente, En revisión,
            Verificado, Rechazado). Esta consulta local no emite certificaciones reales.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const reg = verificarCodigoAutenticidad(codigoAuth, marcaAuth, modeloAuth);
              setResultadoAuthId(reg.id);
              mostrarToast(`Consulta simulada completada: ${reg.estado}`, 'info');
            }}
            className="lg:col-span-5 rounded-lg border border-white/[0.08] bg-[#111114] p-6 space-y-4"
          >
            <h2 className="font-display text-2xl text-white">Consultar Folio Demo</h2>
            <div>
              <label className="block text-xs text-zinc-400 mb-1">Código de serie</label>
              <input
                type="text"
                required
                value={codigoAuth}
                onChange={(e) => setCodigoAuth(e.target.value)}
                className="w-full rounded-md border border-white/15 bg-[#18181D] px-3 py-2.5 text-sm font-mono text-white"
              />
              <p className="mt-1 text-[11px] text-zinc-500">
                Prueba: STX-VER-88412, STX-VER-44109, STX-VER-10934, STX-VER-00219
              </p>
            </div>
            <div>
              <label className="block text-xs text-zinc-400 mb-1">Marca</label>
              <input
                type="text"
                value={marcaAuth}
                onChange={(e) => setMarcaAuth(e.target.value)}
                className="w-full rounded-md border border-white/15 bg-[#18181D] px-3 py-2 text-sm text-white"
              />
            </div>
            <div>
              <label className="block text-xs text-zinc-400 mb-1">Modelo</label>
              <input
                type="text"
                value={modeloAuth}
                onChange={(e) => setModeloAuth(e.target.value)}
                className="w-full rounded-md border border-white/15 bg-[#18181D] px-3 py-2 text-sm text-white"
              />
            </div>
            <button
              type="submit"
              className="w-full rounded-md bg-[#D4AF37] py-3 text-xs font-bold uppercase tracking-wider text-[#050505]"
            >
              Consultar estado simulado
            </button>
          </form>

          <div className="lg:col-span-7 space-y-6">
            {registroActual && (
              <div className="rounded-lg border border-[#D4AF37]/30 bg-[#111114] p-6">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-sm text-zinc-400">
                    {registroActual.codigoSerie}
                  </span>
                  <span className={`text-sm font-bold ${colorEstado(registroActual.estado)}`}>
                    {registroActual.estado}
                  </span>
                </div>
                <h3 className="mt-2 font-display text-2xl text-white">
                  {registroActual.marca} — {registroActual.modelo}
                </h3>
                <p className="mt-2 text-sm text-zinc-300">{registroActual.notasDemo}</p>
                <p className="mt-3 text-xs text-zinc-500">
                  Aviso: Verificación meramente demostrativa para la Fase 1.
                </p>
              </div>
            )}

            <div className="rounded-lg border border-white/[0.08] bg-[#111114] p-6">
              <h3 className="font-display text-xl text-white">Registro de Consultas Demo</h3>
              <div className="mt-3 divide-y divide-white/[0.06] text-xs">
                {registrosAutenticidad.map((r) => (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => setResultadoAuthId(r.id)}
                    className="flex w-full items-center justify-between py-3 text-left hover:bg-white/[0.03] px-2 rounded"
                  >
                    <div>
                      <span className="font-mono text-white">{r.codigoSerie}</span>
                      <span className="ml-2 text-zinc-400">
                        {r.marca} · {r.modelo}
                      </span>
                    </div>
                    <span className={`font-semibold ${colorEstado(r.estado)}`}>{r.estado}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (vistaActual === 'comparador') {
    const itemsComparar = productos.filter((p) => comparadorIds.includes(p.id));
    return (
      <div className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-white/[0.08] pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
              <GitCompare className="w-4 h-4" />
              Comparador Técnico (2 a 3 Productos)
            </p>
            <h1 className="mt-1 font-display text-3xl font-semibold text-white">
              Comparar Piezas
            </h1>
          </div>
          {itemsComparar.length > 0 && (
            <button
              type="button"
              onClick={limpiarComparador}
              className="rounded-md border border-white/15 px-4 py-2 text-xs text-zinc-300 hover:text-white self-start sm:self-auto"
            >
              Limpiar selección
            </button>
          )}
        </div>

        {itemsComparar.length < 2 ? (
          <div className="mt-8 rounded-lg border border-white/[0.08] bg-[#111114] p-10 text-center">
            <p className="text-sm text-zinc-300">
              Selecciona entre 2 y 3 productos desde el catálogo usando el botón de comparación.
              Actualmente tienes {itemsComparar.length}.
            </p>
            <button
              type="button"
              onClick={() => navegarA('catalogo')}
              className="mt-4 rounded-md bg-[#D4AF37] px-5 py-2.5 text-xs font-bold text-[#050505]"
            >
              Ir al catálogo
            </button>
          </div>
        ) : (
          <div className="mt-8 overflow-x-auto">
            <table className="w-full min-w-[680px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="w-48 py-4 pr-4 text-xs uppercase tracking-wider text-zinc-400">
                    Especificación
                  </th>
                  {itemsComparar.map((p) => (
                    <th key={p.id} className="p-4 align-top">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="text-xs text-[#D4AF37]">{p.marca}</p>
                          <button
                            type="button"
                            onClick={() => abrirProducto(p.id)}
                            className="text-left font-semibold text-white hover:text-[#D4AF37]"
                          >
                            {p.nombre}
                          </button>
                        </div>
                        <button
                          type="button"
                          onClick={() => toggleComparador(p.id)}
                          aria-label="Quitar del comparador"
                          className="text-zinc-500 hover:text-white"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06] text-xs">
                <tr>
                  <td className="py-3 pr-4 text-zinc-400">Vista</td>
                  {itemsComparar.map((p) => (
                    <td key={p.id} className="p-3 w-64">
                      <div className="max-w-[200px] overflow-hidden rounded">
                        <ProductVisual producto={p} showPendingNotice={false} />
                      </div>
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-3 pr-4 text-zinc-400">Precio MXN</td>
                  {itemsComparar.map((p) => (
                    <td key={p.id} className="p-3 font-semibold text-[#D4AF37] tabular-nums">
                      {formatearMXN(p.precioMXN)}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-3 pr-4 text-zinc-400">Categoría / Subcategoría</td>
                  {itemsComparar.map((p) => (
                    <td key={p.id} className="p-3 text-zinc-200">
                      {p.categoria} · {p.subcategoria}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-3 pr-4 text-zinc-400">Nivel de Precio</td>
                  {itemsComparar.map((p) => (
                    <td key={p.id} className="p-3 text-zinc-200">
                      {p.nivelPrecio}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-3 pr-4 text-zinc-400">Calificación (Demo)</td>
                  {itemsComparar.map((p) => (
                    <td key={p.id} className="p-3 text-zinc-200 tabular-nums">
                      {p.calificacion.toFixed(1)} / 5.0
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-3 pr-4 text-zinc-400">Características</td>
                  {itemsComparar.map((p) => (
                    <td key={p.id} className="p-3 text-zinc-300 space-y-1">
                      {Object.entries(p.caracteristicas).map(([k, v]) => (
                        <div key={k}>
                          <span className="text-zinc-500">{k}:</span> {v}
                        </div>
                      ))}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-3 pr-4 text-zinc-400">Acción</td>
                  {itemsComparar.map((p) => (
                    <td key={p.id} className="p-3">
                      <button
                        type="button"
                        onClick={() => agregarAlCarrito(p)}
                        className="rounded bg-[#D4AF37] px-4 py-2 text-xs font-bold text-[#050505]"
                      >
                        Agregar al carrito
                      </button>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        )}
      </div>
    );
  }

  if (vistaActual === 'probador') {
    const prenda = productos.find((p) => p.id === prendaProbadorId) || productos[0];
    const tallaSugerida =
      estaturaCm < 172 ? 'S' : estaturaCm < 180 ? 'M' : estaturaCm < 188 ? 'L' : 'XL';

    return (
      <div className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6 lg:px-8">
        <div className="border-b border-white/[0.08] pb-6">
          <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
            <Camera className="w-4 h-4" />
            Interfaz Preparada para Realidad Aumentada (Fase 2)
          </p>
          <h1 className="mt-1 font-display text-3xl font-semibold text-white">
            Probador Virtual SANTIX
          </h1>
          <p className="mt-2 text-sm text-zinc-400">
            Diseño estructural preparado para futura integración AR. El reconocimiento de cámara y
            prueba virtual en vivo no están activos durante esta Fase 1.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7 rounded-lg border border-white/[0.08] bg-[#111114] p-8 flex flex-col items-center justify-center min-h-[380px] text-center">
            <Camera className="w-12 h-12 text-[#D4AF37]/70" />
            <h2 className="mt-4 font-display text-2xl text-white">
              Visor de Realidad Aumentada (En Preparación)
            </h2>
            <p className="mt-2 max-w-md text-sm text-zinc-400">
              Aquí se montará el módulo de cámara y superposición corporal en la Fase 2. Mientras
              tanto, puedes calibrar tus medidas para recibir una guía estimada de talla local.
            </p>
            <div className="mt-6 rounded-md border border-[#D4AF37]/40 bg-[#0A0A0A] px-6 py-4">
              <p className="text-xs text-zinc-400">Talla estimada por parámetros locales</p>
              <p className="mt-1 font-display text-3xl font-semibold text-[#D4AF37]">
                Talla {tallaSugerida} · {complexion}
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-lg border border-white/[0.08] bg-[#111114] p-6 space-y-5">
            <div>
              <label className="block text-xs text-zinc-400 mb-1.5">
                Prenda del catálogo para referencia
              </label>
              <select
                value={prendaProbadorId}
                onChange={(e) => setPrendaProbadorId(e.target.value)}
                className="w-full rounded-md border border-white/15 bg-[#18181D] px-3 py-2 text-xs text-white"
              >
                {productos
                  .filter((p) => p.categoria === 'Ropa para hombre' || p.categoria === 'Ropa deportiva')
                  .slice(0, 20)
                  .map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.marca} — {p.nombre}
                    </option>
                  ))}
              </select>
            </div>

            <div>
              <div className="flex justify-between text-xs text-zinc-300 mb-1.5">
                <span>Estatura</span>
                <span className="font-semibold text-[#D4AF37] tabular-nums">{estaturaCm} cm</span>
              </div>
              <input
                type="range"
                min={160}
                max={200}
                value={estaturaCm}
                onChange={(e) => setEstaturaCm(Number(e.target.value))}
                className="w-full accent-[#D4AF37]"
              />
            </div>

            <div>
              <span className="block text-xs text-zinc-300 mb-2">Complexión</span>
              <div className="grid grid-cols-3 gap-2">
                {(['Delgada', 'Atlética', 'Robusta'] as const).map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setComplexion(c)}
                    className={`rounded border py-2 text-xs ${
                      complexion === c
                        ? 'border-[#D4AF37] bg-[#D4AF37]/15 text-[#D4AF37]'
                        : 'border-white/10 text-zinc-400'
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>

            {prenda && (
              <div className="border-t border-white/[0.08] pt-4 flex items-center justify-between">
                <div>
                  <p className="text-xs text-zinc-400">{prenda.marca}</p>
                  <p className="text-sm font-semibold text-white">{prenda.nombre}</p>
                </div>
                <button
                  type="button"
                  onClick={() => abrirProducto(prenda.id)}
                  className="rounded bg-[#D4AF37] px-4 py-2 text-xs font-bold text-[#050505]"
                >
                  Ver pieza
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  if (vistaActual === 'escaner') {
    const encontrado = productos.find(
      (p) => p.sku.toUpperCase() === codigoEscaner.trim().toUpperCase()
    );

    return (
      <div className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6 lg:px-8">
        <div className="border-b border-white/[0.08] pb-6">
          <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
            <QrCode className="w-4 h-4" />
            Interfaz Preparada · Sin integración externa en Fase 1
          </p>
          <h1 className="mt-1 font-display text-3xl font-semibold text-white">
            Escáner de Productos SANTIX
          </h1>
          <p className="mt-2 text-sm text-zinc-400">
            Interfaz lista para futura lectura óptica de códigos o reconocimiento visual. En esta
            fase puedes probar la búsqueda local por SKU de catálogo.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6 rounded-lg border border-white/[0.08] bg-[#111114] p-8 text-center">
            <QrCode className="mx-auto w-14 h-14 text-[#D4AF37]/80" />
            <h2 className="mt-4 font-display text-2xl text-white">
              Lector Óptico Preparado para Fase 2
            </h2>
            <p className="mt-2 text-xs text-zinc-400">
              Ingresa un SKU del catálogo local (ej. STX-TEN-012, STX-PER-001, STX-ACC-007) para
              simular la lectura inmediata de ficha.
            </p>
            <div className="mt-6 flex gap-2">
              <input
                type="text"
                value={codigoEscaner}
                onChange={(e) => setCodigoEscaner(e.target.value)}
                className="flex-1 rounded-md border border-white/15 bg-[#18181D] px-3 py-2.5 text-sm font-mono uppercase text-white"
              />
            </div>
          </div>

          <div className="lg:col-span-6">
            {encontrado ? (
              <ProductCard producto={encontrado} />
            ) : (
              <div className="rounded-lg border border-white/[0.08] bg-[#111114] p-8 text-center text-sm text-zinc-400">
                No se encontró un producto local con el SKU ingresado. Prueba con STX-ROP-001 o
                STX-TEN-012.
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // Ofertas personalizadas
  const ofertas = productos.filter((p) => p.precioAnteriorMXN !== null);

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6 lg:px-8">
      <div className="border-b border-white/[0.08] pb-6">
        <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
          <Tag className="w-4 h-4" />
          Curaduría Basada en Actividad Local
        </p>
        <h1 className="mt-1 font-display text-3xl font-semibold text-white">
          Ofertas Personalizadas para {usuario.nombre}
        </h1>
        <p className="mt-2 text-sm text-zinc-400">
          Promociones activas en modo demostración seleccionadas conforme a tu nivel{' '}
          {usuario.nivelClub} y piezas en promoción.
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {ofertas.map((p) => (
          <ProductCard key={p.id} producto={p} />
        ))}
      </div>
    </div>
  );
};
