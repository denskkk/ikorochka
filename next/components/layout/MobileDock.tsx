"use client";
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ShoppingBag, Home, Search, Layers3, User } from 'lucide-react'

const items = [
  { href: '/' as any, icon: Home, label: 'Главная' },
  { href: '/catalog' as any, icon: Layers3, label: 'Каталог' },
  { href: '/search' as any, icon: Search, label: 'Поиск' },
  { href: '/cart' as any, icon: ShoppingBag, label: 'Корзина', badge: 0 },
  { href: '/profile' as any, icon: User, label: 'Профиль' }
]

export function MobileDock(){
  const pathname = usePathname()
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 md:hidden bg-graphite-900/85 backdrop-blur-xl border-t border-white/10">
      <ul className="flex justify-around py-2">
        {items.map(i=>{
          const active = pathname === i.href
          const Icon = i.icon
          return (
            <li key={i.href}>
              <Link href={i.href} className={`relative flex flex-col items-center px-2 text-[11px] font-medium transition ${active ? 'text-white' : 'text-white/55 hover:text-white'}`}>
                <Icon size={20} className="mb-0.5" />
                {i.label}
                {typeof i.badge === 'number' && i.badge>0 && (
                  <span className="absolute -top-1.5 right-1 inline-flex h-4 min-w-[16px] items-center justify-center rounded-full bg-caviar-500 text-[10px] font-semibold px-1">
                    {i.badge}
                  </span>
                )}
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
