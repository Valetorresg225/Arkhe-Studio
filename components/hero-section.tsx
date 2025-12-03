export default function HeroSection() {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img src="/hero.jpg" alt="Hero" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-armor-wash/30" />
      </div>

      {/* Hero Text */}
      <div className="relative h-full px-4 md:px-16 lg:px-24 flex flex-col md:flex-row justify-between items-center md:items-center">
        {/* Mobile layout: SOMOS at top (150px), STUDIO at bottom (200px), both centered */}
        <h1 className="text-catacomb text-[15vw] md:text-[12vw] lg:text-[10vw] leading-none tracking-tighter w-full text-center md:text-left absolute top-[150px] md:static">
          SOMOS
        </h1>
        <h1 className="text-catacomb text-[15vw] md:text-[12vw] lg:text-[10vw] leading-none tracking-tighter w-full text-center md:text-right absolute bottom-[200px] md:static">
          STUDIO
        </h1>
      </div>
    </section>
  )
}
