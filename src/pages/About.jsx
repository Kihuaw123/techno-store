import Hero from "../components/HeroComponent";
import Cards from "../components/Cards";

export default function About() {
  return (
    <div>
      <Hero 
        titulo="Sobre Techno Store"
        subtitulo="Conoce más sobre nuestra trayectoria y nuestro compromiso con la innovación."
        imagen="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1200&auto=format&fit=crop"
        colorBoton="bg-emerald-600 hover:bg-emerald-700 text-white"
      />

     
      <div className="flex justify-center my-10 px-4">
        <Cards />
      </div>
    </div>
  );
}