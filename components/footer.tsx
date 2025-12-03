import { Mail, Phone, MapPin } from "lucide-react"

export default function Footer() {
  return (
    <footer className="relative py-12 md:py-20 px-4 md:px-16 lg:px-24" style={{ backgroundColor: '#c3b79d' }}>
      <div className="max-w-[1920px] mx-auto">
        {/* Texto */}
        <div className="mb-12 text-center">
          <p className="text-armor-wash font-mono text-xl md:text-2xl " style={{ color: '#670001', fontSize: '40px', fontFamily: 'bebas-neue-pro, sans-serif', fontWeight: 700 }}>
            "La creatividad nace del desorden"
          </p>
          <span style={{ display: 'block', fontFamily: 'bebas-neue-pro, sans-serif', fontWeight: 500, fontSize: '35px', lineHeight: '50px', color: '#670001' }}>
            - Octavio Paz
          </span>
        </div>

        {/* Contenido Principal del Footer */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-16 mb-12">
          {/* Columna 1: Acerca de */}
          <div className="space-y-4">
              <h3
                className="text-armor-wash text-3xl md:text-4xl tracking-tight"
                style={{ fontFamily: 'bebas-neue-pro, sans-serif', fontWeight: 500, fontSize: '35px', lineHeight: '50px', color: '#670001' }}
              >
                Sitio elaborado por
              </h3>
                <div className="flex items-center gap-2">
                  <img src="/icono-usuario.svg" alt="Icono usuario" className="w-6 h-6" />
                  <p className="text-base leading-relaxed" style={{ color: '#670001', fontSize: '30px', fontFamily: 'bebas-neue-pro, sans-serif', fontWeight: 700 }}>
                    Valeria Torres Gomar
                  </p>
                </div>
            <div className="flex items-center gap-2">
              <img src="/icono-ubicacion.svg" alt="Icono ubicación" className="w-6 h-6" />
              <p style={{ color: '#670001', fontSize: '30px', fontFamily: 'bebas-neue-pro, sans-serif', fontWeight: 700 }}>
                Cancún, México
              </p>
            </div>
          </div>

          {/* Columna 2: Enlaces */}
          <div className="space-y-4">
            <div className="flex flex-wrap gap-6 justify-center mt-4">
              <a href="/" style={{ color: '#670001', fontSize: '30px', fontFamily: 'bebas-neue-pro, sans-serif', fontWeight: 700 }} className="hover:text-dark-ruby transition-colors">Inicio</a>
              <a href="/nosotros" style={{ color: '#670001', fontSize: '30px', fontFamily: 'bebas-neue-pro, sans-serif', fontWeight: 700 }} className="hover:text-dark-ruby transition-colors">Nosotros</a>
              <a href="/portafolio" style={{ color: '#670001', fontSize: '30px', fontFamily: 'bebas-neue-pro, sans-serif', fontWeight: 700 }} className="hover:text-dark-ruby transition-colors">Portafolio</a>
              <a href="/contacto" style={{ color: '#670001', fontSize: '30px', fontFamily: 'bebas-neue-pro, sans-serif', fontWeight: 700 }} className="hover:text-dark-ruby transition-colors">Contacto</a>
            </div>
            <div className="flex justify-center mt-6">
              <img src="/icono-arkhe.svg" alt="Icono Arkhe" className="w-16 h-16" />
            </div>
            <div className="flex justify-center mt-4 gap-2 text-center">
              <a href="#condiciones" style={{ color: '#670001', fontSize: '20px', fontFamily: 'bebas-neue-pro, sans-serif', fontWeight: 400 }} className="hover:text-dark-ruby transition-colors">Condiciones de uso</a>
              <span style={{ color: '#670001', fontSize: '16px', fontFamily: 'bebas-neue-pro, sans-serif', fontWeight: 400 }}>|</span>
              <a href="#privacidad" style={{ color: '#670001', fontSize: '20px', fontFamily: 'bebas-neue-pro, sans-serif', fontWeight: 400 }} className="hover:text-dark-ruby transition-colors">Aviso de Privacidad</a>
            </div>
            <div className="flex justify-center mt-2">
              <span style={{ color: '#670001', fontSize: '20px', fontFamily: 'bebas-neue-pro, sans-serif', fontWeight: 200 }}>
                2025 Arkhé. Todos los derechos reservados.
              </span>
            </div>
          </div>

          {/* Columna 3: Contacto */}
          <div className="space-y-4 flex flex-col items-start ml-auto" >
            <h4 className="text-left" style={{ fontFamily: 'bebas-neue-pro, sans-serif', fontWeight: 500, fontSize: '35px', lineHeight: '50px', color: '#670001' }}>Contacto</h4>
            <div className="flex items-center gap-4 mb-2 justify-start" style={{justifyContent: 'flex-start'}}>
              <a href="https://x.com/" target="_blank" rel="noopener noreferrer">
                <img src="/icono-x.svg" alt="X" className="w-7 h-7 hover:scale-110 transition-transform" />
              </a>
              <a href="https://instagram.com/" target="_blank" rel="noopener noreferrer">
                <img src="/icono-instagram.svg" alt="Instagram" className="w-7 h-7 hover:scale-110 transition-transform" />
              </a>
              <a href="https://tiktok.com/" target="_blank" rel="noopener noreferrer">
                <img src="/icono-tiktok.svg" alt="TikTok" className="w-7 h-7 hover:scale-110 transition-transform" />
              </a>
              <a href="https://linkedin.com/" target="_blank" rel="noopener noreferrer">
                <img src="/icono-linkedin.svg" alt="LinkedIn" className="w-7 h-7 hover:scale-110 transition-transform" />
              </a>
            </div>
            <ul className="space-y-3 text-armor-wash/80 font-mono text-base" style={{ color: '#670001' }}>
            </ul>
          </div>
        </div>

      </div>
    </footer>
  )
}
