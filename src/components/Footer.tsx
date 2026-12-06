import React from 'react';
import { useSantix } from '../context/SantixContext';
import type { CategoriaOficial, RutaVista } from '../types/santix';
import { SantixLogo } from './SantixLogo';

export const Footer: React.FC = () => {
  const { irACategoria, navegarA } = useSantix();

  const categorias: CategoriaOficial[] = [
    'Ropa para hombre',
    'Ropa deportiva',
    'Tenis',
    'Perfumes',
    'Accesorios',
    'Calzado',
  ];

  const enlacesExclusivos: [RutaVista, string][] = [
    ['stylist', 'SANTIX Stylist'],
    ['club', 'SANTIX Club'],
    ['drops', 'SANTIX Drops'],
    ['prime', 'SANTIX Prime'],
    ['wallet', 'SANTIX Wallet'],
    ['autenticidad', 'SANTIX Authenticity'],
  ];

  const enlacesNegocio: [RutaVista, string][] = [
    ['outfit', 'Build Your Outfit'],
    ['bundles', 'SANTIX Bundles'],
    ['tradein', 'Trade-In'],
    ['resale', 'SANTIX Resale'],
    ['mysterybox', 'Mystery Box'],
    ['business', 'SANTIX Business'],
    ['marketplace', 'Marketplace'],
    ['admin', 'Panel Administrativo'],
  ];

  return (
    <footer className="border-t border-white/[0.08] bg-[#050505] pb-24 lg:pb-12 pt-14">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <SantixLogo />
            <p className="mt-4 text-sm leading-relaxed text-zinc-400">
              <strong className="text-white font-medium">ALCANZA TU NIVEL.</strong> Plataforma
              dedicada exclusivamente a moda, calzado, perfumería y accesorios masculinos de marcas
              reconocidas.
            </p>
            <p className="mt-4 text-xs text-zinc-500">
              Fase 1 · Entorno local de demostración en pesos mexicanos (MXN).
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D4AF37]">
              Categorías Oficiales
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-zinc-400">
              {categorias.map((c) => (
                <li key={c}>
                  <button
                    type="button"
                    onClick={() => irACategoria(c)}
                    className="hover:text-white transition-colors"
                  >
                    {c}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D4AF37]">
              Ecosistema SANTIX
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-zinc-400">
              {enlacesExclusivos.map(([ruta, label]) => (
                <li key={ruta}>
                  <button
                    type="button"
                    onClick={() => navegarA(ruta)}
                    className="hover:text-white transition-colors"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D4AF37]">
              Servicios y Gestión
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-zinc-400">
              {enlacesNegocio.map(([ruta, label]) => (
                <li key={ruta}>
                  <button
                    type="button"
                    onClick={() => navegarA(ruta)}
                    className="hover:text-white transition-colors"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/[0.07] pt-6 text-xs text-zinc-500 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} SANTIX COMPANY. Todos los derechos reservados.</p>
          <p>El estilo no se impone. Se distingue.</p>
        </div>
      </div>
    </footer>
  );
};
