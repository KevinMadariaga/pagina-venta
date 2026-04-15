"use client";

import Cart from './Cart';

export default function NavBar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white border-b-2 border-black">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <div className="font-semibold text-black">Tienda Web</div>
        <div className="flex items-center space-x-3">
          <a href="#producto" className="text-sm text-black px-2">Producto</a>
          <span className="hidden md:inline-block w-px h-5 bg-black mx-2" aria-hidden />
          <a href="#descripcion" className="text-sm text-black px-2">Descripción</a>
          <span className="hidden md:inline-block w-px h-5 bg-black mx-2" aria-hidden />
          <a href="#ubicacion" className="text-sm text-black px-2">Ubicación</a>
          <span className="hidden md:inline-block w-px h-5 bg-black mx-2" aria-hidden />
          <a href="#contacto" className="text-sm text-black px-2">Contacto</a>
          <span className="hidden md:inline-block w-px h-5 bg-black mx-2" aria-hidden />
          <Cart />
        </div>
      </div>
    </nav>
  );
}
