import type { CategoriaOficial, NivelPrecio, Producto } from '../types/santix';

export interface FiltrosCatalogo {
  busqueda: string;
  categoria: CategoriaOficial | 'Todas';
  subcategoria: string;
  marca: string;
  nivelPrecio: NivelPrecio | 'Todos';
  precioMin: number;
  precioMax: number;
  talla: string;
  color: string;
  disponibilidad: string;
  calificacionMin: number;
  soloPromociones: boolean;
  etiqueta: string;
  ordenarPor: 'relevancia' | 'popularidad' | 'precio_asc' | 'precio_desc' | 'calificacion';
}

export const FILTROS_INICIALES: FiltrosCatalogo = {
  busqueda: '',
  categoria: 'Todas',
  subcategoria: 'Todas',
  marca: 'Todas',
  nivelPrecio: 'Todos',
  precioMin: 0,
  precioMax: 160000,
  talla: 'Todas',
  color: 'Todos',
  disponibilidad: 'Todas',
  calificacionMin: 0,
  soloPromociones: false,
  etiqueta: 'Todas',
  ordenarPor: 'popularidad',
};

export function normalizarTexto(texto: string): string {
  return texto
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

/**
 * Distancia de Levenshtein acotada para tolerar errores tipográficos en el buscador.
 */
function distanciaLevenshtein(a: string, b: string): number {
  if (Math.abs(a.length - b.length) > 2) return 99;
  const m = a.length;
  const n = b.length;
  const dp: number[][] = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
    }
  }
  return dp[m][n];
}

export function puntuarCoincidencia(producto: Producto, query: string): number {
  const q = normalizarTexto(query);
  if (!q) return 1;

  const campos = [
    { texto: normalizarTexto(producto.nombre), peso: 10 },
    { texto: normalizarTexto(producto.marca), peso: 9 },
    { texto: normalizarTexto(producto.modelo), peso: 8 },
    { texto: normalizarTexto(producto.subcategoria), peso: 6 },
    { texto: normalizarTexto(producto.categoria), peso: 5 },
    { texto: normalizarTexto(producto.sku), peso: 12 },
  ];

  let score = 0;
  const tokens = q.split(/\s+/).filter(Boolean);

  for (const token of tokens) {
    let tokenMatched = false;
    for (const c of campos) {
      if (c.texto.includes(token)) {
        score += c.peso;
        tokenMatched = true;
      } else if (token.length >= 4) {
        const palabras = c.texto.split(/\s+/);
        for (const p of palabras) {
          if (p.length >= 4 && distanciaLevenshtein(token, p) <= (token.length > 6 ? 2 : 1)) {
            score += c.peso * 0.65;
            tokenMatched = true;
            break;
          }
        }
      }
    }
    if (!tokenMatched) return 0;
  }

  return score;
}

export function filtrarYOrdenarProductos(
  productos: Producto[],
  filtros: FiltrosCatalogo
): Producto[] {
  const scored: { producto: Producto; relevance: number }[] = [];

  for (const p of productos) {
    if (filtros.categoria !== 'Todas' && p.categoria !== filtros.categoria) continue;
    if (filtros.subcategoria !== 'Todas' && p.subcategoria !== filtros.subcategoria) continue;
    if (filtros.marca !== 'Todas' && p.marca !== filtros.marca) continue;
    if (filtros.nivelPrecio !== 'Todos' && p.nivelPrecio !== filtros.nivelPrecio) continue;
    if (p.precioMXN < filtros.precioMin || p.precioMXN > filtros.precioMax) continue;
    if (filtros.talla !== 'Todas' && !p.tallas.includes(filtros.talla)) continue;
    if (
      filtros.color !== 'Todos' &&
      !p.colores.some((c) => c.nombre === filtros.color)
    ) {
      continue;
    }
    if (filtros.disponibilidad !== 'Todas' && p.disponibilidad !== filtros.disponibilidad) continue;
    if (p.calificacion < filtros.calificacionMin) continue;
    if (filtros.soloPromociones && !p.precioAnteriorMXN) continue;
    if (filtros.etiqueta !== 'Todas' && !p.etiquetas.includes(filtros.etiqueta as never)) continue;

    const relevance = puntuarCoincidencia(p, filtros.busqueda);
    if (filtros.busqueda.trim() && relevance === 0) continue;

    scored.push({ producto: p, relevance });
  }

  scored.sort((a, b) => {
    switch (filtros.ordenarPor) {
      case 'relevancia':
        if (b.relevance !== a.relevance) return b.relevance - a.relevance;
        return b.producto.popularidad - a.producto.popularidad;
      case 'precio_asc':
        return a.producto.precioMXN - b.producto.precioMXN;
      case 'precio_desc':
        return b.producto.precioMXN - a.producto.precioMXN;
      case 'calificacion':
        return b.producto.calificacion - a.producto.calificacion;
      case 'popularidad':
      default:
        return b.producto.popularidad - a.producto.popularidad;
    }
  });

  return scored.map((s) => s.producto);
}

export function obtenerSugerenciasBusqueda(productos: Producto[], query: string, limite = 6): Producto[] {
  const q = query.trim();
  if (q.length < 2) return [];
  return productos
    .map((p) => ({ p, score: puntuarCoincidencia(p, q) }))
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limite)
    .map((x) => x.p);
}

export function obtenerProductosRelacionados(
  productos: Producto[],
  actual: Producto,
  limite = 4
): Producto[] {
  return productos
    .filter((p) => p.id !== actual.id && p.categoria === actual.categoria)
    .sort((a, b) => {
      const sameSubA = a.subcategoria === actual.subcategoria ? 1 : 0;
      const sameSubB = b.subcategoria === actual.subcategoria ? 1 : 0;
      if (sameSubB !== sameSubA) return sameSubB - sameSubA;
      return b.popularidad - a.popularidad;
    })
    .slice(0, limite);
}

export function formatearMXN(cantidad: number): string {
  return new Intl.NumberFormat('es-MX', {
    style: 'currency',
    currency: 'MXN',
    maximumFractionDigits: 0,
  }).format(cantidad) + ' MXN';
}
