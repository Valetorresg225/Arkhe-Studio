"use client";
import Navbar from '../../components/navbar';
import PortafolioIntro from '../../components/ui/portafolio-intro';
import PortafolioCategoriasProyectos from '../../components/ui/portafolio-categorias';
import Footer from '../../components/footer';

export default function PortafolioPage() {
  return (
    <>
      <Navbar />
      <main className="py-16 px-4 md:px-16 lg:px-24 mt-8 md:mt-12 overflow-x-hidden">
        <h1
          className="text-4xl md:text-5xl font-bold mb-8 text-[70px] md:text-[165px] text-left"
          style={{ color: '#a52b2a', fontFamily: 'bebas-neue-pro, sans-serif', fontWeight: 'bold' }}
        >
          PORTAFOLIO
        </h1>
        <PortafolioIntro />
        <PortafolioCategoriasProyectos />
      </main>
      <Footer />
    </>
  );
}
