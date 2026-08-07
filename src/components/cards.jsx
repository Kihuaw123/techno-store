export default function Cards() {
  return (
    <div className="max-w-xl bg-slate-800 border border-slate-700 rounded-lg shadow-md p-6 text-white">
      <div className="flex justify-between items-center text-xs text-slate-400 mb-2">
        <span>Novedades</span>
        <span className="bg-blue-600 text-white px-2 py-0.5 rounded">Catálogo</span>
      </div>
      
      <h3 className="text-xl font-bold text-white mb-2">
        Equipos de alto rendimiento y gadgets tecnológicos
      </h3>
      
      <p className="text-slate-300 text-sm mb-4">
        Explora nuestro catálogo de laptops, dispositivos periféricos y componentes informáticos seleccionados para garantizar máxima velocidad, potencia y durabilidad.
      </p>

      <a href="#" className="text-blue-400 hover:underline text-sm font-medium">
        Ver catálogo completo &rarr;
      </a>
    </div>
  );
}





