"use client"

export default function ThreeDButton() {
  return (
    <button
      className="relative group mt-8 p-0 border-none bg-transparent flex items-center justify-center"
      style={{ height: 80 }}
      onClick={() => console.log("Navigate to about")}
    >
      <img
        src="/boton.png"
        alt="Botón Conócenos"
        className="transition-transform duration-200 group-hover:scale-105 active:scale-95"
        style={{ height: 80, width: 'auto', display: 'block', objectFit: 'contain' }}
      />
      <span
        className="absolute left-1/2 top-1/2 pointer-events-none"
        style={{
          transform: 'translate(-50%, -50%)',
          fontFamily: 'Bebas Neue, sans-serif',
          fontSize: 80,
          color: '#a52b2a',
          textTransform: 'uppercase',
          fontWeight: 700,
          letterSpacing: '1px',
          textShadow: '0 1px 6px #fff, 0 1px 2px #888',
        }}
      >
        CONÓCENOS
      </span>
    </button>
  )
}
