import * as React from "react";
export default function CorrectPlaceSection() {
  return (
    <section className="relative bg-armor-wash py-20 md:py-32 px-4 md:px-16 lg:px-24">
      <div className="max-w-[1920px] mx-auto flex flex-col md:flex-row items-center justify-between gap-12">
        {/* Left: Text */}
        <div className="space-y-4 md:space-y-6">
          <p className="text-catacomb font-mono text-lg md:text-xl leading-relaxed max-w-md">
            Si tu proyecto merece algo
            <br />
            diferente, acabas de llegar al
          </p>
          <h2 className="text-dark-ruby text-5xl md:text-7xl lg:text-8xl leading-none tracking-tight">
            LUGAR CORRECTO
          </h2>
        </div>

        {/* Right: Badge */}
        <div className="relative">
          <div className="w-48 h-48 md:w-64 md:h-64 rounded-full bg-dark-ruby flex items-center justify-center border-4 border-catacomb shadow-2xl hover:scale-110 transition-transform duration-300">
            <div className="text-center">
              <svg viewBox="0 0 200 200" className="w-full h-full">
                <path id="circlePath" d="M 100, 100 m -75, 0 a 75,75 0 1,1 150,0 a 75,75 0 1,1 -150,0" fill="none" />
                <text className="text-[16px] fill-catacomb font-mono tracking-wider">
                  <textPath href="#circlePath" startOffset="0%">
                    ARKHE STUDIO • ARKHE STUDIO • ARKHE STUDIO •
                  </textPath>
                </text>
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-catacomb text-6xl md:text-7xl">A</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
