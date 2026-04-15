"use client";

export default function Footer() {
  const scrollTop = () => {
    if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="w-full border-t bg-white">
      <div className="container mx-auto px-4 py-6 flex flex-col md:flex-row items-center justify-between">
        <div className="text-sm text-gray-700">© {new Date().getFullYear()} Kevin Madariaga. Todos los derechos reservados.</div>
        <button onClick={scrollTop} className="mt-3 md:mt-0 px-3 py-2 bg-black text-white rounded">
          Volver arriba
        </button>
      </div>
    </footer>
  );
}
