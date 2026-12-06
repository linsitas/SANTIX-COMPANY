import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import catalogoData from '../data/catalogo.json';
import {
  BUNDLES_DEMO,
  CUPONES_DEMO,
  DROPS_INICIALES,
  EMPLEADOS_DEMO,
  MYSTERY_BOXES_DEMO,
  REGISTRO_AUTENTICIDAD_INICIAL,
  RESALE_INICIAL,
  TARJETAS_REGALO_INICIALES,
  TRADE_IN_INICIAL,
  USUARIO_DEMO_INICIAL,
  VENDEDORES_MARKETPLACE_INICIAL,
} from '../data/demoData';
import { FILTROS_INICIALES, type FiltrosCatalogo } from '../services/catalogService';
import { calcularNivelClub, calcularResumenCarrito, type ResumenCarrito } from '../services/commerceService';
import { STORAGE_KEYS, storageAdapter } from '../services/storageAdapter';
import type {
  CategoriaOficial,
  CuponDemo,
  DireccionDemo,
  DropLanzamiento,
  EmpleadoRol,
  EstadoAutenticidad,
  ItemCarrito,
  MetodoEnvio,
  MetodoPagoDemo,
  PedidoDemo,
  Producto,
  PublicacionResale,
  RegistroAutenticidad,
  RutaVista,
  SolicitudTradeIn,
  TarjetaRegaloDemo,
  UsuarioDemo,
  VendedorMarketplace,
} from '../types/santix';

interface ExtraState {
  drops: DropLanzamiento[];
  registrosAutenticidad: RegistroAutenticidad[];
  solicitudesTradeIn: SolicitudTradeIn[];
  publicacionesResale: PublicacionResale[];
  tarjetasRegalo: TarjetaRegaloDemo[];
  vendedoresMarketplace: VendedorMarketplace[];
  empleados: EmpleadoRol[];
  pedidosGlobalesAdmin: PedidoDemo[];
  cupones: CuponDemo[];
}

interface ToastState {
  id: number;
  mensaje: string;
  tipo: 'exito' | 'info' | 'alerta';
}

interface SantixContextValue {
  // Navegación
  vistaActual: RutaVista;
  navegarA: (vista: RutaVista) => void;
  productoSeleccionadoId: string | null;
  abrirProducto: (productoId: string) => void;
  irACategoria: (categoria: CategoriaOficial | 'Todas', subcategoria?: string) => void;

  // Catálogo y filtros
  productos: Producto[];
  filtros: FiltrosCatalogo;
  setFiltros: React.Dispatch<React.SetStateAction<FiltrosCatalogo>>;
  resetearFiltros: () => void;

  // Carrito y checkout
  carrito: ItemCarrito[];
  agregarAlCarrito: (producto: Producto, talla?: string, color?: string, cantidad?: number) => void;
  actualizarCantidadCarrito: (index: number, delta: number) => void;
  cambiarVarianteCarrito: (index: number, talla: string, color: string) => void;
  eliminarDelCarrito: (index: number) => void;
  guardarParaDespues: (index: number) => void;
  moverDeGuardadosAlCarrito: (index: number) => void;
  cuponAplicado: CuponDemo | null;
  aplicarCupon: (codigo: string) => { ok: boolean; mensaje: string };
  quitarCupon: () => void;
  metodoEnvio: MetodoEnvio;
  setMetodoEnvio: (m: MetodoEnvio) => void;
  usarSaldoWallet: boolean;
  setUsarSaldoWallet: (v: boolean) => void;
  resumenCarrito: ResumenCarrito;
  cantidadTotalCarrito: number;
  completarPedidoDemo: (datos: {
    nombre: string;
    email: string;
    telefono: string;
    direccion: DireccionDemo;
    metodoPago: MetodoPagoDemo;
  }) => PedidoDemo;

  // Cuenta de cliente (demo)
  usuario: UsuarioDemo;
  sesionIniciada: boolean;
  iniciarSesionDemo: (email: string, nombre?: string) => void;
  cerrarSesionDemo: () => void;
  actualizarPerfilDemo: (nombre: string, telefono: string) => void;
  agregarDireccionDemo: (dir: Omit<DireccionDemo, 'id'>) => void;
  toggleFavorito: (productoId: string) => void;
  activarPrimeDemo: (plan: 'Mensual' | 'Anual') => void;
  cancelarPrimeDemo: () => void;

  // Exclusivos SANTIX & Modelos adicionales
  comparadorIds: string[];
  toggleComparador: (productoId: string) => void;
  limpiarComparador: () => void;
  drops: DropLanzamiento[];
  toggleRecordatorioDrop: (dropId: string) => void;
  reservarDropDemo: (dropId: string) => void;
  registrosAutenticidad: RegistroAutenticidad[];
  verificarCodigoAutenticidad: (codigoSerie: string, marca?: string, modelo?: string) => RegistroAutenticidad;
  solicitudesTradeIn: SolicitudTradeIn[];
  registrarTradeInDemo: (data: Omit<SolicitudTradeIn, 'id' | 'fecha' | 'cotizacionMXN' | 'estado'>) => SolicitudTradeIn;
  publicacionesResale: PublicacionResale[];
  agregarPublicacionResale: (data: Omit<PublicacionResale, 'id' | 'estadoVerificacion'>) => void;
  tarjetasRegalo: TarjetaRegaloDemo[];
  crearTarjetaRegaloDemo: (data: Omit<TarjetaRegaloDemo, 'id' | 'codigo' | 'saldoDisponibleMXN' | 'fechaCreacion'>) => TarjetaRegaloDemo;
  vendedoresMarketplace: VendedorMarketplace[];
  registrarVendedorMarketplace: (data: Omit<VendedorMarketplace, 'id' | 'ventasDemo' | 'estadoRevision'>) => void;
  bundles: typeof BUNDLES_DEMO;
  mysteryBoxes: typeof MYSTERY_BOXES_DEMO;
  cuponesDisponibles: CuponDemo[];
  empleados: EmpleadoRol[];
  pedidosGlobalesAdmin: PedidoDemo[];

  // Admin CRUD
  crearProductoAdmin: (nuevo: Omit<Producto, 'id'>) => void;
  editarProductoAdmin: (actualizado: Producto) => void;
  eliminarProductoAdmin: (id: string) => void;
  actualizarEstadoAutenticidadAdmin: (id: string, estado: EstadoAutenticidad) => void;
  actualizarEstadoVendedorAdmin: (id: string, estado: VendedorMarketplace['estadoRevision']) => void;
  agregarCuponAdmin: (cupon: CuponDemo) => void;

  // Toast
  toast: ToastState | null;
  mostrarToast: (mensaje: string, tipo?: 'exito' | 'info' | 'alerta') => void;
}

const SantixContext = createContext<SantixContextValue | null>(null);

const EXTRA_INICIAL: ExtraState = {
  drops: DROPS_INICIALES,
  registrosAutenticidad: REGISTRO_AUTENTICIDAD_INICIAL,
  solicitudesTradeIn: TRADE_IN_INICIAL,
  publicacionesResale: RESALE_INICIAL,
  tarjetasRegalo: TARJETAS_REGALO_INICIALES,
  vendedoresMarketplace: VENDEDORES_MARKETPLACE_INICIAL,
  empleados: EMPLEADOS_DEMO,
  pedidosGlobalesAdmin: USUARIO_DEMO_INICIAL.pedidos,
  cupones: CUPONES_DEMO,
};

export const SantixProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [vistaActual, setVistaActual] = useState<RutaVista>('inicio');
  const [productoSeleccionadoId, setProductoSeleccionadoId] = useState<string | null>(null);
  const [filtros, setFiltros] = useState<FiltrosCatalogo>(FILTROS_INICIALES);

  const [productos, setProductos] = useState<Producto[]>(() => {
    const baseOficial = catalogoData.productos as unknown as Producto[];
    const saved = storageAdapter.getItem<Producto[] | null>(STORAGE_KEYS.CATALOGO, null);
    if (!saved || !Array.isArray(saved) || saved.length === 0) {
      return baseOficial;
    }
    const mapaOficial = new Map(baseOficial.map((p) => [p.id, p]));
    const idsGuardados = new Set(saved.map((p) => p.id));
    const sincronizados = saved.map((p) => {
      const oficial = mapaOficial.get(p.id);
      if (oficial && (!p.galeria?.[0]?.url || p.galeria[0].url !== oficial.galeria?.[0]?.url)) {
        return { ...p, galeria: oficial.galeria };
      }
      return p;
    });
    const faltantes = baseOficial.filter((p) => !idsGuardados.has(p.id));
    return [...sincronizados, ...faltantes];
  });

  const [carrito, setCarrito] = useState<ItemCarrito[]>(() =>
    storageAdapter.getItem<ItemCarrito[]>(STORAGE_KEYS.CARRITO, [])
  );

  const [usuario, setUsuario] = useState<UsuarioDemo>(() =>
    storageAdapter.getItem<UsuarioDemo>(STORAGE_KEYS.USUARIO, USUARIO_DEMO_INICIAL)
  );
  const [sesionIniciada, setSesionIniciada] = useState<boolean>(true);

  const [cuponAplicado, setCuponAplicado] = useState<CuponDemo | null>(() =>
    storageAdapter.getItem<CuponDemo | null>(STORAGE_KEYS.CUPON, null)
  );
  const [metodoEnvio, setMetodoEnvio] = useState<MetodoEnvio>('estandar');
  const [usarSaldoWallet, setUsarSaldoWallet] = useState<boolean>(false);

  const [comparadorIds, setComparadorIds] = useState<string[]>(() =>
    storageAdapter.getItem<string[]>(STORAGE_KEYS.COMPARADOR, ['stx-ten-002', 'stx-ten-012'])
  );

  const [extra, setExtra] = useState<ExtraState>(() =>
    storageAdapter.getItem<ExtraState>(STORAGE_KEYS.ADMIN_EXTRA, EXTRA_INICIAL)
  );

  const [toast, setToast] = useState<ToastState | null>(null);

  useEffect(() => {
    storageAdapter.setItem(STORAGE_KEYS.CATALOGO, productos);
  }, [productos]);

  useEffect(() => {
    storageAdapter.setItem(STORAGE_KEYS.CARRITO, carrito);
  }, [carrito]);

  useEffect(() => {
    storageAdapter.setItem(STORAGE_KEYS.USUARIO, usuario);
  }, [usuario]);

  useEffect(() => {
    storageAdapter.setItem(STORAGE_KEYS.CUPON, cuponAplicado);
  }, [cuponAplicado]);

  useEffect(() => {
    storageAdapter.setItem(STORAGE_KEYS.COMPARADOR, comparadorIds);
  }, [comparadorIds]);

  useEffect(() => {
    storageAdapter.setItem(STORAGE_KEYS.ADMIN_EXTRA, extra);
  }, [extra]);

  const mostrarToast = (mensaje: string, tipo: 'exito' | 'info' | 'alerta' = 'exito') => {
    const id = Date.now();
    setToast({ id, mensaje, tipo });
    window.setTimeout(() => {
      setToast((prev) => (prev?.id === id ? null : prev));
    }, 3200);
  };

  const navegarA = (vista: RutaVista) => {
    setVistaActual(vista);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const abrirProducto = (productoId: string) => {
    setProductoSeleccionadoId(productoId);
    setVistaActual('producto');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const irACategoria = (categoria: CategoriaOficial | 'Todas', subcategoria = 'Todas') => {
    setFiltros({
      ...FILTROS_INICIALES,
      categoria,
      subcategoria,
    });
    navegarA('catalogo');
  };

  const resetearFiltros = () => {
    setFiltros(FILTROS_INICIALES);
  };

  const agregarAlCarrito = (producto: Producto, talla?: string, color?: string, cantidad = 1) => {
    const tallaSel = talla || producto.tallas[0] || 'Unitalla';
    const colorSel = color || producto.colores[0]?.nombre || 'Negro Obsidiana';

    setCarrito((prev) => {
      const idx = prev.findIndex(
        (item) =>
          item.productoId === producto.id &&
          item.talla === tallaSel &&
          item.color === colorSel
      );
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = { ...next[idx], cantidad: next[idx].cantidad + cantidad };
        return next;
      }
      return [...prev, { productoId: producto.id, talla: tallaSel, color: colorSel, cantidad }];
    });
    mostrarToast(`${producto.nombre} agregado a tu bolsa`, 'exito');
  };

  const actualizarCantidadCarrito = (index: number, delta: number) => {
    setCarrito((prev) => {
      const next = [...prev];
      const item = next[index];
      if (!item) return prev;
      const nuevaCant = item.cantidad + delta;
      if (nuevaCant <= 0) {
        next.splice(index, 1);
      } else {
        next[index] = { ...item, cantidad: nuevaCant };
      }
      return next;
    });
  };

  const cambiarVarianteCarrito = (index: number, talla: string, color: string) => {
    setCarrito((prev) => {
      const next = [...prev];
      if (!next[index]) return prev;
      next[index] = { ...next[index], talla, color };
      return next;
    });
    mostrarToast('Variante actualizada', 'info');
  };

  const eliminarDelCarrito = (index: number) => {
    setCarrito((prev) => prev.filter((_, i) => i !== index));
    mostrarToast('Producto eliminado de la bolsa', 'info');
  };

  const guardarParaDespues = (index: number) => {
    const item = carrito[index];
    if (!item) return;
    setCarrito((prev) => prev.filter((_, i) => i !== index));
    setUsuario((prev) => ({
      ...prev,
      guardadosParaDespues: [...prev.guardadosParaDespues, item],
    }));
    mostrarToast('Producto guardado para después', 'info');
  };

  const moverDeGuardadosAlCarrito = (index: number) => {
    const item = usuario.guardadosParaDespues[index];
    if (!item) return;
    setUsuario((prev) => ({
      ...prev,
      guardadosParaDespues: prev.guardadosParaDespues.filter((_, i) => i !== index),
    }));
    setCarrito((prev) => [...prev, item]);
    mostrarToast('Producto movido a tu bolsa', 'exito');
  };

  const saldoWalletParaResumen = usarSaldoWallet ? usuario.saldoPromocionalMXN : 0;

  const resumenCarrito = useMemo(
    () =>
      calcularResumenCarrito(
        carrito,
        productos,
        cuponAplicado,
        metodoEnvio,
        usuario.primeActivo,
        saldoWalletParaResumen
      ),
    [carrito, productos, cuponAplicado, metodoEnvio, usuario.primeActivo, saldoWalletParaResumen]
  );

  const cantidadTotalCarrito = useMemo(
    () => carrito.reduce((sum, item) => sum + item.cantidad, 0),
    [carrito]
  );

  const aplicarCupon = (codigo: string) => {
    const limpio = codigo.trim().toUpperCase();
    const encontrado = extra.cupones.find((c) => c.codigo === limpio);
    if (!encontrado) {
      return { ok: false, mensaje: 'Código promocional no reconocido en demostración.' };
    }
    if (resumenCarrito.subtotalMXN < encontrado.minimoMXN) {
      return {
        ok: false,
        mensaje: `Monto mínimo requerido: $${encontrado.minimoMXN.toLocaleString('es-MX')} MXN.`,
      };
    }
    setCuponAplicado(encontrado);
    mostrarToast(`Cupón ${encontrado.codigo} aplicado`, 'exito');
    return { ok: true, mensaje: encontrado.descripcion };
  };

  const quitarCupon = () => {
    setCuponAplicado(null);
    mostrarToast('Cupón retirado', 'info');
  };

  const completarPedidoDemo: SantixContextValue['completarPedidoDemo'] = ({
    direccion,
    metodoPago,
  }) => {
    const mapa = new Map(productos.map((p) => [p.id, p]));
    const itemsPedido = carrito
      .map((c) => {
        const prod = mapa.get(c.productoId);
        if (!prod) return null;
        return {
          productoId: prod.id,
          nombre: prod.nombre,
          marca: prod.marca,
          sku: prod.sku,
          talla: c.talla,
          color: c.color,
          cantidad: c.cantidad,
          precioUnitarioMXN: prod.precioMXN,
        };
      })
      .filter((x): x is NonNullable<typeof x> => x !== null);

    const folio = `STX-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const nuevoPedido: PedidoDemo = {
      id: `ord-${Date.now()}`,
      folio,
      fecha: new Date().toISOString().slice(0, 10),
      items: itemsPedido,
      subtotalMXN: resumenCarrito.subtotalMXN,
      descuentoMXN: resumenCarrito.descuentoMXN,
      envioMXN: resumenCarrito.envioMXN,
      totalMXN: resumenCarrito.totalMXN,
      cuponAplicado: cuponAplicado?.codigo,
      metodoEnvio,
      metodoPago,
      direccion,
      estado: 'Confirmado (Demo)',
      puntosGanados: resumenCarrito.puntosEstimados,
    };

    const walletDescontado = usarSaldoWallet
      ? Math.min(usuario.saldoPromocionalMXN, resumenCarrito.subtotalMXN)
      : 0;

    setUsuario((prev) => {
      const nuevosPuntos = prev.puntos + resumenCarrito.puntosEstimados;
      const { nivel } = calcularNivelClub(nuevosPuntos);
      return {
        ...prev,
        puntos: nuevosPuntos,
        nivelClub: nivel,
        saldoPromocionalMXN: Math.max(0, prev.saldoPromocionalMXN - walletDescontado),
        pedidos: [nuevoPedido, ...prev.pedidos],
        movimientosWallet: [
          {
            id: `mov-${Date.now()}`,
            fecha: nuevoPedido.fecha,
            concepto: `Puntos ganados pedido ${folio} (Demo)`,
            tipo: 'puntos',
            puntos: resumenCarrito.puntosEstimados,
          },
          ...prev.movimientosWallet,
        ],
      };
    });

    setExtra((prev) => ({
      ...prev,
      pedidosGlobalesAdmin: [nuevoPedido, ...prev.pedidosGlobalesAdmin],
    }));

    setCarrito([]);
    setCuponAplicado(null);
    setUsarSaldoWallet(false);
    mostrarToast(`Pedido simulado ${folio} confirmado`, 'exito');
    return nuevoPedido;
  };

  const iniciarSesionDemo = (email: string, nombre?: string) => {
    setUsuario((prev) => ({
      ...prev,
      email: email.trim() || prev.email,
      nombre: nombre?.trim() || prev.nombre,
    }));
    setSesionIniciada(true);
    mostrarToast('Sesión demostrativa iniciada', 'exito');
  };

  const cerrarSesionDemo = () => {
    setSesionIniciada(false);
    mostrarToast('Sesión demostrativa cerrada', 'info');
  };

  const actualizarPerfilDemo = (nombre: string, telefono: string) => {
    setUsuario((prev) => ({ ...prev, nombre, telefono }));
    mostrarToast('Perfil actualizado en modo demostración', 'exito');
  };

  const agregarDireccionDemo = (dir: Omit<DireccionDemo, 'id'>) => {
    const nueva: DireccionDemo = { ...dir, id: `dir-${Date.now()}` };
    setUsuario((prev) => ({
      ...prev,
      direcciones: dir.esPrincipal
        ? [nueva, ...prev.direcciones.map((d) => ({ ...d, esPrincipal: false }))]
        : [...prev.direcciones, nueva],
    }));
    mostrarToast('Dirección de demostración guardada', 'exito');
  };

  const toggleFavorito = (productoId: string) => {
    setUsuario((prev) => {
      const existe = prev.favoritosIds.includes(productoId);
      const favoritosIds = existe
        ? prev.favoritosIds.filter((id) => id !== productoId)
        : [productoId, ...prev.favoritosIds];
      mostrarToast(existe ? 'Quitado de favoritos' : 'Guardado en favoritos', 'info');
      return { ...prev, favoritosIds };
    });
  };

  const activarPrimeDemo = (plan: 'Mensual' | 'Anual') => {
    setUsuario((prev) => ({
      ...prev,
      primeActivo: true,
      planPrime: plan,
      movimientosWallet: [
        {
          id: `mov-prime-${Date.now()}`,
          fecha: new Date().toISOString().slice(0, 10),
          concepto: `Activación simulada SANTIX Prime (${plan})`,
          tipo: 'abono',
          montoMXN: 0,
        },
        ...prev.movimientosWallet,
      ],
    }));
    mostrarToast(`Membresía SANTIX Prime (${plan}) activada en demostración`, 'exito');
  };

  const cancelarPrimeDemo = () => {
    setUsuario((prev) => ({ ...prev, primeActivo: false, planPrime: null }));
    mostrarToast('Membresía Prime demo pausada', 'info');
  };

  const toggleComparador = (productoId: string) => {
    setComparadorIds((prev) => {
      if (prev.includes(productoId)) {
        return prev.filter((id) => id !== productoId);
      }
      if (prev.length >= 3) {
        mostrarToast('Máximo 3 productos en el comparador. Se reemplazó el primero.', 'alerta');
        return [...prev.slice(1), productoId];
      }
      mostrarToast('Producto añadido al comparador', 'info');
      return [...prev, productoId];
    });
  };

  const limpiarComparador = () => setComparadorIds([]);

  const toggleRecordatorioDrop = (dropId: string) => {
    setUsuario((prev) => {
      const activo = prev.recordatoriosDrops.includes(dropId);
      const recordatoriosDrops = activo
        ? prev.recordatoriosDrops.filter((id) => id !== dropId)
        : [...prev.recordatoriosDrops, dropId];
      mostrarToast(
        activo ? 'Recordatorio desactivado' : 'Recordatorio de lanzamiento activado (Demo)',
        'info'
      );
      return { ...prev, recordatoriosDrops };
    });
  };

  const reservarDropDemo = (dropId: string) => {
    const drop = extra.drops.find((d) => d.id === dropId);
    if (!drop || drop.piezasRestantes <= 0) return;
    const prod = productos.find((p) => p.id === drop.productoId);
    setExtra((prev) => ({
      ...prev,
      drops: prev.drops.map((d) =>
        d.id === dropId ? { ...d, piezasRestantes: Math.max(0, d.piezasRestantes - 1) } : d
      ),
    }));
    if (prod) {
      agregarAlCarrito(prod);
    } else {
      mostrarToast('Acceso anticipado reservado en demostración', 'exito');
    }
  };

  const verificarCodigoAutenticidad = (
    codigoSerie: string,
    marca = 'Marca Seleccionada',
    modelo = 'Pieza Registrada'
  ): RegistroAutenticidad => {
    const limpio = codigoSerie.trim().toUpperCase();
    const existente = extra.registrosAutenticidad.find(
      (r) => r.codigoSerie.toUpperCase() === limpio
    );
    if (existente) return existente;

    const nuevo: RegistroAutenticidad = {
      id: `aut-${Date.now()}`,
      codigoSerie: limpio || `STX-VER-${Math.floor(10000 + Math.random() * 89999)}`,
      marca,
      modelo,
      estado: 'En revisión',
      fechaConsulta: new Date().toISOString().slice(0, 10),
      notasDemo: 'Registro simulado generado localmente. No constituye certificado oficial.',
    };
    setExtra((prev) => ({
      ...prev,
      registrosAutenticidad: [nuevo, ...prev.registrosAutenticidad],
    }));
    return nuevo;
  };

  const registrarTradeInDemo: SantixContextValue['registrarTradeInDemo'] = (data) => {
    const base =
      data.categoria === 'Accesorios'
        ? 4200
        : data.categoria === 'Calzado'
        ? 2900
        : data.categoria === 'Tenis'
        ? 2300
        : 1600;
    const factor =
      data.condicion === 'Como nuevo' ? 1.25 : data.condicion === 'Excelente' ? 1.0 : 0.72;
    const cotizacionMXN = Math.round((base * factor) / 50) * 50;

    const nueva: SolicitudTradeIn = {
      ...data,
      id: `ti-${Date.now()}`,
      cotizacionMXN,
      fecha: new Date().toISOString().slice(0, 10),
      estado: 'Cotizado (Demo)',
    };
    setExtra((prev) => ({
      ...prev,
      solicitudesTradeIn: [nueva, ...prev.solicitudesTradeIn],
    }));
    mostrarToast(`Cotización simulada generada: $${cotizacionMXN.toLocaleString('es-MX')} MXN`, 'exito');
    return nueva;
  };

  const agregarPublicacionResale: SantixContextValue['agregarPublicacionResale'] = (data) => {
    const nueva: PublicacionResale = {
      ...data,
      id: `res-${Date.now()}`,
      estadoVerificacion: 'En revisión',
    };
    setExtra((prev) => ({
      ...prev,
      publicacionesResale: [nueva, ...prev.publicacionesResale],
    }));
    mostrarToast('Publicación enviada a verificación simulada de Resale', 'exito');
  };

  const crearTarjetaRegaloDemo: SantixContextValue['crearTarjetaRegaloDemo'] = (data) => {
    const nueva: TarjetaRegaloDemo = {
      ...data,
      id: `gc-${Date.now()}`,
      codigo: `STX-GIFT-${Math.floor(1000 + Math.random() * 9000)}`,
      saldoDisponibleMXN: data.montoMXN,
      fechaCreacion: new Date().toISOString().slice(0, 10),
    };
    setExtra((prev) => ({
      ...prev,
      tarjetasRegalo: [nueva, ...prev.tarjetasRegalo],
    }));
    mostrarToast(`Tarjeta de regalo demo ${nueva.codigo} emitida`, 'exito');
    return nueva;
  };

  const registrarVendedorMarketplace: SantixContextValue['registrarVendedorMarketplace'] = (data) => {
    const nuevo: VendedorMarketplace = {
      ...data,
      id: `mkt-${Date.now()}`,
      ventasDemo: 0,
      estadoRevision: 'En revisión',
    };
    setExtra((prev) => ({
      ...prev,
      vendedoresMarketplace: [nuevo, ...prev.vendedoresMarketplace],
    }));
    mostrarToast('Solicitud de vendedor Marketplace registrada (Demo)', 'exito');
  };

  const crearProductoAdmin = (nuevo: Omit<Producto, 'id'>) => {
    const prod: Producto = {
      ...nuevo,
      id: `stx-custom-${Date.now()}`,
    };
    setProductos((prev) => [prod, ...prev]);
    mostrarToast(`Producto ${prod.nombre} creado en el catálogo local`, 'exito');
  };

  const editarProductoAdmin = (actualizado: Producto) => {
    setProductos((prev) => prev.map((p) => (p.id === actualizado.id ? actualizado : p)));
    mostrarToast(`Producto ${actualizado.sku} actualizado`, 'exito');
  };

  const eliminarProductoAdmin = (id: string) => {
    setProductos((prev) => prev.filter((p) => p.id !== id));
    mostrarToast('Producto eliminado del catálogo local', 'info');
  };

  const actualizarEstadoAutenticidadAdmin = (id: string, estado: EstadoAutenticidad) => {
    setExtra((prev) => ({
      ...prev,
      registrosAutenticidad: prev.registrosAutenticidad.map((r) =>
        r.id === id ? { ...r, estado } : r
      ),
    }));
    mostrarToast(`Estado actualizado a ${estado}`, 'info');
  };

  const actualizarEstadoVendedorAdmin = (
    id: string,
    estadoRevision: VendedorMarketplace['estadoRevision']
  ) => {
    setExtra((prev) => ({
      ...prev,
      vendedoresMarketplace: prev.vendedoresMarketplace.map((v) =>
        v.id === id ? { ...v, estadoRevision } : v
      ),
    }));
    mostrarToast(`Vendedor actualizado a ${estadoRevision}`, 'info');
  };

  const agregarCuponAdmin = (cupon: CuponDemo) => {
    setExtra((prev) => ({
      ...prev,
      cupones: [cupon, ...prev.cupones],
    }));
    mostrarToast(`Cupón ${cupon.codigo} publicado`, 'exito');
  };

  return (
    <SantixContext.Provider
      value={{
        vistaActual,
        navegarA,
        productoSeleccionadoId,
        abrirProducto,
        irACategoria,
        productos,
        filtros,
        setFiltros,
        resetearFiltros,
        carrito,
        agregarAlCarrito,
        actualizarCantidadCarrito,
        cambiarVarianteCarrito,
        eliminarDelCarrito,
        guardarParaDespues,
        moverDeGuardadosAlCarrito,
        cuponAplicado,
        aplicarCupon,
        quitarCupon,
        metodoEnvio,
        setMetodoEnvio,
        usarSaldoWallet,
        setUsarSaldoWallet,
        resumenCarrito,
        cantidadTotalCarrito,
        completarPedidoDemo,
        usuario,
        sesionIniciada,
        iniciarSesionDemo,
        cerrarSesionDemo,
        actualizarPerfilDemo,
        agregarDireccionDemo,
        toggleFavorito,
        activarPrimeDemo,
        cancelarPrimeDemo,
        comparadorIds,
        toggleComparador,
        limpiarComparador,
        drops: extra.drops,
        toggleRecordatorioDrop,
        reservarDropDemo,
        registrosAutenticidad: extra.registrosAutenticidad,
        verificarCodigoAutenticidad,
        solicitudesTradeIn: extra.solicitudesTradeIn,
        registrarTradeInDemo,
        publicacionesResale: extra.publicacionesResale,
        agregarPublicacionResale,
        tarjetasRegalo: extra.tarjetasRegalo,
        crearTarjetaRegaloDemo,
        vendedoresMarketplace: extra.vendedoresMarketplace,
        registrarVendedorMarketplace,
        bundles: BUNDLES_DEMO,
        mysteryBoxes: MYSTERY_BOXES_DEMO,
        cuponesDisponibles: extra.cupones,
        empleados: extra.empleados,
        pedidosGlobalesAdmin: extra.pedidosGlobalesAdmin,
        crearProductoAdmin,
        editarProductoAdmin,
        eliminarProductoAdmin,
        actualizarEstadoAutenticidadAdmin,
        actualizarEstadoVendedorAdmin,
        agregarCuponAdmin,
        toast,
        mostrarToast,
      }}
    >
      {children}
    </SantixContext.Provider>
  );
};

export function useSantix() {
  const ctx = useContext(SantixContext);
  if (!ctx) throw new Error('useSantix debe usarse dentro de SantixProvider');
  return ctx;
}
