import React, { useState } from 'react';
import {
  Award,
  Heart,
  LogOut,
  MapPin,
  Package,
  Plus,
  Tag,
  User,
} from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { useSantix } from '../context/SantixContext';
import { formatearMXN } from '../services/catalogService';

type TabCuenta = 'perfil' | 'direcciones' | 'pedidos' | 'favoritos' | 'cupones' | 'recompensas';

export const AccountPage: React.FC = () => {
  const {
    usuario,
    sesionIniciada,
    iniciarSesionDemo,
    cerrarSesionDemo,
    actualizarPerfilDemo,
    agregarDireccionDemo,
    productos,
    cuponesDisponibles,
    navegarA,
    mostrarToast,
  } = useSantix();

  const [tab, setTab] = useState<TabCuenta>('perfil');
  const [modoAuth, setModoAuth] = useState<'login' | 'registro' | 'recuperar'>('login');
  const [authEmail, setAuthEmail] = useState('cliente.demo@santix.mx');
  const [authNombre, setAuthNombre] = useState('Santiago Suárez');
  const [recuperacionEnviada, setRecuperacionEnviada] = useState(false);

  const [nombreEdit, setNombreEdit] = useState(usuario.nombre);
  const [telEdit, setTelEdit] = useState(usuario.telefono);

  const [aliasDir, setAliasDir] = useState('');
  const [calleDir, setCalleDir] = useState('');
  const [colDir, setColDir] = useState('');
  const [ciudadDir, setCiudadDir] = useState('Monterrey');
  const [estadoDir, setEstadoDir] = useState('Nuevo León');
  const [cpDir, setCpDir] = useState('');

  const favoritosProductos = productos.filter((p) => usuario.favoritosIds.includes(p.id));

  if (!sesionIniciada) {
    return (
      <div className="mx-auto max-w-md px-4 py-14 sm:px-6">
        <div className="rounded-lg border border-white/[0.08] bg-[#111114] p-7">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
            Acceso Demostrativo Local
          </p>
          <h1 className="mt-2 font-display text-3xl font-semibold text-white">
            {modoAuth === 'login'
              ? 'Iniciar Sesión Demo'
              : modoAuth === 'registro'
              ? 'Registro Demostrativo'
              : 'Recuperación Simulada'}
          </h1>
          <p className="mt-2 text-xs text-zinc-400">
            Modo demostración Fase 1: no almacena contraseñas reales ni representa autenticación de
            producción.
          </p>

          {modoAuth === 'recuperar' ? (
            <div className="mt-6 space-y-4">
              {recuperacionEnviada ? (
                <div className="rounded-md border border-[#D4AF37]/40 bg-[#D4AF37]/10 p-4 text-xs text-[#D4AF37]">
                  Se simuló el envío de instrucciones de recuperación a {authEmail}.
                </div>
              ) : (
                <>
                  <input
                    type="email"
                    value={authEmail}
                    onChange={(e) => setAuthEmail(e.target.value)}
                    placeholder="Correo electrónico"
                    className="w-full rounded-md border border-white/15 bg-[#18181D] px-3 py-2.5 text-sm text-white"
                  />
                  <button
                    type="button"
                    onClick={() => setRecuperacionEnviada(true)}
                    className="w-full rounded-md bg-[#D4AF37] py-3 text-xs font-bold uppercase tracking-wider text-[#050505]"
                  >
                    Simular recuperación
                  </button>
                </>
              )}
              <button
                type="button"
                onClick={() => {
                  setModoAuth('login');
                  setRecuperacionEnviada(false);
                }}
                className="w-full text-xs text-zinc-400 hover:text-white"
              >
                Volver a inicio de sesión
              </button>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                iniciarSesionDemo(authEmail, modoAuth === 'registro' ? authNombre : undefined);
              }}
              className="mt-6 space-y-4"
            >
              {modoAuth === 'registro' && (
                <div>
                  <label className="block text-xs text-zinc-400 mb-1">Nombre completo</label>
                  <input
                    type="text"
                    required
                    value={authNombre}
                    onChange={(e) => setAuthNombre(e.target.value)}
                    className="w-full rounded-md border border-white/15 bg-[#18181D] px-3 py-2.5 text-sm text-white"
                  />
                </div>
              )}
              <div>
                <label className="block text-xs text-zinc-400 mb-1">Correo electrónico</label>
                <input
                  type="email"
                  required
                  value={authEmail}
                  onChange={(e) => setAuthEmail(e.target.value)}
                  className="w-full rounded-md border border-white/15 bg-[#18181D] px-3 py-2.5 text-sm text-white"
                />
              </div>
              <button
                type="submit"
                className="w-full rounded-md bg-[#D4AF37] py-3 text-xs font-bold uppercase tracking-wider text-[#050505] hover:bg-[#E5C158]"
              >
                {modoAuth === 'login' ? 'Entrar en modo demostración' : 'Crear perfil demo'}
              </button>
              <div className="flex items-center justify-between pt-2 text-xs text-zinc-400">
                <button
                  type="button"
                  onClick={() =>
                    setModoAuth(modoAuth === 'login' ? 'registro' : 'login')
                  }
                  className="hover:text-[#D4AF37]"
                >
                  {modoAuth === 'login' ? 'Crear cuenta demo' : 'Ya tengo perfil demo'}
                </button>
                <button
                  type="button"
                  onClick={() => setModoAuth('recuperar')}
                  className="hover:text-[#D4AF37]"
                >
                  ¿Olvidaste tu acceso?
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-4 border-b border-white/[0.08] pb-6 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
            Cuenta del Cliente · Demostración Local
          </p>
          <h1 className="mt-1 font-display text-3xl font-semibold text-white">
            {usuario.nombre}
          </h1>
          <p className="mt-1 text-xs text-zinc-400">
            Nivel {usuario.nivelClub} · {usuario.puntos.toLocaleString('es-MX')} puntos · Saldo
            promo {formatearMXN(usuario.saldoPromocionalMXN)}
          </p>
        </div>

        <button
          type="button"
          onClick={cerrarSesionDemo}
          className="inline-flex items-center gap-2 rounded-md border border-white/15 px-4 py-2 text-xs font-medium text-zinc-300 hover:border-[#D4AF37] hover:text-white self-start sm:self-auto"
        >
          <LogOut className="w-3.5 h-3.5" />
          Cerrar sesión demo
        </button>
      </div>

      {/* Pestañas */}
      <div className="mt-6 flex flex-wrap gap-2">
        {(
          [
            ['perfil', 'Perfil', User],
            ['direcciones', 'Direcciones', MapPin],
            ['pedidos', `Pedidos (${usuario.pedidos.length})`, Package],
            ['favoritos', `Favoritos (${favoritosProductos.length})`, Heart],
            ['cupones', 'Cupones', Tag],
            ['recompensas', 'Puntos y Club', Award],
          ] as const
        ).map(([id, label, Icon]) => (
          <button
            key={id}
            type="button"
            onClick={() => setTab(id)}
            className={`inline-flex items-center gap-2 rounded-md px-4 py-2 text-xs font-medium transition-colors ${
              tab === id
                ? 'bg-[#D4AF37] text-[#050505] font-semibold'
                : 'border border-white/10 bg-[#111114] text-zinc-300 hover:text-white'
            }`}
          >
            <Icon className="w-3.5 h-3.5" />
            {label}
          </button>
        ))}
      </div>

      {/* Contenido de pestaña */}
      <div className="mt-8">
        {tab === 'perfil' && (
          <div className="max-w-xl rounded-lg border border-white/[0.08] bg-[#111114] p-6">
            <h2 className="font-display text-2xl text-white">Información de Perfil</h2>
            <p className="mt-1 text-xs text-zinc-500">
              Datos almacenados localmente solo para pruebas de experiencia.
            </p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                actualizarPerfilDemo(nombreEdit, telEdit);
              }}
              className="mt-5 space-y-4"
            >
              <div>
                <label className="block text-xs text-zinc-400 mb-1">Nombre completo</label>
                <input
                  type="text"
                  value={nombreEdit}
                  onChange={(e) => setNombreEdit(e.target.value)}
                  className="w-full rounded-md border border-white/15 bg-[#18181D] px-3 py-2.5 text-sm text-white"
                />
              </div>
              <div>
                <label className="block text-xs text-zinc-400 mb-1">Correo electrónico</label>
                <input
                  type="email"
                  disabled
                  value={usuario.email}
                  className="w-full rounded-md border border-white/10 bg-[#141417] px-3 py-2.5 text-sm text-zinc-500"
                />
              </div>
              <div>
                <label className="block text-xs text-zinc-400 mb-1">Teléfono</label>
                <input
                  type="text"
                  value={telEdit}
                  onChange={(e) => setTelEdit(e.target.value)}
                  className="w-full rounded-md border border-white/15 bg-[#18181D] px-3 py-2.5 text-sm text-white"
                />
              </div>
              <button
                type="submit"
                className="rounded-md bg-[#D4AF37] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#050505] hover:bg-[#E5C158]"
              >
                Guardar cambios
              </button>
            </form>
          </div>
        )}

        {tab === 'direcciones' && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-4">
              {usuario.direcciones.map((d) => (
                <div
                  key={d.id}
                  className="rounded-lg border border-white/[0.08] bg-[#111114] p-5"
                >
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-semibold text-white">{d.alias}</h3>
                    {d.esPrincipal && (
                      <span className="text-xs font-medium text-[#D4AF37]">Principal</span>
                    )}
                  </div>
                  <p className="mt-1.5 text-sm text-zinc-400">
                    {d.calle}, {d.colonia}, {d.ciudad}, {d.estado}, CP {d.cp}
                  </p>
                </div>
              ))}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                agregarDireccionDemo({
                  alias: aliasDir || 'Nueva Dirección (Demo)',
                  calle: calleDir,
                  colonia: colDir,
                  ciudad: ciudadDir,
                  estado: estadoDir,
                  cp: cpDir,
                  esPrincipal: false,
                });
                setAliasDir('');
                setCalleDir('');
                setColDir('');
                setCpDir('');
              }}
              className="lg:col-span-5 rounded-lg border border-white/[0.08] bg-[#111114] p-6 space-y-3"
            >
              <h3 className="font-display text-xl text-white">Agregar Dirección Demo</h3>
              <input
                type="text"
                required
                placeholder="Alias (ej. Casa, Oficina)"
                value={aliasDir}
                onChange={(e) => setAliasDir(e.target.value)}
                className="w-full rounded-md border border-white/15 bg-[#18181D] px-3 py-2 text-xs text-white"
              />
              <input
                type="text"
                required
                placeholder="Calle y número"
                value={calleDir}
                onChange={(e) => setCalleDir(e.target.value)}
                className="w-full rounded-md border border-white/15 bg-[#18181D] px-3 py-2 text-xs text-white"
              />
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  required
                  placeholder="Colonia"
                  value={colDir}
                  onChange={(e) => setColDir(e.target.value)}
                  className="rounded-md border border-white/15 bg-[#18181D] px-3 py-2 text-xs text-white"
                />
                <input
                  type="text"
                  required
                  placeholder="CP"
                  value={cpDir}
                  onChange={(e) => setCpDir(e.target.value)}
                  className="rounded-md border border-white/15 bg-[#18181D] px-3 py-2 text-xs text-white"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  required
                  placeholder="Ciudad"
                  value={ciudadDir}
                  onChange={(e) => setCiudadDir(e.target.value)}
                  className="rounded-md border border-white/15 bg-[#18181D] px-3 py-2 text-xs text-white"
                />
                <input
                  type="text"
                  required
                  placeholder="Estado"
                  value={estadoDir}
                  onChange={(e) => setEstadoDir(e.target.value)}
                  className="rounded-md border border-white/15 bg-[#18181D] px-3 py-2 text-xs text-white"
                />
              </div>
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 rounded-md bg-[#D4AF37] px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-[#050505]"
              >
                <Plus className="w-3.5 h-3.5" />
                Guardar dirección
              </button>
            </form>
          </div>
        )}

        {tab === 'pedidos' && (
          <div className="space-y-4">
            {usuario.pedidos.map((ped) => (
              <div
                key={ped.id}
                className="rounded-lg border border-white/[0.08] bg-[#111114] p-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.06] pb-3">
                  <div>
                    <span className="font-mono text-sm font-semibold text-[#D4AF37]">
                      {ped.folio}
                    </span>
                    <span className="ml-3 text-xs text-zinc-400">{ped.fecha}</span>
                  </div>
                  <div className="flex items-center gap-4 text-xs">
                    <span className="text-emerald-400">{ped.estado}</span>
                    <span className="font-semibold text-white tabular-nums">
                      {formatearMXN(ped.totalMXN)}
                    </span>
                  </div>
                </div>
                <div className="mt-3 space-y-1.5 text-xs text-zinc-300">
                  {ped.items.map((it, i) => (
                    <div key={i} className="flex justify-between">
                      <span>
                        {it.cantidad}x {it.nombre} ({it.talla}, {it.color})
                      </span>
                      <span className="tabular-nums">
                        {formatearMXN(it.precioUnitarioMXN * it.cantidad)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {tab === 'favoritos' && (
          <div>
            {favoritosProductos.length === 0 ? (
              <div className="rounded-lg border border-white/[0.08] bg-[#111114] p-10 text-center text-sm text-zinc-400">
                Aún no tienes piezas guardadas en favoritos.
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {favoritosProductos.map((p) => (
                  <ProductCard key={p.id} producto={p} />
                ))}
              </div>
            )}
          </div>
        )}

        {tab === 'cupones' && (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {cuponesDisponibles.map((c) => (
              <div
                key={c.codigo}
                className="rounded-lg border border-[#D4AF37]/30 bg-[#111114] p-5"
              >
                <p className="font-mono text-lg font-bold text-[#D4AF37]">{c.codigo}</p>
                <p className="mt-1.5 text-xs text-zinc-300">{c.descripcion}</p>
                <p className="mt-3 text-[11px] text-zinc-500 tabular-nums">
                  Compra mínima: {formatearMXN(c.minimoMXN)}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    navigator.clipboard?.writeText(c.codigo);
                    mostrarToast(`Código ${c.codigo} copiado`, 'info');
                  }}
                  className="mt-4 rounded border border-white/15 px-3 py-1.5 text-xs text-white hover:border-[#D4AF37]"
                >
                  Copiar código
                </button>
              </div>
            ))}
          </div>
        )}

        {tab === 'recompensas' && (
          <div className="rounded-lg border border-white/[0.08] bg-[#111114] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="font-display text-2xl text-white">
                SANTIX Club — Nivel {usuario.nivelClub}
              </h2>
              <p className="mt-1 text-sm text-zinc-400 tabular-nums">
                Tienes {usuario.puntos.toLocaleString('es-MX')} puntos disponibles en demostración.
              </p>
            </div>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => navegarA('club')}
                className="rounded-md bg-[#D4AF37] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#050505]"
              >
                Ver SANTIX Club
              </button>
              <button
                type="button"
                onClick={() => navegarA('wallet')}
                className="rounded-md border border-white/15 px-5 py-2.5 text-xs font-semibold text-white hover:border-[#D4AF37]"
              >
                Abrir SANTIX Wallet
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
