import React, { useState } from 'react';
import type { Producto } from '../types/santix';

interface ProductVisualProps {
  producto: Producto;
  className?: string;
  aspect?: '4/3' | '1/1' | '16/9';
  showPendingNotice?: boolean;
  compact?: boolean;
}

function SubcategoriaSilhouette({ producto, compact }: { producto: Producto; compact?: boolean }) {
  const { categoria, subcategoria } = producto;
  const iconSquare = compact ? 'w-6 h-6' : 'w-20 h-20';
  const iconWide = compact ? 'w-7 h-7' : 'w-24 h-24';

  if (categoria === 'Perfumes') {
    return (
      <svg viewBox="0 0 120 120" className={`${iconSquare} text-[#D4AF37]/50`} fill="none" stroke="currentColor" strokeWidth="1.6">
        <rect x="47" y="18" width="26" height="14" rx="2" />
        <rect x="54" y="32" width="12" height="8" />
        <rect x="33" y="40" width="54" height="60" rx="6" />
        <rect x="43" y="54" width="34" height="24" rx="2" strokeOpacity="0.55" />
      </svg>
    );
  }

  if (categoria === 'Tenis') {
    return (
      <svg viewBox="0 0 120 120" className={`${iconWide} text-[#D4AF37]/50`} fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M16 76 L98 76 C104 76 106 84 102 88 L18 88 C14 88 12 82 16 76 Z" />
        <path d="M22 76 L24 48 L42 40 L56 54 L78 58 C92 60 100 68 98 76" strokeLinejoin="round" />
        <path d="M46 47 L56 43 M53 52 L63 48" />
      </svg>
    );
  }

  if (categoria === 'Calzado') {
    if (subcategoria === 'Botas') {
      return (
        <svg viewBox="0 0 120 120" className={`${iconWide} text-[#D4AF37]/50`} fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M22 86 L46 86 L46 92 L22 92 Z M52 86 L102 86 C106 86 106 92 102 92 L52 92 Z" />
          <path d="M24 86 L24 28 L52 28 L56 58 L84 66 C98 68 104 76 102 86" strokeLinejoin="round" />
          <rect x="32" y="42" width="10" height="20" rx="4" strokeOpacity="0.55" />
        </svg>
      );
    }
    return (
      <svg viewBox="0 0 120 120" className={`${iconWide} text-[#D4AF37]/50`} fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M18 80 L44 80 L44 86 L18 86 Z M52 80 L102 80 C106 80 106 86 102 86 L52 86 Z" />
        <path d="M22 80 L22 50 L40 48 L56 62 L84 66 C98 68 104 74 102 80" strokeLinejoin="round" />
      </svg>
    );
  }

  if (categoria === 'Accesorios') {
    if (subcategoria === 'Lentes de sol') {
      return (
        <svg viewBox="0 0 120 120" className={`${iconWide} text-[#D4AF37]/50`} fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M14 52 C14 44 26 42 40 44 C50 45 54 52 52 62 C50 72 38 76 26 74 C16 72 14 62 14 52 Z" />
          <path d="M106 52 C106 44 94 42 80 44 C70 45 66 52 68 62 C70 72 82 76 94 74 C104 72 106 62 106 52 Z" />
          <path d="M52 50 Q60 46 68 50 M14 48 L106 48" />
        </svg>
      );
    }
    if (subcategoria === 'Carteras') {
      return (
        <svg viewBox="0 0 120 120" className={`${iconSquare} text-[#D4AF37]/50`} fill="none" stroke="currentColor" strokeWidth="1.6">
          <rect x="20" y="34" width="80" height="54" rx="6" />
          <path d="M20 48 L100 48" strokeDasharray="4 3" />
          <rect x="74" y="54" width="26" height="16" rx="3" />
        </svg>
      );
    }
    if (subcategoria === 'Mochilas' || subcategoria === 'Bolsos masculinos') {
      return (
        <svg viewBox="0 0 120 120" className={`${iconSquare} text-[#D4AF37]/50`} fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M44 30 C44 20 76 20 76 30" />
          <rect x="28" y="30" width="64" height="70" rx="10" />
          <rect x="38" y="62" width="44" height="28" rx="4" strokeOpacity="0.6" />
        </svg>
      );
    }
    if (subcategoria === 'Gorras') {
      return (
        <svg viewBox="0 0 120 120" className={`${iconSquare} text-[#D4AF37]/50`} fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M24 68 C24 44 42 32 60 32 C78 32 94 44 94 68" />
          <path d="M22 68 L108 72 C100 80 74 82 22 68 Z" />
        </svg>
      );
    }
    if (subcategoria === 'Cinturones' || subcategoria === 'Pulseras' || subcategoria === 'Cadenas') {
      return (
        <svg viewBox="0 0 120 120" className={`${iconSquare} text-[#D4AF37]/50`} fill="none" stroke="currentColor" strokeWidth="1.6">
          <circle cx="60" cy="60" r="28" />
          <circle cx="60" cy="60" r="19" strokeOpacity="0.55" />
          <rect x="52" y="27" width="16" height="10" rx="2" />
        </svg>
      );
    }
    return (
      <svg viewBox="0 0 120 120" className={`${iconSquare} text-[#D4AF37]/50`} fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M46 16 L74 16 L72 34 L48 34 Z" />
        <circle cx="60" cy="60" r="26" />
        <circle cx="60" cy="60" r="20" strokeOpacity="0.5" />
        <path d="M60 48 L60 60 L69 65" strokeLinecap="round" />
        <path d="M48 86 L72 86 L74 104 L46 104 Z" />
      </svg>
    );
  }

  // Ropa para hombre y Ropa deportiva
  if (['Jeans', 'Pantalones', 'Shorts', 'Pants', 'Shorts deportivos'].includes(subcategoria)) {
    const esShort = subcategoria.includes('Short');
    return (
      <svg viewBox="0 0 120 120" className={`${iconSquare} text-[#D4AF37]/50`} fill="none" stroke="currentColor" strokeWidth="1.6">
        <path
          d={
            esShort
              ? 'M32 28 L88 28 L94 74 L66 74 L60 52 L54 74 L26 74 Z'
              : 'M34 20 L86 20 L92 100 L66 100 L60 52 L54 100 L28 100 Z'
          }
          strokeLinejoin="round"
        />
        <path d="M34 30 L86 30" strokeOpacity="0.5" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 120 120" className={`${iconSquare} text-[#D4AF37]/50`} fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="M40 24 L24 38 L16 64 L32 68 L36 46 L36 96 L84 96 L84 46 L88 68 L104 64 L96 38 L80 24 L70 32 C64 36 56 36 50 32 Z" strokeLinejoin="round" />
      <path d="M60 35 L60 96" strokeDasharray="3 4" />
    </svg>
  );
}

export const ProductVisual: React.FC<ProductVisualProps> = ({
  producto,
  className = '',
  aspect = '4/3',
  showPendingNotice = true,
  compact = false,
}) => {
  const [imgError, setImgError] = useState(false);
  const primeraImagen = producto.galeria?.[0];
  const tieneFotoReal = Boolean(primeraImagen?.url && !imgError);
  const colorPrincipal = producto.colores?.[0]?.hex || '#18181B';

  const aspectClass =
    aspect === '1/1' ? 'aspect-square' : aspect === '16/9' ? 'aspect-video' : 'aspect-[4/3]';

  if (tieneFotoReal && primeraImagen) {
    return (
      <div className={`relative overflow-hidden bg-[#121215] ${aspectClass} ${className}`}>
        <img
          src={primeraImagen.url}
          alt={primeraImagen.alt || producto.nombre}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {!compact && (
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
        )}
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden bg-[#0E0E11] ${aspectClass} ${className}`}
      style={{
        backgroundImage: `radial-gradient(circle at 50% 38%, ${colorPrincipal}55 0%, rgba(14,14,17,0.96) 68%)`,
      }}
    >
      <div className="absolute inset-0 border border-white/[0.04]" />
      {compact ? (
        <div className="relative flex h-full w-full items-center justify-center">
          <SubcategoriaSilhouette producto={producto} compact />
        </div>
      ) : (
        <>
          <div className="relative flex h-full w-full flex-col items-center justify-center px-4 text-center">
            <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-zinc-400">
              {producto.marca}
            </span>
            <div className="my-2 transition-transform duration-300 group-hover:scale-105">
              <SubcategoriaSilhouette producto={producto} />
            </div>
            <span className="max-w-[85%] truncate text-xs font-medium text-zinc-200">
              {producto.modelo}
            </span>
            {showPendingNotice && (
              <span className="mt-1.5 text-[10px] tracking-wide text-[#D4AF37]/85">
                Fotografía oficial pendiente
              </span>
            )}
          </div>
          <div className="absolute bottom-2.5 right-3 font-mono text-[10px] text-zinc-600 tabular-nums">
            {producto.sku}
          </div>
        </>
      )}
    </div>
  );
};
