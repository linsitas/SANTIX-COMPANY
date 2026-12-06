import type {
  CuponDemo,
  ItemCarrito,
  MetodoEnvio,
  NivelClub,
  Producto,
} from '../types/santix';

export interface ResumenCarrito {
  subtotalMXN: number;
  descuentoMXN: number;
  envioMXN: number;
  totalMXN: number;
  puntosEstimados: number;
  envioGratisPorPrimeOMonto: boolean;
}

export function calcularNivelClub(puntos: number): {
  nivel: NivelClub;
  siguienteNivel: NivelClub | null;
  puntosParaSiguiente: number;
  progresoPct: number;
} {
  if (puntos >= 7000) {
    return { nivel: 'Titán', siguienteNivel: null, puntosParaSiguiente: 0, progresoPct: 100 };
  }
  if (puntos >= 3000) {
    return {
      nivel: 'Oro',
      siguienteNivel: 'Titán',
      puntosParaSiguiente: 7000 - puntos,
      progresoPct: Math.round(((puntos - 3000) / 4000) * 100),
    };
  }
  if (puntos >= 1000) {
    return {
      nivel: 'Plata',
      siguienteNivel: 'Oro',
      puntosParaSiguiente: 3000 - puntos,
      progresoPct: Math.round(((puntos - 1000) / 2000) * 100),
    };
  }
  return {
    nivel: 'Bronce',
    siguienteNivel: 'Plata',
    puntosParaSiguiente: 1000 - puntos,
    progresoPct: Math.round((puntos / 1000) * 100),
  };
}

export function calcularCostoEnvio(
  metodo: MetodoEnvio,
  subtotalDespuesDescuento: number,
  primeActivo: boolean
): number {
  if (subtotalDespuesDescuento === 0) return 0;
  if (metodo === 'estandar') {
    if (primeActivo || subtotalDespuesDescuento >= 2999) return 0;
    return 199;
  }
  if (metodo === 'express') {
    return primeActivo ? 149 : 349;
  }
  return primeActivo ? 299 : 599;
}

export function calcularResumenCarrito(
  items: ItemCarrito[],
  productos: Producto[],
  cupon: CuponDemo | null,
  metodoEnvio: MetodoEnvio,
  primeActivo: boolean,
  saldoWalletUsadoMXN = 0
): ResumenCarrito {
  const mapa = new Map(productos.map((p) => [p.id, p]));
  let subtotalMXN = 0;

  for (const item of items) {
    const prod = mapa.get(item.productoId);
    if (prod) {
      subtotalMXN += prod.precioMXN * item.cantidad;
    }
  }

  let descuentoMXN = 0;
  if (cupon && subtotalMXN >= cupon.minimoMXN) {
    descuentoMXN =
      cupon.tipo === 'porcentaje'
        ? Math.round((subtotalMXN * cupon.valor) / 100)
        : Math.min(cupon.valor, subtotalMXN);
  }

  const subtotalConDescuento = Math.max(0, subtotalMXN - descuentoMXN);
  const envioMXN = calcularCostoEnvio(metodoEnvio, subtotalConDescuento, primeActivo);
  const totalAntesWallet = subtotalConDescuento + envioMXN;
  const walletAplicado = Math.min(saldoWalletUsadoMXN, totalAntesWallet);
  const totalMXN = Math.max(0, totalAntesWallet - walletAplicado);
  const multiplicadorPuntos = primeActivo ? 2 : 1;
  const puntosEstimados = Math.floor(subtotalConDescuento / 100) * 5 * multiplicadorPuntos;

  return {
    subtotalMXN,
    descuentoMXN: descuentoMXN + walletAplicado,
    envioMXN,
    totalMXN,
    puntosEstimados,
    envioGratisPorPrimeOMonto: primeActivo || subtotalConDescuento >= 2999,
  };
}
