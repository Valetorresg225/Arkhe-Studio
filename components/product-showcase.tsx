export default function ProductShowcase() {
  return (
    <section className="relative bg-armor-wash py-20 md:py-32 px-4 md:px-16 lg:px-24">
      <div className="max-w-[1920px] mx-auto">
        {/* Header */}
        <div className="mb-12 md:mb-20">
          <img src="/coffee-branding-showcase-banner-multiple-products.jpg" alt="Coffee Banner" className="w-full h-32 md:h-48 object-cover" />
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          <img
            src="/luxury-coffee-packaging-pink-and-cream-editorial-s.jpg"
            alt="Coffee Products 1"
            className="w-full h-64 md:h-96 object-cover hover:scale-105 transition-transform duration-300"
          />
          <img
            src="/luxury-coffee-packaging-berry-bliss-editorial-stil.jpg"
            alt="Coffee Products 2"
            className="w-full h-64 md:h-96 object-cover hover:scale-105 transition-transform duration-300"
          />
        </div>
      </div>
    </section>
  )
}
