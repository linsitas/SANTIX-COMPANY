import React, { useMemo, useState } from 'react';
import {
  Award,
  BarChart3,
  Edit3,
  Flame,
  Layers,
  Package,
  Plus,
  Search,
  Shield,
  ShoppingCart,
  Store,
  Tag,
  Trash2,
  Users,
  X,
} from 'lucide-react';
import { ProductVisual } from '../components/ProductVisual';
import { useSantix } from '../context/SantixContext';
import { formatearMXN } from '../services/catalogService';
import type {
  CategoriaOficial,
  EstadoAutenticidad,
  EstadoDisponibilidad,
  NivelPrecio,
  Producto,
} from '../types/santix';

type SeccionAdmin =
  | 'dashboard'
  | 'productos'
  | 'inventario'
  | 'categorias'
  | 'pedidos'
  | 'descuentos'
  | 'drops'
  | 'ecosistema'
  | 'equipo';

const CATEGORIAS_6: CategoriaOficial[] = [
  'Ropa para hombre',
  'Ropa deportiva',
  'Tenis',
  'Perfumes',
  'Accesorios',
  'Calzado',
];

export const AdminPage: React.FC = () => {
  const {
    productos,
    crearProductoAdmin,
    editarProductoAdmin,
    eliminarProductoAdmin,
    pedidosGlobalesAdmin,
    usuario,
    cuponesDisponibles,
    agregarCuponAdmin,
    drops,
    vendedoresMarketplace,
    actualizarEstadoVendedorAdmin,
    registrosAutenticidad,
    actualizarEstadoAutenticidadAdmin,
    solicitudesTradeIn,
    publicacionesResale,
    empleados,
    navegarA,
  } = useSantix();

  const [seccion, setSeccion] = useState<SeccionAdmin>('dashboard');
  const [busquedaProd, setBusquedaProd] = useState('');
  const [categoriaAdmin, setCategoriaAdmin] = useState<CategoriaOficial | 'Todas'>('Todas');
  const [paginaAdmin, setPaginaAdmin] = useState(1);
  const [modalProducto, setModalProducto] = useState<Producto | null>(null);
  const [creandoNuevo, setCreandoNuevo] = useState(false);

  // Formulario de producto
  const [fNombre, setFNombre] = useState('');
  const [fMarca, setFMarca] = useState('');
  const [fModelo, setFModelo] = useState('');
  const [fSku, setFSku] = useState('');
  const [fCat, setFCat] = useState<CategoriaOficial>('Ropa para hombre');
  const [fSubcat, setFSubcat] = useState('Camisas');
  const [fPrecio, setFPrecio] = useState(2500);
  const [fPrecioAnt, setFPrecioAnt] = useState<string>('');
  const [fStock, setFStock] = useState(20);
  const [fTallas, setFTallas] = useState('S, M, L, XL');
  const [fColores, setFColores] = useState('Negro Obsidiana, Gris Grafito');
  const [fImgUrl, setFImgUrl] = useState('');
  const [fDisp, setFDisp] = useState<EstadoDisponibilidad>('En stock');

  // Formulario nuevo cupón
  const [cCodigo, setCCodigo] = useState('');
  const [cValor, setCValor] = useState(10);
  const [cMinimo, setCMinimo] = useState(2000);

  const ingresosDemo = useMemo(
    () => pedidosGlobalesAdmin.reduce((s, p) => s + p.totalMXN, 0) + 184500,
    [pedidosGlobalesAdmin]
  );

  const ventasPorCategoria = useMemo(() => {
    return CATEGORIAS_6.map((cat) => {
      const items = productos.filter((p) => p.categoria === cat);
      const valorInventario = items.reduce((s, p) => s + p.precioMXN * p.stockTotal, 0);
      return { categoria: cat, cantidad: items.length, valorInventario };
    });
  }, [productos]);

  const marcasUnicas = useMemo(
    () => Array.from(new Set(productos.map((p) => p.marca))).sort(),
    [productos]
  );

  const resumenFotos = useMemo(() => {
    const conFoto = productos.filter((p) => Boolean(p.galeria?.[0]?.url)).length;
    return { conFoto, pendientes: productos.length - conFoto };
  }, [productos]);

  const productosFiltradosCompletos = useMemo(() => {
    const q = busquedaProd.trim().toLowerCase();
    return productos.filter((p) => {
      if (categoriaAdmin !== 'Todas' && p.categoria !== categoriaAdmin) return false;
      if (!q) return true;
      return (
        p.nombre.toLowerCase().includes(q) ||
        p.marca.toLowerCase().includes(q) ||
        p.modelo.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q)
      );
    });
  }, [productos, busquedaProd, categoriaAdmin]);

  const POR_PAGINA_ADMIN = 32;
  const totalPaginasAdmin = Math.max(
    1,
    Math.ceil(productosFiltradosCompletos.length / POR_PAGINA_ADMIN)
  );
  const paginaSegura = Math.min(paginaAdmin, totalPaginasAdmin);
  const productosFiltrados = useMemo(() => {
    const inicio = (paginaSegura - 1) * POR_PAGINA_ADMIN;
    return productosFiltradosCompletos.slice(inicio, inicio + POR_PAGINA_ADMIN);
  }, [productosFiltradosCompletos, paginaSegura]);

  const abrirModalNuevo = () => {
    setCreandoNuevo(true);
    setModalProducto(null);
    setFNombre('');
    setFMarca('Hugo Boss');
    setFModelo('');
    setFSku(`STX-ADM-${Math.floor(100 + Math.random() * 899)}`);
    setFCat('Ropa para hombre');
    setFSubcat('Camisas');
    setFPrecio(2990);
    setFPrecioAnt('');
    setFStock(24);
    setFTallas('S, M, L, XL');
    setFColores('Negro Obsidiana, Azul Marino');
    setFImgUrl('');
    setFDisp('En stock');
  };

  const abrirModalEditar = (p: Producto) => {
    setCreandoNuevo(false);
    setModalProducto(p);
    setFNombre(p.nombre);
    setFMarca(p.marca);
    setFModelo(p.modelo);
    setFSku(p.sku);
    setFCat(p.categoria);
    setFSubcat(p.subcategoria);
    setFPrecio(p.precioMXN);
    setFPrecioAnt(p.precioAnteriorMXN ? String(p.precioAnteriorMXN) : '');
    setFStock(p.stockTotal);
    setFTallas(p.tallas.join(', '));
    setFColores(p.colores.map((c) => c.nombre).join(', '));
    setFImgUrl(p.galeria[0]?.url || '');
    setFDisp(p.disponibilidad);
  };

  const guardarProductoFormulario = (e: React.FormEvent) => {
    e.preventDefault();
    const tallasArr = fTallas
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    const coloresArr = fColores
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean)
      .map((nombre) => ({ nombre, hex: '#18181B' }));

    const nivelPrecio: NivelPrecio =
      fPrecio < 2200 ? 'Económico' : fPrecio >= 4500 ? 'Premium' : 'Intermedio';

    const precioAnterior = fPrecioAnt.trim() ? Number(fPrecioAnt) : null;
    const galeria = fImgUrl.trim()
      ? [{ url: fImgUrl.trim(), tipo: 'editorial' as const, alt: fNombre }]
      : [{ url: '', tipo: 'pendiente' as const, alt: `${fNombre} (Imagen pendiente)` }];

    if (creandoNuevo) {
      crearProductoAdmin({
        nombre: fNombre,
        marca: fMarca,
        modelo: fModelo || fNombre,
        sku: fSku,
        categoria: fCat,
        subcategoria: fSubcat,
        descripcion: `${fNombre} de ${fMarca}. Registro creado desde Panel Administrativo SANTIX (Fase 1).`,
        precioMXN: fPrecio,
        precioAnteriorMXN: precioAnterior,
        nivelPrecio,
        tallas: tallasArr.length ? tallasArr : ['Unitalla'],
        colores: coloresArr.length ? coloresArr : [{ nombre: 'Negro Obsidiana', hex: '#111113' }],
        variantes: [
          {
            id: `var-${Date.now()}`,
            talla: tallasArr[0] || 'Unitalla',
            color: coloresArr[0]?.nombre || 'Negro Obsidiana',
            skuVariante: `${fSku}-01`,
            stock: fStock,
          },
        ],
        disponibilidad: fDisp,
        stockTotal: fStock,
        galeria,
        calificacion: 4.8,
        resenasDemo: [
          {
            id: `rev-${Date.now()}`,
            autor: 'Admin Demo',
            calificacion: 5,
            comentario: 'Ficha creada en panel administrativo (Reseña de demostración).',
            fecha: new Date().toISOString().slice(0, 10),
            esDemostracion: true,
          },
        ],
        etiquetas: precioAnterior ? ['Nuevo', 'Promoción'] : ['Nuevo'],
        popularidad: 85,
        caracteristicas: { Marca: fMarca, Modelo: fModelo || fNombre },
      });
    } else if (modalProducto) {
      editarProductoAdmin({
        ...modalProducto,
        nombre: fNombre,
        marca: fMarca,
        modelo: fModelo,
        sku: fSku,
        categoria: fCat,
        subcategoria: fSubcat,
        precioMXN: fPrecio,
        precioAnteriorMXN: precioAnterior,
        nivelPrecio,
        tallas: tallasArr.length ? tallasArr : modalProducto.tallas,
        colores: coloresArr.length ? coloresArr : modalProducto.colores,
        stockTotal: fStock,
        disponibilidad: fDisp,
        galeria,
      });
    }

    setCreandoNuevo(false);
    setModalProducto(null);
  };

  const navItems: { id: SeccionAdmin; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
    { id: 'productos', label: 'Productos (CRUD)', icon: Package },
    { id: 'inventario', label: 'Inventario y Precios', icon: Layers },
    { id: 'categorias', label: 'Categorías y Marcas', icon: Tag },
    { id: 'pedidos', label: 'Pedidos y Clientes', icon: ShoppingCart },
    { id: 'descuentos', label: 'Cupones y Descuentos', icon: Award },
    { id: 'drops', label: 'Lanzamientos (Drops)', icon: Flame },
    { id: 'ecosistema', label: 'Vendedores, Resale y Trade-In', icon: Store },
    { id: 'equipo', label: 'Membresías y Empleados', icon: Users },
  ];

  const maxValorInv = Math.max(...ventasPorCategoria.map((v) => v.valorInventario), 1);

  return (
    <div className="min-h-screen bg-[#050505]">
      <div className="mx-auto max-w-[1440px] px-4 py-8 sm:px-6 lg:px-8">
        {/* Top Bar Administrativa */}
        <div className="flex flex-col justify-between gap-4 border-b border-white/[0.08] pb-5 sm:flex-row sm:items-center">
          <div>
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
              <Shield className="w-4 h-4" />
              Consola Administrativa Independiente · Modo Local
            </p>
            <h1 className="mt-1 font-display text-3xl font-semibold text-white">
              Panel de Gestión SANTIX COMPANY
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={abrirModalNuevo}
              className="inline-flex items-center gap-1.5 rounded-md bg-[#D4AF37] px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-[#050505] hover:bg-[#E5C158] whitespace-nowrap"
            >
              <Plus className="w-4 h-4" />
              Nuevo producto
            </button>
            <button
              type="button"
              onClick={() => navegarA('inicio')}
              className="rounded-md border border-white/15 px-4 py-2.5 text-xs font-medium text-zinc-300 hover:text-white whitespace-nowrap"
            >
              Ver tienda
            </button>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Sidebar Admin */}
          <aside className="lg:col-span-3">
            <nav className="flex flex-row gap-1.5 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible rounded-lg border border-white/[0.08] bg-[#0E0E11] p-2.5">
              {navItems.map((item) => {
                const Icon = item.icon;
                const activo = seccion === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSeccion(item.id)}
                    className={`flex items-center gap-2.5 rounded-md px-3 py-2.5 text-xs font-medium whitespace-nowrap transition-colors text-left ${
                      activo
                        ? 'bg-[#D4AF37] text-[#050505] font-semibold'
                        : 'text-zinc-300 hover:bg-white/[0.05] hover:text-white'
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>
          </aside>

          {/* Viewport Principal Admin */}
          <main className="lg:col-span-9 space-y-6">
            {seccion === 'dashboard' && (
              <>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                  <div className="rounded-lg border border-white/[0.08] bg-[#111114] p-5">
                    <p className="text-xs text-zinc-400">Ingresos Demostrativos</p>
                    <p className="mt-2 text-2xl font-semibold text-[#D4AF37] tabular-nums">
                      {formatearMXN(ingresosDemo)}
                    </p>
                    <p className="mt-1 text-[11px] text-zinc-500">Simulación local MXN</p>
                  </div>
                  <div className="rounded-lg border border-white/[0.08] bg-[#111114] p-5">
                    <p className="text-xs text-zinc-400">Ventas / Pedidos Demo</p>
                    <p className="mt-2 text-2xl font-semibold text-white tabular-nums">
                      {pedidosGlobalesAdmin.length + 42}
                    </p>
                    <p className="mt-1 text-[11px] text-zinc-500">
                      {pedidosGlobalesAdmin.length} en sesión actual
                    </p>
                  </div>
                  <div className="rounded-lg border border-white/[0.08] bg-[#111114] p-5">
                    <p className="text-xs text-zinc-400">Catálogo Activo</p>
                    <p className="mt-2 text-2xl font-semibold text-white tabular-nums">
                      {productos.length}
                    </p>
                    <p className="mt-1 text-[11px] text-zinc-500">
                      {marcasUnicas.length} marcas · {resumenFotos.conFoto} con foto ·{' '}
                      {resumenFotos.pendientes} pendientes
                    </p>
                  </div>
                  <div className="rounded-lg border border-white/[0.08] bg-[#111114] p-5">
                    <p className="text-xs text-zinc-400">Clientes Demo / Vendedores</p>
                    <p className="mt-2 text-2xl font-semibold text-white tabular-nums">
                      18 · {vendedoresMarketplace.length}
                    </p>
                    <p className="mt-1 text-[11px] text-zinc-500">Club + Marketplace</p>
                  </div>
                </div>

                {/* Gráfica de barras por categoría */}
                <div className="rounded-lg border border-white/[0.08] bg-[#111114] p-6">
                  <h2 className="font-display text-2xl text-white">
                    Distribución de Inventario Valorizado por Categoría (Demo)
                  </h2>
                  <div className="mt-6 space-y-4">
                    {ventasPorCategoria.map((row) => {
                      const pct = Math.round((row.valorInventario / maxValorInv) * 100);
                      return (
                        <div key={row.categoria} className="space-y-1.5">
                          <div className="flex justify-between text-xs">
                            <span className="font-medium text-zinc-200">
                              {row.categoria} ({row.cantidad} modelos)
                            </span>
                            <span className="font-mono text-[#D4AF37] tabular-nums">
                              {formatearMXN(row.valorInventario)}
                            </span>
                          </div>
                          <div className="h-2.5 w-full overflow-hidden rounded-full bg-white/[0.07]">
                            <div
                              className="h-full bg-[#D4AF37]"
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </>
            )}

            {seccion === 'productos' && (
              <div className="rounded-lg border border-white/[0.08] bg-[#111114] p-6">
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                  <div>
                    <h2 className="font-display text-2xl text-white">
                      Administración de Productos ({productosFiltradosCompletos.length} de{' '}
                      {productos.length})
                    </h2>
                    <p className="text-xs text-zinc-400">
                      Página {paginaSegura} de {totalPaginasAdmin} · Todos los registros locales
                      accesibles
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <select
                      aria-label="Filtrar categoría admin"
                      value={categoriaAdmin}
                      onChange={(e) => {
                        setCategoriaAdmin(e.target.value as CategoriaOficial | 'Todas');
                        setPaginaAdmin(1);
                      }}
                      className="rounded-md border border-white/15 bg-[#18181D] px-3 py-2 text-xs text-white"
                    >
                      <option value="Todas">Todas ({productos.length})</option>
                      {CATEGORIAS_6.map((c) => (
                        <option key={c} value={c}>
                          {c} ({productos.filter((p) => p.categoria === c).length})
                        </option>
                      ))}
                    </select>
                    <div className="relative w-full sm:w-64">
                      <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
                      <input
                        type="text"
                        value={busquedaProd}
                        onChange={(e) => {
                          setBusquedaProd(e.target.value);
                          setPaginaAdmin(1);
                        }}
                        placeholder="Buscar nombre, marca o SKU..."
                        className="w-full rounded-md border border-white/15 bg-[#18181D] py-2 pl-9 pr-3 text-xs text-white"
                      />
                    </div>
                  </div>
                </div>

                <div className="mt-5 overflow-x-auto">
                  <table className="w-full min-w-[780px] text-left text-xs">
                    <thead>
                      <tr className="border-b border-white/10 text-zinc-400">
                        <th className="py-3 pr-3">Imagen</th>
                        <th className="py-3 pr-3">SKU</th>
                        <th className="py-3 pr-3">Producto</th>
                        <th className="py-3 pr-3">Categoría</th>
                        <th className="py-3 pr-3 text-right">Precio MXN</th>
                        <th className="py-3 pr-3 text-right">Stock</th>
                        <th className="py-3 pr-3">Fotografía</th>
                        <th className="py-3 text-right">Acciones</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/[0.06]">
                      {productosFiltrados.map((p) => {
                        const tieneFoto = Boolean(p.galeria?.[0]?.url);
                        return (
                          <tr key={p.id} className="hover:bg-white/[0.02]">
                            <td className="py-2.5 pr-3">
                              <div className="h-11 w-11 overflow-hidden rounded border border-white/10">
                                <ProductVisual
                                  producto={p}
                                  aspect="1/1"
                                  compact
                                  showPendingNotice={false}
                                />
                              </div>
                            </td>
                            <td className="py-3 pr-3 font-mono text-zinc-400">{p.sku}</td>
                            <td className="py-3 pr-3">
                              <div className="font-medium text-white">{p.nombre}</div>
                              <div className="text-zinc-500">
                                {p.marca} · {p.disponibilidad}
                              </div>
                            </td>
                            <td className="py-3 pr-3 text-zinc-300">{p.categoria}</td>
                            <td className="py-3 pr-3 text-right font-medium text-[#D4AF37] tabular-nums">
                              {formatearMXN(p.precioMXN)}
                            </td>
                            <td className="py-3 pr-3 text-right tabular-nums text-white">
                              {p.stockTotal}
                            </td>
                            <td className="py-3 pr-3">
                              {tieneFoto ? (
                                <span className="text-[11px] font-medium text-[#D4AF37]">
                                  Estudio asignada
                                </span>
                              ) : (
                                <span className="text-[11px] text-zinc-500">Pendiente</span>
                              )}
                            </td>
                            <td className="py-3 text-right space-x-2 whitespace-nowrap">
                              <button
                                type="button"
                                onClick={() => abrirModalEditar(p)}
                                aria-label={`Editar ${p.nombre}`}
                                className="inline-flex items-center gap-1 rounded border border-white/15 px-2.5 py-1 text-zinc-200 hover:border-[#D4AF37]"
                              >
                                <Edit3 className="w-3.5 h-3.5" />
                                Editar
                              </button>
                              <button
                                type="button"
                                onClick={() => eliminarProductoAdmin(p.id)}
                                aria-label={`Eliminar ${p.nombre}`}
                                className="inline-flex items-center gap-1 rounded border border-red-500/30 px-2.5 py-1 text-red-400 hover:bg-red-500/10"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                {totalPaginasAdmin > 1 && (
                  <div className="mt-4 flex items-center justify-between border-t border-white/[0.06] pt-4 text-xs">
                    <button
                      type="button"
                      disabled={paginaSegura <= 1}
                      onClick={() => setPaginaAdmin((p) => Math.max(1, p - 1))}
                      className="rounded border border-white/15 px-3 py-1.5 text-zinc-300 disabled:opacity-40"
                    >
                      Anterior
                    </button>
                    <span className="text-zinc-400 tabular-nums">
                      Página {paginaSegura} / {totalPaginasAdmin}
                    </span>
                    <button
                      type="button"
                      disabled={paginaSegura >= totalPaginasAdmin}
                      onClick={() => setPaginaAdmin((p) => Math.min(totalPaginasAdmin, p + 1))}
                      className="rounded border border-white/15 px-3 py-1.5 text-zinc-300 disabled:opacity-40"
                    >
                      Siguiente
                    </button>
                  </div>
                )}
              </div>
            )}

            {seccion === 'inventario' && (
              <div className="rounded-lg border border-white/[0.08] bg-[#111114] p-6">
                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                  <div>
                    <h2 className="font-display text-2xl text-white">
                      Control Rápido de Precios y Disponibilidad ({productosFiltradosCompletos.length})
                    </h2>
                    <p className="mt-1 text-xs text-zinc-400">
                      Edición directa de precios MXN, existencias y estado operativo local.
                    </p>
                  </div>
                  <select
                    aria-label="Categoría inventario"
                    value={categoriaAdmin}
                    onChange={(e) => {
                      setCategoriaAdmin(e.target.value as CategoriaOficial | 'Todas');
                      setPaginaAdmin(1);
                    }}
                    className="rounded-md border border-white/15 bg-[#18181D] px-3 py-2 text-xs text-white"
                  >
                    <option value="Todas">Todas ({productos.length})</option>
                    {CATEGORIAS_6.map((c) => (
                      <option key={c} value={c}>
                        {c} ({productos.filter((p) => p.categoria === c).length})
                      </option>
                    ))}
                  </select>
                </div>
                <div className="mt-5 overflow-x-auto">
                  <table className="w-full min-w-[650px] text-left text-xs">
                    <thead>
                      <tr className="border-b border-white/10 text-zinc-400">
                        <th className="py-3">SKU</th>
                        <th className="py-3">Producto</th>
                        <th className="py-3">Precio MXN</th>
                        <th className="py-3">Stock Demo</th>
                        <th className="py-3">Disponibilidad</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/[0.06]">
                      {productosFiltrados.map((p) => (
                        <tr key={p.id}>
                          <td className="py-2.5 font-mono text-zinc-400">{p.sku}</td>
                          <td className="py-2.5 text-white">{p.nombre}</td>
                          <td className="py-2.5">
                            <input
                              type="number"
                              value={p.precioMXN}
                              onChange={(e) =>
                                editarProductoAdmin({
                                  ...p,
                                  precioMXN: Math.max(100, Number(e.target.value)),
                                })
                              }
                              className="w-24 rounded border border-white/15 bg-[#18181D] px-2 py-1 text-white tabular-nums"
                            />
                          </td>
                          <td className="py-2.5">
                            <input
                              type="number"
                              value={p.stockTotal}
                              onChange={(e) =>
                                editarProductoAdmin({
                                  ...p,
                                  stockTotal: Math.max(0, Number(e.target.value)),
                                })
                              }
                              className="w-20 rounded border border-white/15 bg-[#18181D] px-2 py-1 text-white tabular-nums"
                            />
                          </td>
                          <td className="py-2.5">
                            <select
                              value={p.disponibilidad}
                              onChange={(e) =>
                                editarProductoAdmin({
                                  ...p,
                                  disponibilidad: e.target.value as EstadoDisponibilidad,
                                })
                              }
                              className="rounded border border-white/15 bg-[#18181D] px-2 py-1 text-white"
                            >
                              <option value="En stock">En stock</option>
                              <option value="Pocas piezas">Pocas piezas</option>
                              <option value="Próximamente">Próximamente</option>
                              <option value="Edición limitada">Edición limitada</option>
                            </select>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {seccion === 'categorias' && (
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                <div className="rounded-lg border border-white/[0.08] bg-[#111114] p-6">
                  <h2 className="font-display text-2xl text-white">Las 6 Categorías Oficiales</h2>
                  <div className="mt-4 divide-y divide-white/[0.06] text-sm">
                    {ventasPorCategoria.map((c) => (
                      <div key={c.categoria} className="flex justify-between py-3">
                        <span className="text-white">{c.categoria}</span>
                        <span className="font-mono text-[#D4AF37] tabular-nums">
                          {c.cantidad} productos
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="rounded-lg border border-white/[0.08] bg-[#111114] p-6">
                  <h2 className="font-display text-2xl text-white">
                    Marcas Reconocidas ({marcasUnicas.length})
                  </h2>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {marcasUnicas.map((m) => (
                      <span
                        key={m}
                        className="rounded border border-white/10 bg-[#18181D] px-2.5 py-1 text-xs text-zinc-200"
                      >
                        {m}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {seccion === 'pedidos' && (
              <div className="space-y-6">
                <div className="rounded-lg border border-white/[0.08] bg-[#111114] p-6">
                  <h2 className="font-display text-2xl text-white">
                    Pedidos Demostrativos ({pedidosGlobalesAdmin.length})
                  </h2>
                  <div className="mt-4 divide-y divide-white/[0.06] text-xs">
                    {pedidosGlobalesAdmin.map((p) => (
                      <div key={p.id} className="flex flex-wrap justify-between gap-2 py-3">
                        <div>
                          <span className="font-mono font-semibold text-[#D4AF37]">{p.folio}</span>
                          <span className="ml-3 text-zinc-400">{p.fecha}</span>
                        </div>
                        <div className="flex gap-4">
                          <span className="text-emerald-400">{p.estado}</span>
                          <span className="font-semibold text-white tabular-nums">
                            {formatearMXN(p.totalMXN)}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-lg border border-white/[0.08] bg-[#111114] p-6">
                  <h2 className="font-display text-2xl text-white">Cliente Activo (Demo)</h2>
                  <p className="mt-2 text-sm text-zinc-300">
                    {usuario.nombre} · {usuario.email} · Nivel {usuario.nivelClub} (
                    {usuario.puntos.toLocaleString('es-MX')} pts)
                  </p>
                </div>
              </div>
            )}

            {seccion === 'descuentos' && (
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                <div className="lg:col-span-7 rounded-lg border border-white/[0.08] bg-[#111114] p-6">
                  <h2 className="font-display text-2xl text-white">Cupones Activos (Demo)</h2>
                  <div className="mt-4 space-y-3">
                    {cuponesDisponibles.map((c) => (
                      <div
                        key={c.codigo}
                        className="flex justify-between rounded border border-white/10 bg-[#18181D] p-3 text-xs"
                      >
                        <div>
                          <span className="font-mono font-bold text-[#D4AF37]">{c.codigo}</span>
                          <p className="text-zinc-400">{c.descripcion}</p>
                        </div>
                        <span className="text-white tabular-nums">
                          Min {formatearMXN(c.minimoMXN)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    agregarCuponAdmin({
                      codigo: cCodigo.trim().toUpperCase(),
                      descripcion: `${cValor}% de descuento administrativo (Demo)`,
                      tipo: 'porcentaje',
                      valor: cValor,
                      minimoMXN: cMinimo,
                    });
                    setCCodigo('');
                  }}
                  className="lg:col-span-5 rounded-lg border border-white/[0.08] bg-[#111114] p-6 space-y-3 h-fit"
                >
                  <h3 className="font-display text-xl text-white">Crear Cupón Demo</h3>
                  <input
                    type="text"
                    required
                    placeholder="Código (ej. VIP20)"
                    value={cCodigo}
                    onChange={(e) => setCCodigo(e.target.value)}
                    className="w-full rounded border border-white/15 bg-[#18181D] px-3 py-2 text-xs font-mono uppercase text-white"
                  />
                  <div className="grid grid-cols-2 gap-3">
                    <input
                      type="number"
                      min={5}
                      max={50}
                      value={cValor}
                      onChange={(e) => setCValor(Number(e.target.value))}
                      className="rounded border border-white/15 bg-[#18181D] px-3 py-2 text-xs text-white"
                    />
                    <input
                      type="number"
                      min={0}
                      step={500}
                      value={cMinimo}
                      onChange={(e) => setCMinimo(Number(e.target.value))}
                      className="rounded border border-white/15 bg-[#18181D] px-3 py-2 text-xs text-white"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full rounded bg-[#D4AF37] py-2.5 text-xs font-bold text-[#050505]"
                  >
                    Publicar cupón
                  </button>
                </form>
              </div>
            )}

            {seccion === 'drops' && (
              <div className="rounded-lg border border-white/[0.08] bg-[#111114] p-6">
                <h2 className="font-display text-2xl text-white">Control de Lanzamientos</h2>
                <div className="mt-4 divide-y divide-white/[0.06] text-xs">
                  {drops.map((d) => (
                    <div key={d.id} className="flex justify-between py-3">
                      <div>
                        <p className="font-semibold text-white">{d.titulo}</p>
                        <p className="text-zinc-400">{d.estado}</p>
                      </div>
                      <span className="font-mono text-[#D4AF37] tabular-nums">
                        {d.piezasRestantes} / {d.piezasTotales} piezas
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {seccion === 'ecosistema' && (
              <div className="space-y-6">
                <div className="rounded-lg border border-white/[0.08] bg-[#111114] p-6">
                  <h2 className="font-display text-2xl text-white">
                    Vendedores Marketplace ({vendedoresMarketplace.length})
                  </h2>
                  <div className="mt-4 divide-y divide-white/[0.06] text-xs">
                    {vendedoresMarketplace.map((v) => (
                      <div key={v.id} className="flex flex-wrap items-center justify-between gap-2 py-3">
                        <div>
                          <p className="font-semibold text-white">{v.nombreTienda}</p>
                          <p className="text-zinc-400">
                            {v.responsable} · Comisión {v.comisionPct}%
                          </p>
                        </div>
                        <select
                          value={v.estadoRevision}
                          onChange={(e) =>
                            actualizarEstadoVendedorAdmin(
                              v.id,
                              e.target.value as 'Aprobado' | 'En revisión' | 'Pendiente'
                            )
                          }
                          className="rounded border border-white/15 bg-[#18181D] px-2.5 py-1.5 text-white"
                        >
                          <option value="Aprobado">Aprobado</option>
                          <option value="En revisión">En revisión</option>
                          <option value="Pendiente">Pendiente</option>
                        </select>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-lg border border-white/[0.08] bg-[#111114] p-6">
                  <h2 className="font-display text-2xl text-white">
                    Verificación Simulada & Trade-In / Resale
                  </h2>
                  <p className="mt-1 text-xs text-zinc-400">
                    {publicacionesResale.length} publicaciones Resale · {solicitudesTradeIn.length}{' '}
                    cotizaciones Trade-In
                  </p>
                  <div className="mt-4 divide-y divide-white/[0.06] text-xs">
                    {registrosAutenticidad.map((r) => (
                      <div key={r.id} className="flex flex-wrap items-center justify-between gap-2 py-3">
                        <div>
                          <span className="font-mono text-[#D4AF37]">{r.codigoSerie}</span>
                          <span className="ml-2 text-white">
                            {r.marca} · {r.modelo}
                          </span>
                        </div>
                        <select
                          value={r.estado}
                          onChange={(e) =>
                            actualizarEstadoAutenticidadAdmin(
                              r.id,
                              e.target.value as EstadoAutenticidad
                            )
                          }
                          className="rounded border border-white/15 bg-[#18181D] px-2.5 py-1.5 text-white"
                        >
                          <option value="Pendiente">Pendiente</option>
                          <option value="En revisión">En revisión</option>
                          <option value="Verificado">Verificado</option>
                          <option value="Rechazado">Rechazado</option>
                        </select>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {seccion === 'equipo' && (
              <div className="rounded-lg border border-white/[0.08] bg-[#111114] p-6">
                <h2 className="font-display text-2xl text-white">Empleados y Roles (Demo)</h2>
                <div className="mt-4 divide-y divide-white/[0.06] text-xs">
                  {empleados.map((emp) => (
                    <div key={emp.id} className="flex items-center justify-between py-3">
                      <div>
                        <p className="font-semibold text-white">{emp.nombre}</p>
                        <p className="text-zinc-400">{emp.email}</p>
                      </div>
                      <span className="rounded border border-[#D4AF37]/40 px-2.5 py-1 text-[#D4AF37]">
                        {emp.rol}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </main>
        </div>
      </div>

      {/* Modal Crear / Editar Producto */}
      {(creandoNuevo || modalProducto) && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4">
          <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-lg border border-white/15 bg-[#111114] p-6">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <h3 className="font-display text-2xl text-white">
                {creandoNuevo ? 'Crear Nuevo Producto' : `Editar ${modalProducto?.sku}`}
              </h3>
              <button
                type="button"
                onClick={() => {
                  setCreandoNuevo(false);
                  setModalProducto(null);
                }}
                className="text-zinc-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={guardarProductoFormulario} className="mt-5 space-y-4 text-xs">
              <div>
                <label className="block text-zinc-400 mb-1">Nombre del producto</label>
                <input
                  type="text"
                  required
                  value={fNombre}
                  onChange={(e) => setFNombre(e.target.value)}
                  className="w-full rounded border border-white/15 bg-[#18181D] px-3 py-2 text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-zinc-400 mb-1">Marca</label>
                  <input
                    type="text"
                    required
                    value={fMarca}
                    onChange={(e) => setFMarca(e.target.value)}
                    className="w-full rounded border border-white/15 bg-[#18181D] px-3 py-2 text-white"
                  />
                </div>
                <div>
                  <label className="block text-zinc-400 mb-1">Modelo</label>
                  <input
                    type="text"
                    required
                    value={fModelo}
                    onChange={(e) => setFModelo(e.target.value)}
                    className="w-full rounded border border-white/15 bg-[#18181D] px-3 py-2 text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-zinc-400 mb-1">SKU único</label>
                  <input
                    type="text"
                    required
                    value={fSku}
                    onChange={(e) => setFSku(e.target.value)}
                    className="w-full rounded border border-white/15 bg-[#18181D] px-3 py-2 font-mono text-white"
                  />
                </div>
                <div>
                  <label className="block text-zinc-400 mb-1">Categoría</label>
                  <select
                    value={fCat}
                    onChange={(e) => setFCat(e.target.value as CategoriaOficial)}
                    className="w-full rounded border border-white/15 bg-[#18181D] px-2 py-2 text-white"
                  >
                    {CATEGORIAS_6.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-zinc-400 mb-1">Subcategoría</label>
                  <input
                    type="text"
                    required
                    value={fSubcat}
                    onChange={(e) => setFSubcat(e.target.value)}
                    className="w-full rounded border border-white/15 bg-[#18181D] px-3 py-2 text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-zinc-400 mb-1">Precio MXN</label>
                  <input
                    type="number"
                    required
                    min={100}
                    value={fPrecio}
                    onChange={(e) => setFPrecio(Number(e.target.value))}
                    className="w-full rounded border border-white/15 bg-[#18181D] px-3 py-2 text-white"
                  />
                </div>
                <div>
                  <label className="block text-zinc-400 mb-1">Precio anterior (opcional)</label>
                  <input
                    type="number"
                    value={fPrecioAnt}
                    onChange={(e) => setFPrecioAnt(e.target.value)}
                    placeholder="Solo si hay promo"
                    className="w-full rounded border border-white/15 bg-[#18181D] px-3 py-2 text-white"
                  />
                </div>
                <div>
                  <label className="block text-zinc-400 mb-1">Stock demo</label>
                  <input
                    type="number"
                    required
                    min={0}
                    value={fStock}
                    onChange={(e) => setFStock(Number(e.target.value))}
                    className="w-full rounded border border-white/15 bg-[#18181D] px-3 py-2 text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-zinc-400 mb-1">Tallas (separadas por coma)</label>
                  <input
                    type="text"
                    value={fTallas}
                    onChange={(e) => setFTallas(e.target.value)}
                    className="w-full rounded border border-white/15 bg-[#18181D] px-3 py-2 text-white"
                  />
                </div>
                <div>
                  <label className="block text-zinc-400 mb-1">Colores (separados por coma)</label>
                  <input
                    type="text"
                    value={fColores}
                    onChange={(e) => setFColores(e.target.value)}
                    className="w-full rounded border border-white/15 bg-[#18181D] px-3 py-2 text-white"
                  />
                </div>
              </div>

              <div className="flex items-end gap-3">
                <div className="h-14 w-14 shrink-0 overflow-hidden rounded border border-white/15">
                  <ProductVisual
                    producto={{
                      id: modalProducto?.id || 'preview',
                      sku: fSku || 'STX-PREV',
                      nombre: fNombre || 'Vista previa',
                      marca: fMarca || 'SANTIX',
                      modelo: fModelo || fNombre || 'Modelo',
                      categoria: fCat,
                      subcategoria: fSubcat,
                      descripcion: '',
                      precioMXN: fPrecio,
                      precioAnteriorMXN: null,
                      nivelPrecio: 'Intermedio',
                      tallas: [],
                      colores: modalProducto?.colores || [{ nombre: 'Negro', hex: '#111113' }],
                      variantes: [],
                      disponibilidad: fDisp,
                      stockTotal: fStock,
                      galeria: [
                        {
                          url: fImgUrl.trim(),
                          tipo: fImgUrl.trim() ? 'editorial' : 'pendiente',
                          alt: fNombre || 'Vista previa',
                        },
                      ],
                      calificacion: 5,
                      resenasDemo: [],
                      etiquetas: [],
                      popularidad: 0,
                      caracteristicas: {},
                    }}
                    aspect="1/1"
                    compact
                    showPendingNotice={false}
                  />
                </div>
                <div className="flex-1">
                  <label className="block text-zinc-400 mb-1">
                    URL de fotografía (vacío = marcador de imagen pendiente)
                  </label>
                  <input
                    type="text"
                    value={fImgUrl}
                    onChange={(e) => setFImgUrl(e.target.value)}
                    placeholder="/src/assets/images/..."
                    className="w-full rounded border border-white/15 bg-[#18181D] px-3 py-2 text-white"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => {
                    setCreandoNuevo(false);
                    setModalProducto(null);
                  }}
                  className="rounded border border-white/15 px-4 py-2 text-zinc-300"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="rounded bg-[#D4AF37] px-5 py-2 font-bold text-[#050505]"
                >
                  Guardar cambios
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
