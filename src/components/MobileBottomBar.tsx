import React from 'react';
import { Flame, Grid, Home, ShoppingBag, User } from 'lucide-react';
import { useSantix } from '../context/SantixContext';

export const MobileBottomBar: React.FC<{ onOpenCategories: () => void }> = ({
  onOpenCategories,
}) => {
  const { vistaActual, navegarA, cantidadTotalCarrito } = useSantix();

  return (
    <nav
      aria-label="Navegación móvil inferior"
      className="fixed bottom-0 inset-x-0 z-40 h-16 border-t border-white/10 bg-[#050505]/95 backdrop-blur-md lg:hidden"
    >
      <div className="grid h-full grid-cols-5">
        <button
          type="button"
          onClick={() => navegarA('inicio')}
          className={`flex flex-col items-center justify-center gap-1 text-[11px] font-medium transition-colors ${
            vistaActual === 'inicio' ? 'text-[#D4AF37]' : 'text-zinc-400 hover:text-white'
          }`}
        >
          <Home className="w-5 h-5" />
          <span>Inicio</span>
        </button>

        <button
          type="button"
          onClick={onOpenCategories}
          className={`flex flex-col items-center justify-center gap-1 text-[11px] font-medium transition-colors ${
            vistaActual === 'catalogo' ? 'text-[#D4AF37]' : 'text-zinc-400 hover:text-white'
          }`}
        >
          <Grid className="w-5 h-5" />
          <span>Categorías</span>
        </button>

        <button
          type="button"
          onClick={() => navegarA('drops')}
          className={`flex flex-col items-center justify-center gap-1 text-[11px] font-medium transition-colors ${
            vistaActual === 'drops' ? 'text-[#D4AF37]' : 'text-zinc-400 hover:text-white'
          }`}
        >
          <Flame className="w-5 h-5" />
          <span>Drops</span>
        </button>

        <button
          type="button"
          onClick={() => navegarA('carrito')}
          className={`relative flex flex-col items-center justify-center gap-1 text-[11px] font-medium transition-colors ${
            vistaActual === 'carrito' ? 'text-[#D4AF37]' : 'text-zinc-400 hover:text-white'
          }`}
        >
          <ShoppingBag className="w-5 h-5" />
          <span>Carrito</span>
          {cantidadTotalCarrito > 0 && (
            <span className="absolute top-1.5 right-4 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#D4AF37] px-1 text-[10px] font-bold text-[#050505] tabular-nums">
              {cantidadTotalCarrito}
            </span>
          )}
        </button>

        <button
          type="button"
          onClick={() => navegarA('cuenta')}
          className={`flex flex-col items-center justify-center gap-1 text-[11px] font-medium transition-colors ${
            vistaActual === 'cuenta' ? 'text-[#D4AF37]' : 'text-zinc-400 hover:text-white'
          }`}
        >
          <User className="w-5 h-5" />
          <span>Cuenta</span>
        </button>
      </div>
    </nav>
  );
};
