import './globals.css'
import type { ReactNode } from 'react'
import { Manrope } from 'next/font/google'
import { Header } from '../components/layout/Header'
import { MobileDock } from '../components/layout/MobileDock'
import Footer from '../components/layout/Footer'

const manrope = Manrope({ subsets: ['latin','cyrillic'], variable: '--font-sans', display: 'swap' })

export const metadata = {
  title: 'Икорочка – Премиальная икра и деликатесы',
  description: 'Интернет-магазин премиальной икры и морских деликатесов: свежесть, качество, изысканный вкус.'
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ru" className="dark">
      <body className={`${manrope.variable} bg-graphite-900 text-white antialiased min-h-screen flex flex-col`}>
    <Header />
  {children}
  <Footer />
  <MobileDock />
      </body>
    </html>
  )
}
