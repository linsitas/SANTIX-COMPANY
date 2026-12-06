import type {
  CuponDemo,
  DropLanzamiento,
  EmpleadoRol,
  PublicacionResale,
  RegistroAutenticidad,
  SolicitudTradeIn,
  TarjetaRegaloDemo,
  UsuarioDemo,
  VendedorMarketplace,
} from '../types/santix';

export const CUPONES_DEMO: CuponDemo[] = [
  {
    codigo: 'SANTIX10',
    descripcion: '10% de descuento de bienvenida en toda la tienda (Demo)',
    tipo: 'porcentaje',
    valor: 10,
    minimoMXN: 1500,
  },
  {
    codigo: 'NIVEL15',
    descripcion: '15% de descuento en pedidos desde $4,000 MXN (Demo)',
    tipo: 'porcentaje',
    valor: 15,
    minimoMXN: 4000,
  },
  {
    codigo: 'TITAN500',
    descripcion: '$500 MXN de bonificación directa en compras mayores a $3,500 MXN (Demo)',
    tipo: 'fijo',
    valor: 500,
    minimoMXN: 3500,
  },
];

export const USUARIO_DEMO_INICIAL: UsuarioDemo = {
  id: 'usr-demo-001',
  nombre: 'Santiago Suárez',
  email: 'cliente.demo@santix.mx',
  telefono: '+52 55 4890 1120',
  nivelClub: 'Oro',
  puntos: 3450,
  saldoPromocionalMXN: 1200,
  primeActivo: false,
  planPrime: null,
  favoritosIds: ['stx-rop-001', 'stx-ten-012', 'stx-per-005', 'stx-acc-001'],
  guardadosParaDespues: [],
  direcciones: [
    {
      id: 'dir-1',
      alias: 'Residencia Polanco (Demo)',
      calle: 'Av. Presidente Masaryk 412, Int. 5B',
      colonia: 'Polanco III Sección',
      ciudad: 'Ciudad de México',
      estado: 'CDMX',
      cp: '11540',
      esPrincipal: true,
    },
    {
      id: 'dir-2',
      alias: 'Oficina Santa Fe (Demo)',
      calle: 'Av. Vasco de Quiroga 3880, Piso 14',
      colonia: 'Santa Fe',
      ciudad: 'Ciudad de México',
      estado: 'CDMX',
      cp: '05348',
      esPrincipal: false,
    },
  ],
  pedidos: [
    {
      id: 'ord-demo-901',
      folio: 'STX-2026-0901',
      fecha: '2026-11-21',
      items: [
        {
          productoId: 'stx-per-001',
          nombre: 'Sauvage Eau de Parfum 100 ml',
          marca: 'Dior',
          sku: 'STX-PER-001',
          talla: '100 ml',
          color: 'Negro Obsidiana',
          cantidad: 1,
          precioUnitarioMXN: 3550,
        },
      ],
      subtotalMXN: 3550,
      descuentoMXN: 0,
      envioMXN: 0,
      totalMXN: 3550,
      metodoEnvio: 'estandar',
      metodoPago: 'tarjeta_demo',
      direccion: {
        id: 'dir-1',
        alias: 'Residencia Polanco (Demo)',
        calle: 'Av. Presidente Masaryk 412, Int. 5B',
        colonia: 'Polanco III Sección',
        ciudad: 'Ciudad de México',
        estado: 'CDMX',
        cp: '11540',
        esPrincipal: true,
      },
      estado: 'Entregado (Demo)',
      puntosGanados: 175,
    },
  ],
  movimientosWallet: [
    {
      id: 'mov-1',
      fecha: '2026-11-28',
      concepto: 'Bonificación promocional de bienvenida SANTIX (Demo)',
      tipo: 'abono',
      montoMXN: 1200,
    },
    {
      id: 'mov-2',
      fecha: '2026-11-21',
      concepto: 'Puntos acumulados pedido STX-2026-0901 (Demo)',
      tipo: 'puntos',
      puntos: 175,
    },
  ],
  recordatoriosDrops: ['drop-01'],
};

export const DROPS_INICIALES: DropLanzamiento[] = [
  {
    id: 'drop-01',
    titulo: 'Jordan 4 Retro — Archivo Coleccionista',
    subtitulo: 'Asignación limitada con verificación simulada de autenticidad SANTIX.',
    productoId: 'stx-ten-013',
    fechaObjetivoISO: new Date(Date.now() + 1000 * 60 * 60 * 14 + 1000 * 60 * 27).toISOString(),
    piezasTotales: 40,
    piezasRestantes: 11,
    accesoAnticipadoPrime: true,
    estado: 'Acceso Anticipado',
  },
  {
    id: 'drop-02',
    titulo: 'Omega Speedmaster Moonwatch — Lote Ejecutivo',
    subtitulo: 'Pieza de alta relojería suiza bajo reserva prioritaria en modo demostración.',
    productoId: 'stx-acc-007',
    fechaObjetivoISO: new Date(Date.now() + 1000 * 60 * 60 * 42).toISOString(),
    piezasTotales: 12,
    piezasRestantes: 5,
    accesoAnticipadoPrime: true,
    estado: 'Próximamente',
  },
  {
    id: 'drop-03',
    titulo: 'Creed Aventus 100 ml — Lote Seleccionado',
    subtitulo: 'Alta perfumería nicho con presentación curada para miembros Club Oro y Titán.',
    productoId: 'stx-per-008',
    fechaObjetivoISO: new Date(Date.now() + 1000 * 60 * 60 * 76).toISOString(),
    piezasTotales: 30,
    piezasRestantes: 18,
    accesoAnticipadoPrime: false,
    estado: 'Próximamente',
  },
];

export const BUNDLES_DEMO = [
  {
    id: 'bnd-01',
    nombre: 'Paquete Ejecutivo Polanco',
    descripcion: 'Combinación de sastrería italiana, reloj suizo automático y fragancia amaderada.',
    productosIds: ['stx-rop-001', 'stx-acc-001', 'stx-per-005'],
    descuentoPct: 12,
  },
  {
    id: 'bnd-02',
    nombre: 'Paquete Alto Rendimiento',
    descripcion: 'Equipamiento integral de gimnasio y carrera con tecnología térmica y amortiguación élite.',
    productosIds: ['stx-dep-001', 'stx-dep-003', 'stx-ten-005'],
    descuentoPct: 10,
  },
  {
    id: 'bnd-03',
    nombre: 'Paquete Urbano Nocturno',
    descripcion: 'Silueta streetwear icónica acompañada de perfume intenso y lentes polarizados.',
    productosIds: ['stx-rop-027', 'stx-ten-012', 'stx-per-012', 'stx-acc-009'],
    descuentoPct: 14,
  },
];

export const MYSTERY_BOXES_DEMO = [
  {
    id: 'mbox-bronce',
    nombre: 'Mystery Box Esencial',
    nivel: 'Nivel 1 · Curaduría Casual',
    precioMXN: 2499,
    valorEstimadoMXN: 3600,
    contenidoDesc: 'Incluye 1 prenda casual de marca reconocida + 1 accesorio masculino seleccionado.',
  },
  {
    id: 'mbox-oro',
    nombre: 'Mystery Box Ejecutiva Oro',
    nivel: 'Nivel 2 · Alta Rotación',
    precioMXN: 5499,
    valorEstimadoMXN: 7900,
    contenidoDesc: 'Incluye 1 fragancia Eau de Parfum 100 ml + 1 par de tenis o prenda premium + 1 accesorio.',
  },
  {
    id: 'mbox-titan',
    nombre: 'Mystery Box Coleccionista Titán',
    nivel: 'Nivel 3 · Archivo Exclusivo',
    precioMXN: 11900,
    valorEstimadoMXN: 16500,
    contenidoDesc: 'Selección cerrada de calzado italiano o relojería, fragancia nicho y pieza de edición limitada.',
  },
];

export const REGISTRO_AUTENTICIDAD_INICIAL: RegistroAutenticidad[] = [
  {
    id: 'aut-01',
    codigoSerie: 'STX-VER-88412',
    marca: 'Jordan',
    modelo: 'Air Jordan 1 Retro High OG',
    estado: 'Verificado',
    fechaConsulta: '2026-12-01',
    notasDemo: 'Inspección simulada completa: costuras, etiqueta interna y caja validadas en modo demo.',
  },
  {
    id: 'aut-02',
    codigoSerie: 'STX-VER-44109',
    marca: 'Omega',
    modelo: 'Speedmaster Co-Axial 3861',
    estado: 'En revisión',
    fechaConsulta: '2026-12-03',
    notasDemo: 'Revisión relojera simulada en curso dentro del flujo de demostración.',
  },
  {
    id: 'aut-03',
    codigoSerie: 'STX-VER-10934',
    marca: 'Creed',
    modelo: 'Creed Aventus',
    estado: 'Pendiente',
    fechaConsulta: '2026-12-04',
    notasDemo: 'Solicitud demostrativa registrada en espera de validación local.',
  },
  {
    id: 'aut-04',
    codigoSerie: 'STX-VER-00219',
    marca: 'Nike',
    modelo: 'Dunk Low Retro',
    estado: 'Rechazado',
    fechaConsulta: '2026-11-29',
    notasDemo: 'Caso de ejemplo rechazado: inconsistencia simulada de código de lote.',
  },
];

export const RESALE_INICIAL: PublicacionResale[] = [
  {
    id: 'res-01',
    productoId: 'stx-ten-012',
    vendedor: 'Colección_Mty',
    reputacion: 4.9,
    talla: '27 MX',
    condicion: 'Nuevo sin usar (Deadstock)',
    precioResaleMXN: 4650,
    estadoVerificacion: 'Verificado',
  },
  {
    id: 'res-02',
    productoId: 'stx-ten-013',
    vendedor: 'Archive_CDMX',
    reputacion: 4.8,
    talla: '28 MX',
    condicion: 'Nuevo sin usar (Deadstock)',
    precioResaleMXN: 5400,
    estadoVerificacion: 'Verificado',
  },
  {
    id: 'res-03',
    productoId: 'stx-acc-001',
    vendedor: 'Horologia_GDL',
    reputacion: 5.0,
    talla: '40 mm',
    condicion: 'Seminuevo 9.5/10',
    precioResaleMXN: 14200,
    estadoVerificacion: 'En revisión',
  },
];

export const VENDEDORES_MARKETPLACE_INICIAL: VendedorMarketplace[] = [
  {
    id: 'mkt-01',
    nombreTienda: 'Atelier Roma Norte',
    responsable: 'Ricardo Domínguez',
    especialidad: 'Ropa para hombre',
    comisionPct: 12,
    ventasDemo: 48,
    estadoRevision: 'Aprobado',
  },
  {
    id: 'mkt-02',
    nombreTienda: 'Sneaker Vault MX',
    responsable: 'Emilio Chávez',
    especialidad: 'Tenis',
    comisionPct: 10,
    ventasDemo: 112,
    estadoRevision: 'Aprobado',
  },
  {
    id: 'mkt-03',
    nombreTienda: 'Esencia Privada',
    responsable: 'Mauricio Ibarra',
    especialidad: 'Perfumes',
    comisionPct: 15,
    ventasDemo: 19,
    estadoRevision: 'En revisión',
  },
];

export const EMPLEADOS_DEMO: EmpleadoRol[] = [
  { id: 'emp-01', nombre: 'Santiago Suárez', email: 'direccion@santix.demo', rol: 'Director General', activo: true },
  { id: 'emp-02', nombre: 'Carlos Mendoza', email: 'catalogo@santix.demo', rol: 'Administrador de Catálogo', activo: true },
  { id: 'emp-03', nombre: 'Javier Ortega', email: 'autenticidad@santix.demo', rol: 'Especialista de Autenticidad', activo: true },
  { id: 'emp-04', nombre: 'Diego Ríos', email: 'vip@santix.demo', rol: 'Soporte VIP', activo: true },
];

export const TARJETAS_REGALO_INICIALES: TarjetaRegaloDemo[] = [
  {
    id: 'gc-01',
    codigo: 'SANTIX-GIFT-2026',
    destinatario: 'Andrés Salgado',
    remitente: 'Santiago Suárez',
    montoMXN: 2500,
    saldoDisponibleMXN: 2500,
    mensaje: 'Alcanza tu nivel con estilo propio.',
    fechaCreacion: '2026-12-01',
  },
];

export const TRADE_IN_INICIAL: SolicitudTradeIn[] = [
  {
    id: 'ti-01',
    categoria: 'Tenis',
    marca: 'Jordan',
    modelo: 'Air Jordan 1 Retro High OG',
    condicion: 'Excelente',
    talla: '27 MX',
    cotizacionMXN: 2650,
    fecha: '2026-12-02',
    estado: 'Aprobado (Demo)',
  },
];
