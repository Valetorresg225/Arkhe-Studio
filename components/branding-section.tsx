import ThreeDButton from "./three-d-button"

export default function BrandingSection() {
  return (
    <section className="relative bg-armor-wash py-20 md:py-32 px-4 md:px-16 lg:px-24">
      <div className="max-w-[1920px] mx-auto grid md:grid-cols-2 gap-12 md:gap-20 items-center">
        {/* Left: Text */}
        <div className="space-y-8">
          <p
            className="text-catacomb max-w-lg text-[30px] md:text-[30px] lg:text-[30px] xl:text-[30px]"
            style={{ fontFamily: 'bebas-neue-pro-expanded, sans-serif', color: '#dcd7d4', fontStretch: 'expanded' }}
          >
            Redefinimos marcas, experiencias y mundos visuales que
          </p>
          <h2
            className="text-catacomb text-7xl md:text-9xl lg:text-[10rem] leading-none tracking-tight"
            style={{ color: '#a52b2a' }}
          >
            NO SE OLVIDAN
          </h2>
          <p
            className="text-catacomb max-w-lg text-[30px] md:text-[30px] lg:text-[30px] xl:text-[30px]"
            style={{ fontFamily: 'bebas-neue-pro-expanded, sans-serif', color: '#dcd7d4', fontStretch: 'expanded' }}
          >
            Creemos en el poder del concepto, la estética y lo experimental
          </p>
          <ThreeDButton text="CONTÁCTANOS" />
        </div>

        {/* Right: Business Cards */}
        <div className="relative h-[400px] md:h-[700px]">
          <img
            src="/aurea.svg"
            alt="Business Cards"
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
          />
        </div>
      </div>

    </section>
  )
}
