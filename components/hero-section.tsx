export default function HeroSection() {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img src="/hero.jpg" alt="Hero" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-armor-wash/30" />
      </div>

      {/* Hero Text */}
      <div className="relative h-full flex items-center justify-between px-4 md:px-16 lg:px-24">
        <h1 className="text-catacomb text-[15vw] md:text-[12vw] lg:text-[10vw] leading-none tracking-tighter">SOMOS</h1>
        <h1 className="text-catacomb text-[15vw] md:text-[12vw] lg:text-[10vw] leading-none tracking-tighter">STUDIO</h1>
      </div>
    </section>
  )
}
