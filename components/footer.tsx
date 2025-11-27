import { Mail, Phone, MapPin } from "lucide-react"

export default function Footer() {
  return (
    <footer className="relative bg-soft-bone py-12 md:py-20 px-4 md:px-16 lg:px-24">
      <div className="max-w-[1920px] mx-auto">
        {/* Top Quote */}
        <div className="mb-12 text-center">
          <p className="text-armor-wash font-mono text-xl md:text-2xl italic">"La creatividad nace del desorden"</p>
        </div>

        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-16 mb-12">
          {/* Column 1: About */}
          <div className="space-y-4">
            <h3 className="text-armor-wash text-3xl md:text-4xl tracking-tight">ARKHE</h3>
            <p className="text-armor-wash/80 font-mono text-base leading-relaxed">
              Studio creativo especializado en branding, diseño editorial y experiencias visuales.
            </p>
          </div>

          {/* Column 2: Links */}
          <div className="space-y-4">
            <h4 className="text-armor-wash text-xl md:text-2xl font-mono">Enlaces</h4>
            <ul className="space-y-2 text-armor-wash/80 font-mono text-base">
              <li>
                <a href="#inicio" className="hover:text-dark-ruby transition-colors">
                  Inicio
                </a>
              </li>
              <li>
                <a href="#nosotros" className="hover:text-dark-ruby transition-colors">
                  Nosotros
                </a>
              </li>
              <li>
                <a href="#portafolio" className="hover:text-dark-ruby transition-colors">
                  Portafolio
                </a>
              </li>
              <li>
                <a href="#contacto" className="hover:text-dark-ruby transition-colors">
                  Contacto
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact */}
          <div className="space-y-4">
            <h4 className="text-armor-wash text-xl md:text-2xl font-mono">Contacto</h4>
            <ul className="space-y-3 text-armor-wash/80 font-mono text-base">
              <li className="flex items-center gap-2">
                <Phone size={18} />
                <span>0000-567-0829</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={18} />
                <span>hola@arkhe.studio</span>
              </li>
              <li className="flex items-center gap-2">
                <MapPin size={18} />
                <span>Ciudad de México</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-armor-wash/20 flex flex-col md:flex-row items-center justify-between gap-4 text-armor-wash/60 font-mono text-sm">
          <p>© 2025 ARKHE Studio. Todos los derechos reservados.</p>
          <p>Diseñado con caos controlado</p>
        </div>
      </div>
    </footer>
  )
}
