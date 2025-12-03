export default function ManifestoSection() {
  return (
    <section className="relative bg-armor-wash py-20 md:py-32 px-4 md:px-16 lg:px-24">
      <div className="max-w-[1920px] mx-auto grid md:grid-cols-2 gap-12 md:gap-20 items-center">
        {/* Left: Text */}
        <div className="space-y-6">
          <h2 className="text-catacomb text-[30px] md:text-[40px] lg:text-[40px]" style={{ fontFamily: 'bebas-neue-pro-expanded, sans-serif', color: '#dcd7d4', fontStretch: 'expanded' }}>Creemos en</h2>
          <div className="space-y-2">
            <p className="text-catacomb text-5xl md:text-7xl lg:text-8xl leading-none tracking-tight" style={{ color: '#a52b2a' }}>EL RUIDO.</p>
            <p className="text-catacomb text-5xl md:text-7xl lg:text-8xl leading-none tracking-tight" style={{ color: '#dfcbb3' }}>EL CAOS.</p>
            <p className="text-catacomb text-5xl md:text-7xl lg:text-8xl leading-none tracking-tight" style={{ color: '#a52b2a' }}>LA BELLEZA.</p>
          </div>
          <p className="text-catacomb text-[30px] md:text-[40px] lg:text-[40px]" style={{ fontFamily: 'bebas-neue-pro-expanded, sans-serif', color: '#dcd7d4', fontStretch: 'expanded' }}>
            que nace de romper las reglas
          </p>
        </div>

        {/* Right: Floating Images */}
        <div className="relative h-[400px] md:h-[600px]">
          <img
            src="/tarjetas-go-prink-mockup.jpg"
            alt="Product 1"
            className="absolute top-1/2 right-0 -translate-y-1/2 w-[110vw] md:w-[65vw] h-auto max-h-[98vh] rotate-12 hover:scale-110 transition-transform duration-300"
          />
        </div>
      </div>
    </section>
  )
}

