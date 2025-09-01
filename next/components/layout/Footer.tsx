import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="relative mt-32 border-t border-white/10 bg-black/40 backdrop-blur-xl">
      <div className="absolute inset-0 bg-gradient-to-b from-white/5 via-transparent to-transparent pointer-events-none" />
      <div className="container mx-auto px-5 py-16 grid gap-12 md:grid-cols-4 relative z-10">
        <div className="space-y-4">
          <h3 className="text-xl font-bold tracking-tight"><span className="bg-gradient-to-r from-gold-400 to-gold-600 bg-clip-text text-transparent">Ікорочка</span></h3>
          <p className="text-sm text-white/50 leading-relaxed">Преміальна червона ікра та морепродукти. Безкоштовна доставка по місту щодня.</p>
          <p className="text-xs text-gold-300/70 font-semibold uppercase tracking-wide">Доставка по місту безкоштовна</p>
        </div>
        <div>
          <h4 className="font-semibold mb-4 text-sm uppercase tracking-wide text-white/60">Навігація</h4>
          <ul className="space-y-2 text-sm text-white/60">
            <li><Link href={"/catalog" as any} className="hover:text-white">Каталог</Link></li>
            <li><Link href={"/sets" as any} className="hover:text-white">Сети</Link></li>
            <li><Link href={"/about" as any} className="hover:text-white">Про нас</Link></li>
            <li><Link href={"/delivery" as any} className="hover:text-white">Доставка</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-4 text-sm uppercase tracking-wide text-white/60">Клієнтам</h4>
          <ul className="space-y-2 text-sm text-white/60">
            <li><Link href={"/search" as any} className="hover:text-white">Пошук</Link></li>
            <li><Link href={"/cart" as any} className="hover:text-white">Кошик</Link></li>
            <li><Link href={"/policy" as any} className="hover:text-white">Політика</Link></li>
            <li><Link href={"/contacts" as any} className="hover:text-white">Контакти</Link></li>
          </ul>
        </div>
        <div className="space-y-4">
          <h4 className="font-semibold mb-4 text-sm uppercase tracking-wide text-white/60">Зв{"'"}язок</h4>
          <p className="text-sm text-white/60">Тел: +380 (63) 000-00-00<br/>Telegram: @ikorochka<br/>Email: hi@ikorochka.ua</p>
          <p className="text-[11px] text-white/40">© {new Date().getFullYear()} Ікорочка. Всі права захищені.</p>
        </div>
      </div>
    </footer>
  )
}
