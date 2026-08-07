import Hero from "../components/HeroComponent";
import Cards from "../components/Cards";

export default function Home() {
  return (
    <div>
      <Hero 
        titulo="Lo mejor de la tecnología en Techno Store"
        subtitulo="Tu tienda de tecnología de confianza"
        imagen="https://media.licdn.com/dms/image/v2/D4E12AQGmSOBfKTr2ww/article-cover_image-shrink_600_2000/article-cover_image-shrink_600_2000/0/1654526700570?e=2147483647&v=beta&t=bwLugAnwInmIXapPGcfG-0biYDwdRC2Me51tQ7Lqc6c"
        colorBoton="bg-blue-600 hover:bg-blue-700 text-white"
      />

      
      <div className="flex justify-center my-10 px-4">
        <Cards />
      </div>
    </div>
  );
}