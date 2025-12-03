
"use client";
import { useRouter } from 'next/navigation';

interface ThreeDButtonProps {
  text: string;
  style?: React.CSSProperties;
}

export default function ThreeDButton({ text, style }: ThreeDButtonProps) {
  const router = useRouter();
  return (
    <button
      className="relative group mt-8 p-0 border-none bg-transparent flex items-center justify-center"
      style={style ?? { height: '80px' }}
      onClick={() => router.push('/contacto')}
    >
      <img
        src="/boton.png"
        alt={text}
        className="transition-transform duration-200 group-hover:scale-105 active:scale-95 h-[48px] md:h-[80px]"
        style={{ width: 'auto', display: 'block', objectFit: 'contain' }}
      />
      <span
        className="absolute left-1/2 top-1/2 pointer-events-none text-base md:text-[30px]"
        style={{
          transform: 'translate(-50%, -60%)',
          fontFamily: 'Bebas Neue, sans-serif',
          color: '#a52b2a',
          textTransform: 'uppercase',
          fontWeight: 700,
          letterSpacing: '1px',
          textShadow: '0 1px 6px #fff, 0 1px 2px #888',
        }}
      >
        {text}
      </span>
    </button>
  )
}
