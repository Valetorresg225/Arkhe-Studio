export default function MarqueeSection() {
  const text = "LLAMA YA AL 0000-567-0829 — ARKHE — "

  return (
    <div className="relative bg-dark-ruby py-4 overflow-hidden">
      <div className="flex whitespace-nowrap animate-marquee">
        {[...Array(20)].map((_, i) => (
          <span key={i} className="text-catacomb text-2xl md:text-3xl font-mono tracking-wider px-4">
            {text}
          </span>
        ))}
      </div>
    </div>
  )
}
