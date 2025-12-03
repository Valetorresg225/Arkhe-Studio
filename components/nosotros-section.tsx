import FoundersSection from './founders-section';
import ThreeDButton from './three-d-button';
import React from 'react';
import InfiniteGallery from './infinite-gallery';
import Footer from './footer';

export default function NosotrosSection() {
  return (
    <>
      <section className="py-16 px-4 md:px-16 lg:px-24 mt-8 md:mt-12">
        <h1 className="text-4xl md:text-5xl font-bold mb-8 text-[70px] md:text-[165px]" style={{ color: '#a52b2a', fontFamily: 'bebas-neue-pro, sans-serif', fontWeight: 'bold' }}>
          NOSOTROS
        </h1>
        <InfiniteGallery />
        <div className="mt-16">
          <p className="text-catacomb text-[30px] md:text-[40px] lg:text-[40px]" style={{ fontFamily: 'bebas-neue-pro-expanded, sans-serif', color: '#dcd7d4', fontStretch: 'expanded' }}>
            En Arkhé creemos que el<br />
            <span className="text-[30px] md:text-[40px] lg:text-[40px]" style={{ fontWeight: 700, color: '#dcd7d4' }}>diseño no es decoración:</span><br />
            Somos una creativa<br />
            que combina
          </p>
        </div>
        <div className="w-full mt-12 flex justify-center">
          <img src="/textos.svg" alt="Composición de palabras" className="w-full max-w-[1920px] px-4 md:px-16 lg:px-24 h-auto animate-zoom-in-out" style={{ display: 'block' }} />
        </div>
        <div className="w-full mt-16 flex flex-col md:flex-row items-center md:items-start gap-8 md:gap-16 px-4 md:px-16 lg:px-24">
          <div className="flex-shrink-0 w-full md:w-1/2 flex justify-start md:ml-8">
            <img src="/dados.png" alt="Dados" className="w-[420px] md:w-[520px] h-auto max-w-full transition-transform duration-500 hover:scale-105 hover:shadow-2xl" style={{ display: 'block' }} />
          </div>
          <div className="w-full md:w-1/2 flex items-center">
            <p className="text-catacomb text-[30px] md:text-[40px] lg:text-[40px] max-w-2xl text-left" style={{ fontFamily: 'bebas-neue-pro-expanded, sans-serif', color: '#dcd7d4', fontStretch: 'expanded', lineHeight: '1.1', fontWeight: 400 }}>
              construir <br />
              soluciones auténticas.<br />
              Marcas que <br />
              impactan, evolucionan y conectan.
            </p>
          </div>
        </div>
      </section>
      <h2 className="text-4xl md:text-5xl font-bold mt-20 mb-2 text-center text-[65px] md:text-[120px]" style={{ color: '#a52b2a', fontFamily: 'bebas-neue-pro, sans-serif', fontWeight: 'bold' }}>
        FUNDADORES
      </h2>
      <FoundersSection />
      <section className="w-full bg-black py-16 px-4 md:px-16 lg:px-24 mt-8">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-catacomb text-[30px] md:text-[40px] lg:text-[40px]" style={{ fontFamily: 'bebas-neue-pro-expanded, sans-serif', color: '#dcd7d4', fontStretch: 'expanded' }}>
            No seguimos tendencias:
          </h2>
          <p className="text-catacomb text-5xl md:text-7xl lg:text-8xl leading-none tracking-tight mb-8 text-[65px] md:text-[120px]" style={{ color: '#a52b2a', fontFamily: 'bebas-neue-pro, sans-serif', fontWeight: 700 }}>
            LAS REINTERPRETAMOS
          </p>
          <div className="w-full flex justify-start">
            <img src="/nuup.jpg" alt="Ejemplo Nuup" className="w-full max-w-[1920px] h-auto rounded-xl shadow-lg transition-transform duration-500 hover:scale-105 hover:shadow-2xl" style={{ display: 'block' }} />
          </div>
        </div>
      </section>
      <section className="w-full bg-black py-16 px-4 md:px-16 lg:px-24 mt-8">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-catacomb text-5xl md:text-7xl font-bold mb-6 text-[65px] md:text-[120px]" style={{ color: '#a52b2a', fontFamily: 'bebas-neue-pro, sans-serif', fontWeight: 700 }}>
            SERVICIOS
          </h2>
          <p className="text-catacomb text-xl md:text-2xl mb-8 text-[30px] md:text-[55px]" style={{ color: '#fff', fontFamily: 'bebas-neue-pro-expanded, sans-serif', fontWeight: 800, fontStretch: 'expanded' }}>
            BRANDING | FOTOGRAFÍA | PRODUCCIÓN AUDIOVISUAL | DISEÑO WEB | DISEÑO DE REDES SOCIALES | DISEÑO EDITORIAL | DISEÑO DE MERCHANDISING GRÁFICO | DIRECCIÓN CREATIVA
          </p>
          <div className="flex flex-col md:flex-row items-start gap-8 md:gap-16">
            <ThreeDButton text="CONTÁCTANOS" />
            <img src="/pantone.png" alt="Pantone 199" className="w-[320px] md:w-[400px] h-auto rounded-xl shadow-lg transition-transform duration-500 hover:scale-105 hover:shadow-2xl ml-auto" style={{ display: 'block' }} />
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}