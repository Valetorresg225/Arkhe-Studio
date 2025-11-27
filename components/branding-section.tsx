import ThreeDButton from "./three-d-button"

export default function BrandingSection() {
  return (
    <section className="relative bg-armor-wash py-20 md:py-32 px-4 md:px-16 lg:px-24">
      <div className="max-w-[1920px] mx-auto grid md:grid-cols-2 gap-12 md:gap-20 items-center">
        {/* Left: Text */}
        <div className="space-y-8">
          <p className="text-catacomb font-mono text-lg md:text-xl leading-relaxed max-w-lg">
            Redefinimos marcas, experiencias
            <br />
            visuales y sensoriales que
          </p>
          <h2 className="text-dark-ruby text-5xl md:text-7xl lg:text-8xl leading-none tracking-tight">NO SE OLVIDAN</h2>
          <p className="text-catacomb font-mono text-lg md:text-xl leading-relaxed max-w-lg">
            Creamos en el poder del concepto,
            <br />
            el artificio y la experiencia.
          </p>
          <ThreeDButton />
        </div>

        {/* Right: Business Cards */}
        <div className="relative h-[400px] md:h-[600px]">
          <img
            src="/pink-and-purple-spiral-logo-business-cards-editori.jpg"
            alt="Business Cards"
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
          />
        </div>
      </div>

      {/* Secondary Image Row */}
      <div className="mt-12 md:mt-20">
        <img src="/pink-red-gradient-business-cards-branding-material.jpg" alt="Branding Materials" className="w-full h-48 md:h-80 object-cover" />
      </div>
    </section>
  )
}
