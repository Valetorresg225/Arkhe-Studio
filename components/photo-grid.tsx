"use client"

export default function PhotoGrid() {
  const images = [
    { src: "/foto-1.jpg", alt: "Portfolio 1" },
    { src: "/foto-2.jpg", alt: "Portfolio 2" },
    { src: "/foto-3.jpg", alt: "Portfolio 3" },
    { src: "/foto-4.jpg", alt: "Portfolio 4" },
    { src: "/foto-5.jpg", alt: "Portfolio 5" },
    { src: "/foto-6.jpg", alt: "Portfolio 6" },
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
