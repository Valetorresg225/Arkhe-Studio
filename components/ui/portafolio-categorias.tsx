import React, { useState } from 'react';

// Define el tipo Proyecto
interface Proyecto {
  titulo: string;
  subtitulo: string;
  imagenes: string[];
  bgColor: string;
  textColor: string;
  tagStyle: string;
  categorias: string[];
  descripcion: string;
}

const categorias = [
  'Branding',
  'Fotografía',
  'Dirección Creativa',
  'Diseño de Redes Sociales',
  'Packaging',
  'Merchandising Gráfico',
  'Diseño Web',
  'Producción Audiovisual',
  'Diseño Editorial',
];

const proyectos: Proyecto[] = [
  {
    titulo: 'GO PRINK',
    subtitulo: 'Todo en Publicidad',
    imagenes: ['/goprink1.svg', '/goprink2.svg', '/goprink3.svg'],
    bgColor: '#70000E',
    textColor: '#DCD7D4',
    tagStyle: 'border-[#DCD7D4] text-[#DCD7D4]',
    categorias: ['Branding', 'Fotografía', 'Diseño de Redes Sociales'],
    descripcion: 'Soluciones integrales en publicidad, diseño y comunicación visual para marcas que buscan destacar.'
  },
  {
    titulo: 'NUUP',
    subtitulo: 'Coffee Sweet Coffee',
    imagenes: ['/nuup1.svg', '/nuup2.svg', '/nuup3.svg'],
    bgColor: '#D2C7B9',
    textColor: '#030303',
    tagStyle: 'border-[#030303] text-[#030303]',
    categorias: ['Diseño de Redes Sociales', 'Diseño Editorial'],
    descripcion: 'Branding y comunicación para cafetería, con enfoque en diseño editorial y redes sociales.'
  },
  {
    titulo: 'HAKO-RIN',
    subtitulo: 'La belleza de lo simple',
    imagenes: ['/hako-rin1.svg', '/hako-rin2.svg', '/hako-rin3.svg'],
    bgColor: '#C2A77B',
    textColor: '#030303',
    tagStyle: 'border-[#030303] text-[#030303]',
    categorias: ['Branding', 'Packaging', 'Dirección Creativa'],
    descripcion: 'Identidad y packaging para restaurante japonés, resaltando la simplicidad y elegancia.'
  },
  {
    titulo: 'TRACK 10 - X',
    subtitulo: 'I’m sorry | ****** up',
    imagenes: ['/vinyl1.svg', '/vinyl2.svg', '/vinyl3.svg'],
    bgColor: '#1f1f1f',
    textColor: '#DCD7D4',
    tagStyle: 'border-[#DCD7D4] text-[#DCD7D4]',
    categorias: ['Merchandising Gráfico', 'Dirección Creativa'],
    descripcion: 'Diseño de arte y merchandising para lanzamiento musical, con enfoque experimental.'
  },
  {
    titulo: 'ZEK BAR',
    subtitulo: 'Drink up',
    imagenes: ['/zek1.svg', '/zek2.svg', '/zek3.svg'],
    bgColor: '#70000E',
    textColor: '#DCD7D4',
    tagStyle: 'border-[#DCD7D4] text-[#DCD7D4]',
    categorias: ['Diseño de Redes Sociales', 'Diseño Editorial'],
    descripcion: 'Diseño de comunicación visual y editorial para bar, con campañas temáticas.'
  },
  {
    titulo: 'GRUPO FORTEX',
    subtitulo: 'Innovación y Precisión',
    imagenes: ['/fortex1.svg', '/fortex2.svg', '/fortex3.svg'],
    bgColor: '#22292F',
    textColor: '#DCD7D4',
    tagStyle: 'border-[#DCD7D4] text-[#DCD7D4]',
    categorias: ['Branding', 'Fotografía', 'Diseño de Redes Sociales'],
    descripcion: 'Identidad corporativa y comunicación visual para empresa de servicios.'
  },
  {
    titulo: 'DEJANDO HUELLAS',
    subtitulo: 'Ayudando a nuestros peludos',
    imagenes: ['/dejando-huellas1.svg', '/dejando-huellas2.svg', '/dejando-huellas3.svg'],
    bgColor: '#7B5BAA',
    textColor: '#DCD7D4',
    tagStyle: 'border-[#DCD7D4] text-[#DCD7D4]',
    categorias: ['Branding', 'Fotografía', 'Diseño de Redes Sociales'],
    descripcion: 'Campaña de comunicación y branding para asociación animalista.'
  },
  {
    titulo: 'DAZED',
    subtitulo: 'El arte de la subversión.',
    imagenes: ['/moda1.svg', '/moda2.svg', '/moda3.svg'],
    bgColor: '#22292F',
    textColor: '#DCD7D4',
    tagStyle: 'border-[#DCD7D4] text-[#DCD7D4]',
    categorias: ['Fotografía', 'Diseño Editorial', 'Dirección Creativa'],
    descripcion: 'Editorial y fotografía para proyecto de moda.'
  }
];

function ProyectoCard({ proyecto }: { proyecto: Proyecto }) {
  const [imgIdx, setImgIdx] = useState(0);
  const total = proyecto.imagenes.length;
  return (
    <div 
      className="group relative flex flex-col overflow-hidden transition-transform duration-300 hover:-translate-y-2 hover:shadow-2xl"
      style={{ backgroundColor: proyecto.bgColor, color: proyecto.textColor, borderRadius: '12px' }}
    >
      <div className="w-full aspect-[4/3] overflow-hidden relative flex items-center justify-center">
        <div className="absolute inset-0 mix-blend-multiply opacity-20 z-10 transition-opacity group-hover:opacity-0" style={{ backgroundColor: proyecto.bgColor }}></div>
        <img 
          src={proyecto.imagenes[imgIdx]} 
          alt={proyecto.titulo} 
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105" />
        {total > 1 && (
          <>
            <button
              className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/60 text-white rounded-full w-8 h-8 flex items-center justify-center z-20"
              onClick={() => setImgIdx((imgIdx - 1 + total) % total)}
              aria-label="Anterior"
            >&#8592;</button>
            <button
              className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/60 text-white rounded-full w-8 h-8 flex items-center justify-center z-20"
              onClick={() => setImgIdx((imgIdx + 1) % total)}
              aria-label="Siguiente"
            >&#8594;</button>
          </>
        )}
      </div>
      <div className="p-8 md:p-10 flex flex-col flex-grow relative">
        <div className="flex flex-wrap gap-2 mb-6">
          {proyecto.categorias.map((cat: string, i: number) => (
            <span 
              key={i} 
              className={`text-xs font-bold tracking-widest uppercase px-3 py-1 border rounded-full ${proyecto.tagStyle}`}
            >
              {cat}
            </span>
          ))}
        </div>
        <h3 className="text-5xl md:text-6xl font-anton leading-[0.9] mb-2 uppercase tracking-tight">
          {proyecto.titulo}
        </h3>
        <p className="text-lg font-bebas tracking-widest opacity-80 mb-6">
          {proyecto.subtitulo}
        </p>
        <div className="mt-auto pt-6 border-t border-current opacity-80">
          <p className="font-sans text-sm md:text-base leading-relaxed text-justify">
            {proyecto.descripcion}
          </p>
        </div>
        <div className="absolute top-0 right-0 p-8 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="w-8 h-8 rounded-full border border-current flex items-center justify-center rotate-45">
            <span className="text-xl leading-none mb-1">↑</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function PortafolioCategoriasProyectos() {
  const [categoria, setCategoria] = useState('');
  const proyectosFiltrados = categoria ? proyectos.filter(p => p.categorias.includes(categoria)) : proyectos;

  return (
    <div className="mb-12 mt-32">
      <h2 className="text-catacomb text-[65px] md:text-[120px] font-bold mb-6" style={{ color: '#a52b2a', fontFamily: 'bebas-neue-pro, sans-serif', fontWeight: 700 }}>
        CATEGORÍAS
      </h2>
      <div className="flex flex-wrap gap-4 justify-start mb-12">
        {categorias.map((cat) => {
          const customWidth = [
            'Dirección Creativa',
            'Diseño de Redes Sociales',
            'Merchandising Gráfico',
            'Producción Audiovisual',
          ].includes(cat)
            ? Math.max(180, cat.length * 14)
            : Math.max(180, cat.length * 18);
          return (
            <button
              key={cat}
              className={`relative group p-0 border-none bg-transparent flex items-center justify-center`}
              style={{ height: 60, minWidth: customWidth, fontSize: 22, marginBottom: 8 }}
              onClick={() => setCategoria(cat)}
            >
              <img
                src="/boton.png"
                alt={cat}
                className="transition-transform duration-200 group-hover:scale-105 active:scale-95"
                style={{ height: 60, width: '100%', minWidth: customWidth, maxWidth: '100%', objectFit: 'fill', display: 'block' }}
              />
              <span
                className="absolute left-1/2 top-1/2 pointer-events-none"
                style={{
                  transform: 'translate(-50%, -60%)',
                  fontFamily: 'Bebas Neue, sans-serif',
                  fontSize: 22,
                  color: '#a52b2a',
                  textTransform: 'uppercase',
                  fontWeight: 700,
                  letterSpacing: '1px',
                  textShadow: '0 1px 6px #fff, 0 1px 2px #888',
                  whiteSpace: 'nowrap',
                }}
              >
                {cat}
              </span>
            </button>
          );
        })}
      </div>
      <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-stretch">
        {proyectosFiltrados.map((proyecto, index) => (
          <ProyectoCard key={index} proyecto={proyecto} />
        ))}
      </div>
      <div className="w-full flex flex-col md:flex-row items-center md:items-start gap-8 md:gap-16 mt-20">
        <div className="w-full md:w-1/2 flex flex-col items-start justify-center">
          <p className="text-catacomb max-w-2xl text-left mb-6 text-[30px] md:text-[40px]" style={{ fontFamily: 'bebas-neue-pro-expanded, sans-serif', color: '#dcd7d4', fontStretch: 'expanded', lineHeight: '1.1', fontWeight: 400 }}>
            Diseñamos marcas, experiencias<br />
            y mundos visuales que <br />
            <span style={{ color: '#a52b2a', fontWeight: 700, fontSize: '80px', fontFamily: 'bebas-neue-pro, sans-serif', textTransform: 'uppercase', letterSpacing: '2px' }}>NO SE OLVIDAN</span><br />
            Creemos en el poder del concepto,<br />
            la estética y lo experimental.
          </p>
          <div style={{ width: 'fit-content' }}>
            <button
              className="relative group mt-8 mb-8 md:mb-0 p-0 border-none bg-transparent flex items-center justify-center h-[50px] md:h-[80px]"
              style={{}}
              onClick={() => window.location.href = '/contacto'}
            >
              <img
                src="/boton.png"
                alt="Botón Contáctanos"
                className="transition-transform duration-200 group-hover:scale-105 active:scale-95 h-[50px] md:h-[80px]"
                style={{ width: 'auto', display: 'block', objectFit: 'contain' }}
              />
              <span
                className="absolute left-1/2 top-1/2 pointer-events-none text-[20px] md:text-[30px]"
                style={{
                  transform: 'translate(-50%, -60%)',
                  fontFamily: 'Bebas Neue, sans-serif',
                  color: '#a52b2a',
                  textTransform: 'uppercase',
                  fontWeight: 700,
                  letterSpacing: '1px',
                  textShadow: '0 1px 6px #fff, 0 1px 2px #888',
                }}
              >
                Contáctanos
              </span>
            </button>
          </div>
        </div>
        <div className="w-full md:w-1/2 flex justify-center md:justify-end">
          <img
            src="/boca.png"
            alt="Boca"
            className="w-full max-w-[420px] h-auto"
            style={{ display: 'block' }}
          />
        </div>
      </div>
    </div>
  );
}
