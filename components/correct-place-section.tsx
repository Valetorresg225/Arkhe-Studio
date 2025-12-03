import * as React from "react";
export default function CorrectPlaceSection() {
  return (
    <section className="relative bg-armor-wash py-20 md:py-32 px-4 md:px-16 lg:px-24">
      <div className="max-w-[1920px] mx-auto flex flex-col md:flex-row items-center justify-between gap-12">
        {/* Left: Text */}
        <div className="space-y-4 md:space-y-6">
          <p
            className="text-catacomb text-[30px] md:text-[40px] lg:text-[40px]"
            style={{ fontFamily: 'bebas-neue-pro-expanded, sans-serif', color: '#dcd7d4', fontStretch: 'expanded', maxWidth: '600px' }}
          >
            Si tu proyecto merece algo diferente
          </p>
          <p
            className="text-catacomb text-[30px] md:text-[40px] lg:text-[40px]"
            style={{ fontFamily: 'bebas-neue-pro-expanded, sans-serif', color: '#dcd7d4', fontStretch: 'expanded', maxWidth: '600px' }}
          >
            acabas de llegar al
          </p>
          <h2
            className="text-catacomb text-7xl md:text-9xl lg:text-[10rem] leading-none tracking-tight"
            style={{ color: '#a52b2a' }}
          >
            LUGAR CORRECTO
          </h2>
        </div>

        {/* Right: Sello Image */}
        <div className="relative flex items-center justify-center">
          <img
            src="/sello.png"
            alt="Sello Arkhe"
            className="w-[350px] h-[350px] md:w-[500px] md:h-[500px] object-contain"
          />
        </div>
      </div>
    </section>
  )
}
