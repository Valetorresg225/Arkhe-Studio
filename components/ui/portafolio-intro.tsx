import React from 'react';

export default function PortafolioIntro() {
  return (
    <div className="w-full flex flex-col md:flex-row items-center md:items-start gap-8 md:gap-16 mt-12">
      <div className="flex-shrink-0 w-full md:w-1/2 flex justify-center md:justify-start">
        <img
          src="/aurea2.png"
          alt="Aurea Fest 2025"
          className="w-full max-w-[520px] h-auto rounded-xl shadow-lg"
          style={{ display: 'block' }}
        />
      </div>
      <div className="w-full md:w-1/2 flex items-center">
        <p
          className="text-[30px] md:text-[40px] text-catacomb max-w-2xl text-left"
          style={{ fontFamily: 'bebas-neue-pro-expanded, sans-serif', color: '#dcd7d4', fontStretch: 'expanded', lineHeight: '1.1', fontWeight: 400 }}
        >
          En Arkhé desarrollamos branding, fotografía, contenido digital, dirección creativa y todo lo que te puedas imaginar. Acompañamos a marcas, artistas y proyectos emergentes desde la idea hasta la ejecución final, creando piezas con intención, coherencia y personalidad.
        </p>
      </div>
    </div>
  );
}
