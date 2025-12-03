import React from 'react';
import ThreeDButton from '../three-d-button';

interface Proyecto {
  titulo: string;
  subtitulo: string;
  imagen: string;
  categorias: string[];
}

export default function PortafolioProyectoCard({ proyecto }: { proyecto: Proyecto }) {
  return (
    <div className="bg-black rounded-xl shadow-lg p-6 flex flex-col items-start w-full max-w-md mb-12">
      <img src={proyecto.imagen} alt={proyecto.titulo} className="w-full h-auto rounded-lg mb-6" />
      <h3 className="text-catacomb text-3xl font-bold mb-2" style={{ color: '#dcd7d4', fontFamily: 'bebas-neue-pro, sans-serif' }}>{proyecto.titulo}</h3>
      <p className="text-catacomb text-xl mb-4" style={{ color: '#dcd7d4', fontFamily: 'bebas-neue-pro-expanded, sans-serif' }}>{proyecto.subtitulo}</p>
      <div className="flex flex-wrap gap-2 mt-auto">
        {proyecto.categorias.map((cat) => (
          <ThreeDButton key={cat} text={cat} style={{ minWidth: 120, fontSize: 16, marginBottom: 4 }} />
        ))}
      </div>
    </div>
  );
}
