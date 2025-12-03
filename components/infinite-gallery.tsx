import React from 'react';

const InfiniteGallery = () => {
  // Lista de imágenes (puedes reemplazarlas con las tuyas de la carpeta public o URLs)
  const images = [
    "https://images.unsplash.com/photo-1561070791-2526d30994b5?q=80&w=1000&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=1000&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=1000&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1531403009284-440f080d1e12?q=80&w=1000&auto=format&fit=crop",
    "/impresiones.svg",
    "https://images.unsplash.com/photo-1558655146-d09347e92766?q=80&w=1000&auto=format&fit=crop", 
  ];

  return (
    <section className="bg-black py-20 border-y border-white/10 overflow-hidden">
      <style>{`
        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-scroll {
          animation: scroll 30s linear infinite;
        }
        .pause-on-hover:hover {
          animation-play-state: paused;
        }
      `}</style>
      <div className="relative w-full flex justify-center">
        <div className="flex min-w-[200%] items-center animate-scroll pause-on-hover cursor-pointer">
          {images.map((src, index) => (
            <div
              key={`original-${index}`}
              className={`relative ${index % 2 === 0 ? 'w-[300px] h-[300px]' : 'w-[200px] h-[200px]'} mx-4 shrink-0 overflow-hidden group`}
            >
              <img
                src={src}
                alt={`Gallery ${index}`}
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 transform group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors"></div>
            </div>
          ))}
          {images.map((src, index) => (
            <div
              key={`duplicate-${index}`}
              className={`relative ${index % 2 === 0 ? 'w-[300px] h-[300px]' : 'w-[200px] h-[200px]'} mx-4 shrink-0 overflow-hidden group`}
            >
              <img
                src={src}
                alt={`Gallery Copy ${index}`}
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 transform group-hover:scale-110"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default InfiniteGallery;
