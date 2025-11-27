
export default function ImpactSection() {
  // DATOS DE LAS 4 TARJETAS
  const projects = [
    {
      id: 1,
      title: "LOSTLY",
      category: "Branding / Webflow",
      color: "#1a1a1a", 
      textColor: "#DCD7D4",
      image: "https://images.unsplash.com/photo-1481437156560-3205f6a55735?q=80&w=2990&auto=format&fit=crop"
    },
    {
      id: 2,
      title: "BELAROSA",
      category: "Strategy / Identity",
      color: "#70000E", 
      textColor: "#ffffff",
      image: "https://images.unsplash.com/photo-1515378960530-7c0da6231fb1?q=80&w=2940&auto=format&fit=crop"
    },
    {
      id: 3,
      title: "VITALITY",
      category: "Packaging Design",
      color: "#D2C7B9", 
      textColor: "#030303",
      image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=2787&auto=format&fit=crop"
    },
    {
      id: 4,
      title: "TAVOLAGO",
      category: "Digital Experience",
      color: "#A63830", 
      textColor: "#ffffff",
      image: "https://images.unsplash.com/photo-1558655146-d09347e92766?q=80&w=2864&auto=format&fit=crop"
    }
  ];

  return (
    <section id="proyectos" className="bg-black relative">
      {/* Bloque superior: disco de vinyl y texto motivacional */}
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-center gap-12 py-20 px-4 md:px-0 lg:px-0">
          {/* Disco de vinyl y texto motivacional con layout igual a la sección anterior */}
          <div className="container mx-auto px-6 py-20">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              {/* Columna Izquierda: Vinilo */}
              <div className="w-full flex items-center justify-start">
                <img
                  src="/vinyl-charlixcx.png"
                  alt="Vinyl Record"
                  className="w-full max-w-[600px] h-auto object-cover object-left"
                  style={{objectPosition: 'left'}}
                />
              </div>
              {/* Columna Derecha: Texto alineado a la izquierda */}
              <div className="flex flex-col items-start justify-center w-full">
                <p
                  className="mb-4"
                  style={{ fontFamily: 'Bebas Neue Expanded, sans-serif', fontSize: '40px', color: '#dcd7d4', fontStretch: 'expanded' }}
                >
                  Creamos proyectos que
                </p>
                <div className="mb-6">
                  <p className="text-6xl md:text-7xl lg:text-8xl font-anton leading-none tracking-tight" style={{ color: '#a52b2a' }}>GRITAN.</p>
                  <p className="text-6xl md:text-7xl lg:text-8xl font-anton leading-none tracking-tight" style={{ color: '#dfcbb3' }}>PROVOCAN.</p>
                  <p className="text-6xl md:text-7xl lg:text-8xl font-anton leading-none tracking-tight" style={{ color: '#a52b2a' }}>PERMANECEN.</p>
                </div>
                {/* Botón Conócenos */}
                <button
                  className="mt-4 flex items-center justify-center border-none bg-transparent p-0 relative"
                  style={{ height: 60 }}
                >
                  <img
                    src="/boton.png"
                    alt="Botón Conócenos"
                    style={{ height: 60, width: 'auto', display: 'block', objectFit: 'contain' }}
                  />
                  <span
                    className="absolute left-1/2 top-1/2"
                    style={{
                      transform: 'translate(-50%, -50%)',
                      fontFamily: 'Bebas Neue, sans-serif',
                      fontSize: 24,
                      color: '#a52b2a',
                      textTransform: 'uppercase',
                      fontWeight: 700,
                      letterSpacing: '1px',
                      pointerEvents: 'none',
                      textShadow: '0 1px 6px #fff, 0 1px 2px #888',
                    }}
                  >
                    Conócenos
                  </span>
                </button>
              </div>
            </div>
          </div>
      </div>

      {/* Título de la sección Sticky Cards */}
      <div className="container mx-auto px-4 py-20 text-center">
        <p className="text-[#DCD7D4] mb-2 tracking-widest">NUESTRO TRABAJO</p>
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
                >
                  VER CASO {/* <ArrowRight size={20} /> */}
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
