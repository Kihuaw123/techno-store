export default function Hero({ titulo, subtitulo, imagen, colorBoton }) {
  const defaultTitulo = "Lo mejor de la tecnología en Techno Store";
  const defaultSubtitulo = "Tu tienda de tecnología de confianza";
  const defaultImagen = "https://media.licdn.com/dms/image/v2/D4E12AQGmSOBfKTr2ww/article-cover_image-shrink_600_2000/article-cover_image-shrink_600_2000/0/1654526700570?e=2147483647&v=beta&t=bwLugAnwInmIXapPGcfG-0biYDwdRC2Me51tQ7Lqc6c";
  
  const estiloBoton = colorBoton || "bg-blue-600 hover:bg-blue-700 text-white";

  return (
    <div className="relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="max-w-2xl text-center mx-auto">
          {/* text-white para que sea visible en fondo oscuro */}
          <h1 className="block text-3xl font-bold text-white sm:text-4xl md:text-5xl">
            {titulo || defaultTitulo}
          </h1>
          {/* text-slate-300 para contraste */}
          <p className="mt-3 text-lg text-slate-300">
            {subtitulo || defaultSubtitulo}
          </p>
        </div>

        <div className="mt-10 relative max-w-5xl mx-auto">
          <div
            className="w-full h-96 sm:h-120 rounded-xl bg-cover bg-center bg-no-repeat shadow-lg relative overflow-hidden"
            style={{ backgroundImage: `url(${imagen || defaultImagen})` }}
          >
            <div className="absolute inset-0 size-full">
              <div className="flex flex-col justify-center items-center size-full">
                <a
                  className={`py-3 px-4 inline-flex items-center gap-x-2 text-sm font-medium rounded-full shadow-md backdrop-blur-sm transition-all ${estiloBoton}`}
                  href="#"
                >
                  <svg
                    className="shrink-0 size-4"
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polygon points="6 3 20 12 6 21 6 3" />
                  </svg>
                  Ver presentación
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}