export type CategoriaOficial =
  | 'Ropa para hombre'
  | 'Ropa deportiva'
  | 'Tenis'
  | 'Perfumes'
  | 'Accesorios'
  | 'Calzado';

export type NivelPrecio = 'Económico' | 'Intermedio' | 'Premium';

export type EtiquetaProducto =
  | 'Nuevo'
  | 'Destacado'
  | 'Exclusivo'
  | 'Promoción'
  | 'Más vendido'
  | 'Edición Limitada';

export type EstadoDisponibilidad =
  | 'En stock'
  | 'Pocas piezas'
  | 'Próximamente'
  | 'Edición limitada';

export interface ColorVariante {
  nombre: string;
  hex: string;
}

export interface VarianteProducto {
  id: string;
  talla: string;
  color: string;
  skuVariante: string;
  stock: number;
}

export interface ImagenGaleria {
  url: string;
  tipo: 'editorial' | 'pendiente';
  alt: string;
  nota?: string;
}

export interface ResenaDemo {
  id: string;
  autor: string;
  calificacion: number;
  comentario: string;
  fecha: string;
  esDemostracion: true;
}

export interface Producto {
  id: string;
  nombre: string;
  marca: string;
  modelo: string;
  sku: string;
  categoria: CategoriaOficial;
  subcategoria: string;
  descripcion: string;
  precioMXN: number;
  precioAnteriorMXN: number | null;
  nivelPrecio: NivelPrecio;
  tallas: string[];
  colores: ColorVariante[];
  variantes: VarianteProducto[];
  disponibilidad: EstadoDisponibilidad;
  stockTotal: number;
  galeria: ImagenGaleria[];
  calificacion: number;
  resenasDemo: ResenaDemo[];
  etiquetas: EtiquetaProducto[];
  popularidad: number;
  caracteristicas: Record<string, string>;
}

export interface ItemCarrito {
  productoId: string;
  talla: string;
  color: string;
  cantidad: number;
}

export interface CuponDemo {
  codigo: string;
  descripcion: string;
  tipo: 'porcentaje' | 'fijo';
  valor: number;
  minimoMXN: number;
  nivelRequerido?: NivelClub;
}

export type NivelClub = 'Bronce' | 'Plata' | 'Oro' | 'Titán';

export type MetodoEnvio = 'estandar' | 'express' | 'vip_concierge';

export type MetodoPagoDemo =
  | 'tarjeta_demo'
  | 'transferencia_spei_demo'
  | 'santix_wallet_demo'
  | 'pago_contra_entrega_demo';

export interface DireccionDemo {
  id: string;
  alias: string;
  calle: string;
  colonia: string;
  ciudad: string;
  estado: string;
  cp: string;
  esPrincipal: boolean;
}

export interface PedidoDemo {
  id: string;
  folio: string;
  fecha: string;
  items: {
    productoId: string;
    nombre: string;
    marca: string;
    sku: string;
    talla: string;
    color: string;
    cantidad: number;
    precioUnitarioMXN: number;
  }[];
  subtotalMXN: number;
  descuentoMXN: number;
  envioMXN: number;
  totalMXN: number;
  cuponAplicado?: string;
  metodoEnvio: MetodoEnvio;
  metodoPago: MetodoPagoDemo;
  direccion: DireccionDemo;
  estado: 'Confirmado (Demo)' | 'En preparación (Demo)' | 'En tránsito (Demo)' | 'Entregado (Demo)';
  puntosGanados: number;
}

export interface MovimientoWallet {
  id: string;
  fecha: string;
  concepto: string;
  tipo: 'abono' | 'cargo' | 'puntos';
  montoMXN?: number;
  puntos?: number;
}

export interface UsuarioDemo {
  id: string;
  nombre: string;
  email: string;
  telefono: string;
  nivelClub: NivelClub;
  puntos: number;
  saldoPromocionalMXN: number;
  primeActivo: boolean;
  planPrime: 'Mensual' | 'Anual' | null;
  favoritosIds: string[];
  guardadosParaDespues: ItemCarrito[];
  direcciones: DireccionDemo[];
  pedidos: PedidoDemo[];
  movimientosWallet: MovimientoWallet[];
  recordatoriosDrops: string[];
}

export interface DropLanzamiento {
  id: string;
  titulo: string;
  subtitulo: string;
  productoId: string;
  fechaObjetivoISO: string;
  piezasTotales: number;
  piezasRestantes: number;
  accesoAnticipadoPrime: boolean;
  estado: 'Próximamente' | 'Acceso Anticipado' | 'Disponible';
}

export type EstadoAutenticidad = 'Pendiente' | 'En revisión' | 'Verificado' | 'Rechazado';

export interface RegistroAutenticidad {
  id: string;
  codigoSerie: string;
  marca: string;
  modelo: string;
  estado: EstadoAutenticidad;
  fechaConsulta: string;
  notasDemo: string;
}

export interface SolicitudTradeIn {
  id: string;
  categoria: CategoriaOficial;
  marca: string;
  modelo: string;
  condicion: 'Como nuevo' | 'Excelente' | 'Buen estado';
  talla: string;
  cotizacionMXN: number;
  fecha: string;
  estado: 'Cotizado (Demo)' | 'En revisión (Demo)' | 'Aprobado (Demo)';
}

export interface PublicacionResale {
  id: string;
  productoId: string;
  vendedor: string;
  reputacion: number;
  talla: string;
  condicion: 'Nuevo sin usar (Deadstock)' | 'Seminuevo 9.5/10';
  precioResaleMXN: number;
  estadoVerificacion: EstadoAutenticidad;
}

export interface TarjetaRegaloDemo {
  id: string;
  codigo: string;
  destinatario: string;
  remitente: string;
  montoMXN: number;
  saldoDisponibleMXN: number;
  mensaje: string;
  fechaCreacion: string;
}

export interface VendedorMarketplace {
  id: string;
  nombreTienda: string;
  responsable: string;
  especialidad: CategoriaOficial;
  comisionPct: number;
  ventasDemo: number;
  estadoRevision: 'Aprobado' | 'En revisión' | 'Pendiente';
}

export interface EmpleadoRol {
  id: string;
  nombre: string;
  email: string;
  rol: 'Director General' | 'Administrador de Catálogo' | 'Especialista de Autenticidad' | 'Soporte VIP';
  activo: boolean;
}

export type RutaVista =
  | 'inicio'
  | 'catalogo'
  | 'producto'
  | 'carrito'
  | 'checkout'
  | 'cuenta'
  | 'club'
  | 'drops'
  | 'stylist'
  | 'comparador'
  | 'wallet'
  | 'prime'
  | 'autenticidad'
  | 'probador'
  | 'escaner'
  | 'ofertas'
  | 'outfit'
  | 'bundles'
  | 'tradein'
  | 'resale'
  | 'mysterybox'
  | 'ediciones'
  | 'giftcards'
  | 'business'
  | 'marketplace'
  | 'admin';
