import type React from "react"
import type { Metadata } from "next"
import { Anton, Bebas_Neue } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

// <CHANGE> Custom fonts for brutalist design
const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-anton",
})

const bebasNeue = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas",
})

export const metadata: Metadata = {
  title: "ARKHE Studio - Creamos en el Ruido, el Caos, la Belleza",
  description: "Studio creativo que rompe reglas. Diseñamos proyectos que gritan, provocan y permanecen.",
  generator: "v0.app",
  icons: {
    icon: [
      {
        url: "/isotipo_oscuro.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className={`${anton.variable} ${bebasNeue.variable}`}> 
      <head>
        <link rel="stylesheet" href="https://use.typekit.net/acg6kqe.css" />
      </head>
      <body className="font-sans antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
