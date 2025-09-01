const items = [
  { title: 'Свежий улов недели', accent: '— минус до 15% на сет «Камчатка»', color: 'from-caviar-400/70 to-caviar-300/30' },
  { title: 'Подарочные наборы', accent: '— гравировка и открытка', color: 'from-gold-400/70 to-gold-300/10' },
  { title: 'Premium селекция', accent: '— только крупное ровное зерно', color: 'from-caviar-400/60 to-caviar-200/10' }
]

export default function PromoStrips() {
  return (
    <div className="relative py-10">
      <div className="container mx-auto px-5 grid gap-5 md:grid-cols-3">
        {items.map((i) => (
          <div
            key={i.title}
            className={`relative overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br ${i.color} p-6 backdrop-blur-sm shadow-soft`}
          >
            <h3 className="text-lg font-semibold tracking-tight mb-1">{i.title}</h3>
            <p className="text-sm text-white/70">{i.accent}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
