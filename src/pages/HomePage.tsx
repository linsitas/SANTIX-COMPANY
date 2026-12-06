import React, { useMemo, useState } from 'react';
import { ArrowRight, Award, Crown, Flame, Mail, Sparkles } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { useSantix } from '../context/SantixContext';
import { formatearMXN } from '../services/catalogService';
import type { CategoriaOficial } from '../types/santix';

type TabCuraduria =
  | 'nuevos'
  | 'mas_vendidos'
  | 'premium'
  | 'deportivo'
  | 'tenis'
  | 'perfumes'
  | 'accesorios'
  | 'ofertas';

const EDITORIAL_CATEGORIAS: {
  categoria: CategoriaOficial;
  subtitulo: string;
  imagen: string;
}[] = [
  {
    categoria: 'Ropa para hombre',
    subtitulo: 'Sastrería, camisas, denim y prendas esenciales',
    imagen: '/src/assets/images/cat_ropa_editorial_1796507950681.jpg',
  },
  {
    categoria: 'Ropa deportiva',
    subtitulo: 'Ingeniería térmica y prendas de alto rendimiento',
    imagen: '/src/assets/images/cat_deportivo_editorial_1796507951155.jpg',
  },
  {
    categoria: 'Tenis',
    subtitulo: 'Siluetas urbanas, running y ediciones especiales',
    imagen: '/src/assets/images/cat_tenis_editorial_1796507952339.jpg',
  },
  {
    categoria: 'Perfumes',
    subtitulo: 'Eau de Parfum, Elixir y alta perfumería masculina',
    imagen: '/src/assets/images/cat_perfumes_editorial_1796507951298.jpg',
  },
  {
    categoria: 'Accesorios',
    subtitulo: 'Relojería suiza, lentes, carteras y piel artesanal',
    imagen: '/src/assets/images/prod_tissot_prx_watch_1796508730316.jpg',
  },
  {
    categoria: 'Calzado',
    subtitulo: 'Goodyear Welt, mocasines italianos y botas',
    imagen: '/src/assets/images/cat_accesorios_calzado_1796507952894.jpg',
  },
];

export const HomePage: React.FC = () => {
  const {
    productos,
    irACategoria,
    setFiltros,
    navegarA,
    drops,
    usuario,
    mostrarToast,
  } = useSantix();

  const [tabActiva, setTabActiva] = useState<TabCuraduria>('nuevos');
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [suscrito, setSuscrito] = useState(false);

  const productosCurados = useMemo(() => {
    switch (tabActiva) {
      case 'nuevos':
        return productos.filter((p) => p.etiquetas.includes('Nuevo')).slice(0, 6);
      case 'mas_vendidos':
        return productos
          .filter((p) => p.etiquetas.includes('Más vendido'))
          .sort((a, b) => b.popularidad - a.popularidad)
          .slice(0, 6);
      case 'premium':
        return productos.filter((p) => p.nivelPrecio === 'Premium').slice(0, 6);
      case 'deportivo':
        return productos.filter((p) => p.categoria === 'Ropa deportiva').slice(0, 6);
      case 'tenis':
        return productos.filter((p) => p.categoria === 'Tenis').slice(0, 6);
      case 'perfumes':
        return productos.filter((p) => p.categoria === 'Perfumes').slice(0, 6);
      case 'accesorios':
        return productos.filter((p) => p.categoria === 'Accesorios').slice(0, 6);
      case 'ofertas':
        return productos.filter((p) => p.precioAnteriorMXN !== null).slice(0, 6);
    }
  }, [productos, tabActiva]);

  const dropPrincipal = drops[0];
  const productoDrop = productos.find((p) => p.id === dropPrincipal?.productoId);

  const manejarNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.includes('@')) {
      mostrarToast('Ingresa un correo electrónico válido', 'alerta');
      return;
    }
    setSuscrito(true);
    setNewsletterEmail('');
    mostrarToast('Suscripción al boletín SANTIX registrada en modo demostración', 'exito');
  };

  return (
    <div className="bg-[#050505]">
      {/* 1. HERO CAMPAIGN */}
      <section className="relative overflow-hidden border-b border-white/[0.08]">
        <div className="relative min-h-[540px] lg:min-h-[640px] flex items-center">
          <img
            src="/src/assets/images/hero_santix_editorial_1796507949844.jpg"
            alt="Campaña editorial SANTIX COMPANY"
            referrerPolicy="no-referrer"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#050505] via-[#050505]/80 to-[#050505]/25" />

          <div className="relative z-10 mx-auto w-full max-w-[1440px] px-4 py-20 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#D4AF37]">
                SANTIX COMPANY · Alcanza tu nivel
              </p>
              <h1 className="mt-4 font-display text-4xl font-semibold leading-[1.06] text-white sm:text-5xl lg:text-6xl">
                EL ESTILO NO SE IMPONE. SE DISTINGUE.
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-zinc-300">
                Descubre una nueva forma de expresar tu personalidad. Encuentra prendas, calzado,
                fragancias y accesorios que representan tu estilo.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => irACategoria('Todas')}
                  className="inline-flex items-center gap-2 rounded-md bg-[#D4AF37] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-[#050505] hover:bg-[#E5C158] transition-colors"
                >
                  EXPLORAR COLECCIÓN
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setFiltros((prev) => ({ ...prev, etiqueta: 'Nuevo', categoria: 'Todas' }));
                    navegarA('catalogo');
                  }}
                  className="inline-flex items-center gap-2 rounded-md border border-white/25 bg-[#0A0A0A]/75 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-white hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors"
                >
                  DESCUBRIR NOVEDADES
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. COLECCIONES DESTACADAS (6 CATEGORÍAS OFICIALES) */}
      <section className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
              Colecciones Destacadas
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-white sm:text-4xl">
              Seis pilares de distinción masculina
            </h2>
          </div>
          <button
            type="button"
            onClick={() => irACategoria('Todas')}
            className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-[#D4AF37] hover:text-[#E5C158] self-start sm:self-auto"
          >
            Ver los {productos.length} productos
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {EDITORIAL_CATEGORIAS.map((item) => {
            const count = productos.filter((p) => p.categoria === item.categoria).length;
            return (
              <button
                key={item.categoria}
                type="button"
                onClick={() => irACategoria(item.categoria)}
                className="group relative overflow-hidden rounded-lg border border-white/[0.08] bg-[#111114] text-left transition-all hover:border-[#D4AF37]/50"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={item.imagen}
                    alt={item.categoria}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/45 to-transparent" />
                </div>
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <div className="flex items-center justify-between text-xs text-[#D4AF37]">
                    <span className="uppercase tracking-[0.14em] font-semibold">
                      {item.categoria}
                    </span>
                    <span className="tabular-nums text-zinc-300">{count} piezas</span>
                  </div>
                  <p className="mt-1 text-sm text-zinc-200">{item.subtitulo}</p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* 3. CURADURÍA POR SECCIONES (NUEVOS, MÁS VENDIDOS, PREMIUM, DEPORTIVO, TENIS, PERFUMES, ACCESORIOS, OFERTAS) */}
      <section className="border-y border-white/[0.08] bg-[#0A0A0A] py-16">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
                Curaduría SANTIX
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold text-white">
                Selección por especialidad
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Secciones destacadas del catálogo"
              className="flex flex-wrap gap-1.5 rounded-lg border border-white/[0.08] bg-[#141417] p-1"
            >
              {(
                [
                  ['nuevos', 'Productos nuevos'],
                  ['mas_vendidos', 'Más vendidos'],
                  ['premium', 'Selección premium'],
                  ['deportivo', 'Ropa deportiva'],
                  ['tenis', 'Tenis destacados'],
                  ['perfumes', 'Perfumes exclusivos'],
                  ['accesorios', 'Accesorios'],
                  ['ofertas', 'Ofertas especiales'],
                ] as [TabCuraduria, string][]
              ).map(([id, label]) => (
                <button
                  key={id}
                  role="tab"
                  aria-selected={tabActiva === id}
                  type="button"
                  onClick={() => setTabActiva(id)}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                    tabActiva === id
                      ? 'bg-[#D4AF37] text-[#050505] font-semibold'
                      : 'text-zinc-300 hover:text-white'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {productosCurados.map((prod) => (
              <ProductCard key={prod.id} producto={prod} />
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => navegarA('catalogo')}
              className="rounded-md border border-[#D4AF37]/50 px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#050505] transition-colors"
            >
              Explorar catálogo completo
            </button>
            <button
              type="button"
              onClick={() => navegarA('stylist')}
              className="inline-flex items-center gap-2 rounded-md border border-white/15 px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-white hover:border-[#D4AF37] transition-colors"
            >
              <Sparkles className="w-4 h-4 text-[#D4AF37]" />
              Consultar SANTIX Stylist
            </button>
          </div>
        </div>
      </section>

      {/* 4. SANTIX DROPS, SANTIX CLUB Y SANTIX PRIME */}
      <section className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* SANTIX Drops */}
          <div className="flex flex-col justify-between rounded-lg border border-white/[0.08] bg-[#111114] p-7">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#D4AF37]">
                <Flame className="w-4 h-4" />
                SANTIX Drops
              </div>
              <h3 className="mt-3 font-display text-2xl font-semibold text-white">
                {dropPrincipal?.titulo || 'Lanzamientos Exclusivos'}
              </h3>
              <p className="mt-2 text-sm text-zinc-400">
                {dropPrincipal?.subtitulo}
              </p>
              {productoDrop && (
                <div className="mt-4 border-t border-white/[0.07] pt-4 text-xs text-zinc-300 flex items-center justify-between">
                  <span>{productoDrop.marca} · {dropPrincipal.piezasRestantes} piezas demo</span>
                  <span className="font-semibold text-[#D4AF37] tabular-nums">
                    {formatearMXN(productoDrop.precioMXN)}
                  </span>
                </div>
              )}
            </div>
            <button
              type="button"
              onClick={() => navegarA('drops')}
              className="mt-6 inline-flex items-center justify-between rounded-md bg-white/[0.06] px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#D4AF37] hover:text-[#050505] transition-colors"
            >
              <span>Ver próximos drops</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* SANTIX Club */}
          <div className="flex flex-col justify-between rounded-lg border border-white/[0.08] bg-[#111114] p-7">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#D4AF37]">
                <Award className="w-4 h-4" />
                SANTIX Club
              </div>
              <h3 className="mt-3 font-display text-2xl font-semibold text-white">
                Nivel actual: {usuario.nivelClub}
              </h3>
              <p className="mt-2 text-sm text-zinc-400">
                Cuatro escalafones de prestigio: Bronce, Plata, Oro y Titán. Acumula puntos
                demostrativos en cada compra y desbloquea beneficios.
              </p>
              <div className="mt-4 border-t border-white/[0.07] pt-4 text-xs text-zinc-300 flex items-center justify-between">
                <span>Saldo acumulado</span>
                <span className="font-semibold text-[#D4AF37] tabular-nums">
                  {usuario.puntos.toLocaleString('es-MX')} pts
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => navegarA('club')}
              className="mt-6 inline-flex items-center justify-between rounded-md bg-white/[0.06] px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#D4AF37] hover:text-[#050505] transition-colors"
            >
              <span>Explorar SANTIX Club</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* SANTIX Prime */}
          <div className="flex flex-col justify-between rounded-lg border border-[#D4AF37]/30 bg-gradient-to-b from-[#16140E] to-[#111114] p-7">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#D4AF37]">
                <Crown className="w-4 h-4" />
                Suscripción SANTIX Prime
              </div>
              <h3 className="mt-3 font-display text-2xl font-semibold text-white">
                {usuario.primeActivo
                  ? `Membresía Activa (${usuario.planPrime})`
                  : 'Privilegios Sin Límites'}
              </h3>
              <p className="mt-2 text-sm text-zinc-300">
                Envíos prioritarios sin costo, acceso anticipado a Drops, puntos dobles y atención
                preferente. Membresía demostrativa sin cobros reales.
              </p>
            </div>
            <button
              type="button"
              onClick={() => navegarA('prime')}
              className="mt-6 inline-flex items-center justify-between rounded-md bg-[#D4AF37] px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-[#050505] hover:bg-[#E5C158] transition-colors"
            >
              <span>{usuario.primeActivo ? 'Gestionar Prime' : 'Conocer planes Prime'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* 5. NEWSLETTER */}
      <section className="border-t border-white/[0.08] bg-[#0A0A0A] py-16">
        <div className="mx-auto max-w-2xl px-4 text-center sm:px-6">
          <Mail className="mx-auto w-6 h-6 text-[#D4AF37]" />
          <h2 className="mt-3 font-display text-3xl font-semibold text-white">
            Boletín Privado SANTIX
          </h2>
          <p className="mt-2 text-sm text-zinc-400">
            Recibe avisos demostrativos de lanzamientos, editoriales de temporada y curaduría de
            estilo masculino.
          </p>

          {suscrito ? (
            <div className="mt-6 rounded-md border border-[#D4AF37]/40 bg-[#141417] px-4 py-3 text-sm text-[#D4AF37]">
              Tu correo ha sido registrado en el boletín demostrativo de SANTIX COMPANY.
            </div>
          ) : (
            <form
              onSubmit={manejarNewsletter}
              className="mt-6 flex flex-col gap-3 sm:flex-row"
            >
              <input
                type="email"
                required
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="tucorreo@ejemplo.com"
                className="flex-1 rounded-md border border-white/15 bg-[#141417] px-4 py-3 text-sm text-white placeholder-zinc-500 focus:border-[#D4AF37] focus:outline-none"
              />
              <button
                type="submit"
                className="rounded-md bg-[#D4AF37] px-6 py-3 text-xs font-bold uppercase tracking-[0.14em] text-[#050505] hover:bg-[#E5C158] transition-colors whitespace-nowrap"
              >
                Suscribirme
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
};
