"use client"

export default function PhotoGrid() {
  const images = [
    { src: "/hand-holding-pomegranate-red-seeds-artistic-editor.jpg", alt: "Portfolio 1" },
    { src: "/yellow-hot-sauce-bottle-product-photography-red-ba.jpg", alt: "Portfolio 2" },
    { src: "/coffee-beans-scattered-product-photography.jpg", alt: "Portfolio 3" },
    { src: "/red-neon-lights-abstract-photography.jpg", alt: "Portfolio 4" },
    { src: "/shirtless-model-fashion-editorial-photography.jpg", alt: "Portfolio 5" },
    { src: "/fashion-portrait-red-tones-editorial.jpg", alt: "Portfolio 6" },
  ]

  return (
    <section className="relative bg-armor-wash py-20 md:py-32 px-4 md:px-16 lg:px-24">
      <div className="max-w-[1920px] mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {images.map((image, index) => (
            <div key={index} className="relative aspect-square overflow-hidden cursor-pointer group">
              <img
                src={image.src || "/placeholder.svg"}
                alt={image.alt}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-dark-ruby/0 group-hover:bg-dark-ruby/20 transition-colors duration-300" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
