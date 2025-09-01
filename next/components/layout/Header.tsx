"use client";
import Link from 'next/link'
import { useState } from 'react'
import { Menu } from 'lucide-react'

export function Header() {
  const [open, setOpen] = useState(false)
  return (
    <header className="sticky top-0 z-40 backdrop-blur-md bg-graphite-900/70 border-b border-white/10">
      <div className="container mx-auto px-5 h-16 flex items-center justify-between">
        <Link href="/" className="font-bold tracking-tight text-lg">Икорочка</Link>
        <nav className="hidden md:flex gap-8 text-sm font-medium">
          <Link href={"/catalog" as any} className="text-white/70 hover:text-white transition">Каталог</Link>
          <Link href={"/sets" as any} className="text-white/70 hover:text-white transition">Сеты</Link>
          <Link href={"/about" as any} className="text-white/70 hover:text-white transition">О нас</Link>
          <Link href={"/delivery" as any} className="text-white/70 hover:text-white transition">Доставка</Link>
        </nav>
        <div className="hidden md:flex items-center gap-4">
          <Link href={"/search" as any} className="text-white/70 hover:text-white text-sm">Поиск</Link>
          <Link href={"/cart" as any} className="relative text-sm font-semibold inline-flex items-center justify-center h-10 px-5 rounded-full bg-caviar-500 hover:bg-caviar-400 transition shadow-glow">Корзина<span className="ml-1 text-xs font-normal text-white/70">0</span></Link>
        </div>
        <button onClick={()=>setOpen(o=>!o)} className="md:hidden inline-flex items-center justify-center h-10 w-10 rounded-lg border border-white/15 bg-white/5 text-white/80">
          <Menu size={20} />
        </button>
      </div>
      {open && (
        <div className="md:hidden border-t border-white/10 bg-graphite-900/95 backdrop-blur-md">
          <nav className="px-5 py-4 flex flex-col gap-4 text-sm">
            <Link onClick={()=>setOpen(false)} href={"/catalog" as any} className="text-white/80">Каталог</Link>
            <Link onClick={()=>setOpen(false)} href={"/sets" as any} className="text-white/80">Сеты</Link>
            <Link onClick={()=>setOpen(false)} href={"/about" as any} className="text-white/80">О нас</Link>
            <Link onClick={()=>setOpen(false)} href={"/delivery" as any} className="text-white/80">Доставка</Link>
            <Link onClick={()=>setOpen(false)} href={"/search" as any} className="text-white/80">Поиск</Link>
            <Link onClick={()=>setOpen(false)} href={"/cart" as any} className="text-white/80">Корзина</Link>
          </nav>
        </div>
      )}
    </header>
  )
}
