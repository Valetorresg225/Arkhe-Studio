"use client"
import ThreeDButton from "./three-d-button"
import ThreeDButtonConocenos from "./three-d-button-conocenos";

export default function ImpactSection() {
 

  return (
    <section id="proyectos" className="relative bg-black py-20 md:py-32 px-4 md:px-16 lg:px-24">
      <div className="max-w-[1920px] mx-auto grid md:grid-cols-2 gap-12 md:gap-50 items-center">
        {/* Columna Izquierda: Vinilo */}
        <div className="w-full flex items-center justify-start">
          <img src="/vinyl-charlixcx.png" alt="Vinyl Record" className="h-[520px] w-[700px] object-right object-cover" />
        </div>
        {/* Columna Derecha: Texto alineado a la izquierda */}
        <div className="flex flex-col items-start justify-center w-full">
          <p
            className="mb-4 text-[30px] md:text-[40px] lg:text-[40px]"
            style={{ fontFamily: 'bebas-neue-pro-expanded, sans-serif', color: '#dcd7d4', fontStretch: 'expanded' }}
          >
            Creamos proyectos que
          </p>
          <div className="mb-6">
            <p className="text-6xl md:text-7xl lg:text-8xl font-anton leading-none tracking-tight" style={{ color: '#a52b2a' }}>GRITAN.</p>
            <p className="text-6xl md:text-7xl lg:text-8xl font-anton leading-none tracking-tight" style={{ color: '#dfcbb3' }}>PROVOCAN.</p>
            <p className="text-6xl md:text-7xl lg:text-8xl font-anton leading-none tracking-tight" style={{ color: '#a52b2a' }}>PERMANECEN.</p>
          </div>
          {/* Botón Conócenos */}
                    <ThreeDButtonConocenos />
        </div>
      </div>

      {/* Título de la sección Sticky Cards */}
      <div className="container mx-auto px-4 py-20 text-center">
        <h2 className="text-6xl text-white font-anton">PROYECTOS DESTACADOS</h2>
      </div>

      {/* Sticky Cards */}
      <div className="w-full px-4 md:px-0 pb-32">
        {projects.map((project, index) => (
          <div 
            key={project.id} 
            className="sticky top-0 h-screen flex items-center justify-center"
            style={{ zIndex: index + 10 }} 
          >
            <div 
              className="relative w-full max-w-6xl h-[75vh] rounded-3xl overflow-hidden shadow-2xl border border-white/10 flex flex-col md:flex-row group transition-transform duration-500"
              style={{ 
                backgroundColor: project.color,
                marginTop: `${index * 40}px`,
                boxShadow: '0px -10px 40px rgba(0,0,0,0.5)'
              }}
            >
              {/* Texto de la tarjeta */}
              <div className="w-full md:w-1/2 p-8 md:p-16 flex flex-col justify-center relative z-10">
                <div className="mb-6 opacity-80" style={{ color: project.textColor }}>
                  <span className="border border-current px-3 py-1 text-sm tracking-widest uppercase rounded-full">
                    {project.category}
                  </span>
                </div>
                <h3 
                  className="text-6xl md:text-8xl font-anton leading-none mb-6 group-hover:scale-105 transition-transform duration-500 origin-left"
                  style={{ color: project.textColor }}
                >
                  {project.title}
                </h3>
                <button 
                  className="self-start px-6 py-3 border-2 text-xl font-bold flex items-center gap-3 transition-colors hover:bg-white hover:text-black hover:border-white mt-auto md:mt-0"
                  style={{ borderColor: project.textColor, color: project.textColor }}
                  onClick={() => window.location.href = '/portafolio'}
                >
                  VER MÁS {/* <ArrowRight size={20} /> */}
                </button>
              </div>

              {/* Imagen de la tarjeta */}
              <div className="w-full md:w-1/2 h-full overflow-hidden relative">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
 // DATOS DE LAS 4 TARJETAS
  const projects = [
    {
      id: 1,
      title: "GO PRINK",
      category: "Branding / Redes Sociales",
      color: "#1a1a1a", 
      textColor: "#DCD7D4",
      image: "/go-prink.jpg"
    },
    {
      id: 2,
      title: "ZEK BAR",
      category: "Fotografía / Redes Sociales",
      color: "#70000E", 
      textColor: "#ffffff",
      image: "/zek.jpg"
    },
    {
      id: 3,
      title: "GRUPO FORTEX",
      category: "Branding / Diseño Web",
      color: "#1a1a1a", 
      textColor: "#ffffff",
      image: "/fortex.jpg"
    },
    {
      id: 4,
       title: "NUUP",
      category: "Diseño Editorial / Redes Sociales",
      color: "#D2C7B9", 
      textColor: "#030303",
      image: "/nuup.jpg"
    }
  ];