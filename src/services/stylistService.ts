import type { NivelPrecio, Producto } from '../types/santix';

export type OcasionStylist =
  | 'Ejecutivo y Negocios'
  | 'Gala y Etiqueta'
  | 'Urbano Nocturno'
  | 'Entrenamiento Alto Rendimiento'
  | 'Casual Fin de Semana';

export type EstiloStylist =
  | 'Clásico Sastre'
  | 'Minimalista Oscuro'
  | 'Streetwear Lujo'
  | 'Atlético Técnico';

export type PresupuestoStylist = NivelPrecio | 'Todos';

export interface RecomendacionOutfit {
  titulo: string;
  justificacion: string;
  prendaSuperior: Producto;
  calzadoOTenis: Producto;
  perfume: Producto;
  accesorio: Producto;
  totalMXN: number;
}

/**
 * Motor local determinístico SANTIX Stylist (Fase 1 sin conexión a Gemini API).
 * Combina exclusivamente piezas reales existentes en catalogo.json.
 */
export function generarRecomendacionStylist(
  productos: Producto[],
  ocasion: OcasionStylist,
  estilo: EstiloStylist,
  presupuesto: PresupuestoStylist
): RecomendacionOutfit | null {
  const filtrarPorNivel = (lista: Producto[]) => {
    if (presupuesto === 'Todos') return lista;
    const exactos = lista.filter((p) => p.nivelPrecio === presupuesto);
    return exactos.length > 0 ? exactos : lista;
  };

  const esDeportivo = ocasion === 'Entrenamiento Alto Rendimiento' || estilo === 'Atlético Técnico';
  const esFormal = ocasion === 'Ejecutivo y Negocios' || ocasion === 'Gala y Etiqueta' || estilo === 'Clásico Sastre';

  const poolRopa = filtrarPorNivel(
    productos.filter((p) =>
      esDeportivo ? p.categoria === 'Ropa deportiva' : p.categoria === 'Ropa para hombre'
    )
  );

  const poolCalzado = filtrarPorNivel(
    productos.filter((p) =>
      esFormal
        ? p.categoria === 'Calzado'
        : esDeportivo || estilo === 'Streetwear Lujo'
        ? p.categoria === 'Tenis'
        : p.categoria === 'Tenis' || p.categoria === 'Calzado'
    )
  );

  const poolPerfumes = filtrarPorNivel(
    productos.filter((p) => p.categoria === 'Perfumes')
  );

  const poolAccesorios = filtrarPorNivel(
    productos.filter((p) => p.categoria === 'Accesorios')
  );

  if (!poolRopa.length || !poolCalzado.length || !poolPerfumes.length || !poolAccesorios.length) {
    return null;
  }

  // Selección afinada según ocasión y estilo
  const pickRopa = () => {
    if (esFormal) {
      return (
        poolRopa.find((p) => ['Blazers', 'Camisas', 'Conjuntos y outfits'].includes(p.subcategoria)) ||
        poolRopa[0]
      );
    }
    if (estilo === 'Streetwear Lujo') {
      return (
        poolRopa.find((p) => ['Sudaderas', 'Chamarras', 'Jeans'].includes(p.subcategoria)) ||
        poolRopa[0]
      );
    }
    return poolRopa[0];
  };

  const pickCalzado = () => {
    if (ocasion === 'Gala y Etiqueta') {
      return (
        poolCalzado.find((p) =>
          ['Zapatos formales', 'Calzado para ocasiones especiales', 'Calzado elegante'].includes(p.subcategoria)
        ) || poolCalzado[0]
      );
    }
    if (ocasion === 'Entrenamiento Alto Rendimiento') {
      return (
        poolCalzado.find((p) => ['Tenis para correr', 'Tenis deportivos'].includes(p.subcategoria)) ||
        poolCalzado[0]
      );
    }
    return poolCalzado[0];
  };

  const pickPerfume = () => {
    if (ocasion === 'Urbano Nocturno' || ocasion === 'Gala y Etiqueta') {
      return (
        poolPerfumes.find((p) =>
          ['Fragancias intensas', 'Fragancias elegantes', 'Parfum'].includes(p.subcategoria)
        ) || poolPerfumes[0]
      );
    }
    if (ocasion === 'Entrenamiento Alto Rendimiento') {
      return (
        poolPerfumes.find((p) => p.subcategoria === 'Fragancias frescas') || poolPerfumes[0]
      );
    }
    return poolPerfumes[0];
  };

  const pickAccesorio = () => {
    if (esFormal) {
      return (
        poolAccesorios.find((p) => ['Relojes', 'Carteras', 'Cinturones'].includes(p.subcategoria)) ||
        poolAccesorios[0]
      );
    }
    if (esDeportivo) {
      return (
        poolAccesorios.find((p) => ['Mochilas', 'Gorras', 'Relojes'].includes(p.subcategoria)) ||
        poolAccesorios[0]
      );
    }
    return (
      poolAccesorios.find((p) => ['Lentes de sol', 'Relojes', 'Pulseras'].includes(p.subcategoria)) ||
      poolAccesorios[0]
    );
  };

  const prendaSuperior = pickRopa();
  const calzadoOTenis = pickCalzado();
  const perfume = pickPerfume();
  const accesorio = pickAccesorio();

  return {
    titulo: `Curaduría ${estilo} — ${ocasion}`,
    justificacion: `Combinación local estructurada con piezas auténticas de ${prendaSuperior.marca}, ${calzadoOTenis.marca}, ${perfume.marca} y ${accesorio.marca}, calibrada para proyección ${estilo.toLowerCase()} en nivel ${presupuesto.toLowerCase()}.`,
    prendaSuperior,
    calzadoOTenis,
    perfume,
    accesorio,
    totalMXN:
      prendaSuperior.precioMXN +
      calzadoOTenis.precioMXN +
      perfume.precioMXN +
      accesorio.precioMXN,
  };
}
