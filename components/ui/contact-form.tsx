import React from "react";

export const ContactForm: React.FC = () => {
  return (
    <form className="w-full max-w-2xl mx-auto flex flex-col gap-8 bg-[#5a0a07] p-8 rounded-3xl shadow-lg" style={{ border: '2px solid #a52b2a' }}>
      <div className="flex flex-col gap-2">
        <label htmlFor="nombre" className="text-[#e0ccb4] text-4xl font-bold" style={{ fontFamily: 'bebas-neue-pro, sans-serif', fontWeight: 'bold', letterSpacing: '1px' }}>NOMBRE</label>
        <input id="nombre" name="nombre" type="text" className="bg-[#a52b2a] h-12 rounded-md px-4 text-lg text-[#dcd7d4] focus:outline-none" required pattern=".*\S.*" placeholder="Ej. Juan" />
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor="apellido" className="text-[#e0ccb4] text-4xl font-bold" style={{ fontFamily: 'bebas-neue-pro, sans-serif', fontWeight: 'bold', letterSpacing: '1px' }}>APELLIDO</label>
        <input id="apellido" name="apellido" type="text" className="bg-[#a52b2a] h-12 rounded-md px-4 text-lg text-[#dcd7d4] focus:outline-none" required pattern=".*\S.*" placeholder="Ej. Pérez" />
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor="correo" className="text-[#e0ccb4] text-4xl font-bold" style={{ fontFamily: 'bebas-neue-pro, sans-serif', fontWeight: 'bold', letterSpacing: '1px' }}>CORREO</label>
        <input id="correo" name="correo" type="email" className="bg-[#a52b2a] h-12 rounded-md px-4 text-lg text-[#dcd7d4] focus:outline-none" required pattern="^[^@\s]+@[^@\s]+\.[^@\s]+$" placeholder="Ej. juan@email.com" />
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor="telefono" className="text-[#e0ccb4] text-4xl font-bold" style={{ fontFamily: 'bebas-neue-pro, sans-serif', fontWeight: 'bold', letterSpacing: '1px' }}>TELÉFONO</label>
        <input id="telefono" name="telefono" type="tel" className="bg-[#a52b2a] h-12 rounded-md px-4 text-lg text-[#dcd7d4] focus:outline-none" required pattern="[0-9]+" inputMode="numeric" placeholder="Ej. 5512345678" />
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor="mensaje" className="text-[#e0ccb4] text-4xl font-bold" style={{ fontFamily: 'bebas-neue-pro, sans-serif', fontWeight: 'bold', letterSpacing: '1px' }}>MENSAJE</label>
        <textarea id="mensaje" name="mensaje" rows={5} className="bg-[#a52b2a] rounded-md px-4 py-2 text-lg text-[#dcd7d4] focus:outline-none resize-none" required placeholder="Escribe tu mensaje aquí..." />
      </div>
      <button type="submit" className="mt-4 bg-[#dcd7d4] text-[#a52b2a] font-bold text-2xl py-3 rounded-xl shadow transition hover:bg-[#a52b2a] hover:text-[#dcd7d4]" style={{ fontFamily: 'bebas-neue-pro, sans-serif' }}>
        ENVIAR
      </button>
    </form>
  );
}
