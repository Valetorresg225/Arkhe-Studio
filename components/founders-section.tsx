import React from 'react';

const FoundersSection = () => {
  const founders = [
    {
      name: "DANIELA GRACIANO",
      role: "DISEÑO GRÁFICO",
      bgColor: "#70000E",
      textColor: "#DCD7D4",
      tagStyle: "border-[#DCD7D4] text-[#DCD7D4]",
      image: "/daniela.svg",
      tags: ["Branding", "Fotografía", "Dirección Creativa"],
      description: "Apasionada por transformar ideas en identidades con carácter. Su enfoque se centra en la narrativa visual, la estética experimental y la construcción de conceptos sólidos."
    },
    {
      name: "EMIR DE LA TORRE",
      role: "COMUNICACIÓN",
      bgColor: "#D2C7B9",
      textColor: "#030303",
      tagStyle: "border-[#030303] text-[#030303]",
      image: "/emir.svg",
      tags: ["Producción Audiovisual", "Dirección Creativa"],
      description: "Especializado en fotografía, video y construcción narrativa. Su enfoque combina estética, ritmo y emoción para crear piezas visuales que cuentan historias con intención."
    }
  ];

  return (
    <section className="bg-black py-24 px-4 md:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-stretch">
          {founders.map((founder, index) => (
            <div 
              key={index} 
              className="group relative flex flex-col overflow-hidden transition-transform duration-300 hover:-translate-y-2 hover:shadow-2xl"
              style={{ backgroundColor: founder.bgColor, color: founder.textColor, borderRadius: '12px' }}
            >
              <div className="w-full aspect-[4/3] overflow-hidden relative">
                <div className="absolute inset-0 mix-blend-multiply opacity-20 z-10 transition-opacity group-hover:opacity-0" style={{ backgroundColor: founder.bgColor }}></div>
                <img 
                  src={founder.image} 
                  alt={founder.name} 
                  className="absolute inset-0 w-[120%] h-[120%] left-[-10%] top-[-10%] object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
              <div className="p-8 md:p-10 flex flex-col flex-grow relative">
                <div className="flex flex-wrap gap-2 mb-6">
                  {founder.tags.map((tag, i) => (
                    <span 
                      key={i} 
                      className={`text-xs font-bold tracking-widest uppercase px-3 py-1 border rounded-full ${founder.tagStyle}`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <h3 className="text-5xl md:text-6xl font-anton leading-[0.9] mb-2 uppercase tracking-tight">
                  {founder.name}
                </h3>
                <p className="text-lg font-bebas tracking-widest opacity-80 mb-6">
                  {founder.role}
                </p>
                <div className="mt-auto pt-6 border-t border-current opacity-80">
                  <p className="font-sans text-sm md:text-base leading-relaxed text-justify">
                    {founder.description}
                  </p>
                </div>
                <div className="absolute top-0 right-0 p-8 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-8 h-8 rounded-full border border-current flex items-center justify-center rotate-45">
                    <span className="text-xl leading-none mb-1">↑</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FoundersSection;
