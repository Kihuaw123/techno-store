export default function FooterComponent() {
  return (
    <footer className="bg-slate-900 text-slate-300 py-8 border-t border-slate-800">
      <div className="container mx-auto px-6">
        <div className="flex flex-col items-center">
          {/* Logo / Nombre de la tienda */}
          <div className="flex items-center gap-2 mb-4">
            <span className="text-2xl font-bold text-white tracking-wide">
              Techno Store
            </span>
          </div>

          {/* Enlaces de navegación */}
          <div className="flex flex-wrap justify-center gap-6 mb-6 text-sm text-slate-400">
            <a href="/" className="hover:text-white transition-colors">Home</a>
            <a href="/about" className="hover:text-white transition-colors">About</a>
            <a href="#" className="hover:text-white transition-colors">Productos</a>
            <a href="#" className="hover:text-white transition-colors">Registro</a>
            <a href="#" className="hover:text-white transition-colors">Contacto</a>
          </div>
        </div>

        <hr className="border-slate-800 my-6" />

        {/* Copyright */}
        <div className="flex flex-col sm:flex-row items-center justify-between text-sm text-slate-400">
          <p>© Copyright 2026. Todos los derechos reservados - Techno Store</p>
        </div>
      </div>
    </footer>
  );
}