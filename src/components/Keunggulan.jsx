import { useEffect, useRef, useState } from 'react'
import { daftarPilar } from '../data/lapakData'

function OutlineIcon({ children }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="w-8 h-8 text-[#122B1E] mb-3.5 block"
    >
      {children}
    </svg>
  )
}

const ICON_BY_PILAR = {
  'harga-grosir-bersaing': (
    <OutlineIcon>
      <path d="M12 13V6" />
      <path d="M12 9.5C9.2 9.5 7.2 7.5 7.2 4.8C9.9 4.8 12 6.8 12 9.5Z" />
      <path d="M12 11C14.8 11 16.8 9 16.8 6.3C14.1 6.3 12 8.3 12 11Z" />
      <path d="M3 15.5h2.5a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1H3" />
      <path d="M6.5 16h3c1 0 1.9.4 2.6 1.1l.9.9H16a1.4 1.4 0 0 1 0 2.8h-4.5" />
      <path d="M6.5 20.5l4.3 1.2c.8.2 1.7.1 2.4-.3l6.1-3.1a1.4 1.4 0 0 0-1.3-2.5L14 17.8" />
    </OutlineIcon>
  ),
  'sortir-matang-pohon': (
    <OutlineIcon>
      <path d="M12 3v18" />
      <path d="M7 21h10" />
      <path d="M4 7h16" />
      <path d="M6 7l-2.5 6.5" />
      <path d="M6 7l2.5 6.5" />
      <path d="M3 13.5a3 3 0 0 0 6 0H3Z" />
      <path d="M18 7l-2.5 6.5" />
      <path d="M18 7l2.5 6.5" />
      <path d="M15 13.5a3 3 0 0 0 6 0h-6Z" />
    </OutlineIcon>
  ),
  'kunci-stok': (
    <OutlineIcon>
      <path d="M2 7a1 1 0 0 1 1-1h11v10H2V7Z" />
      <path d="M14 9h3.5l3.5 3.5V16h-7" />
      <circle cx="6.5" cy="18" r="2" />
      <circle cx="17.5" cy="18" r="2" />
      <rect x="5.5" y="10.2" width="5" height="3.6" rx="0.8" />
      <path d="M6.7 10.2V9a1.3 1.3 0 0 1 2.6 0v1.2" />
    </OutlineIcon>
  ),
}

export default function Keunggulan() {
  const gridRef = useRef(null)
  const [isVisible, setIsVisible] = useState(true)

  useEffect(() => {
    const gridEl = gridRef.current
    if (!gridEl) return

    if (
      typeof IntersectionObserver === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return
    }

    // Jika sudah masuk viewport saat mount (layar tinggi/mobile), biarkan langsung terlihat tanpa kedipan
    const rect = gridEl.getBoundingClientRect()
    if (rect.top < window.innerHeight * 0.95) {
      return
    }

    setIsVisible(false)

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.01 }
    )

    observer.observe(gridEl)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      aria-labelledby="keunggulan-heading"
      className="bg-[#F3F8F4] rounded-t-[40px] sm:rounded-t-[64px] -mt-16 sm:-mt-24 relative z-10 pt-14 sm:pt-20 pb-16 sm:pb-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 id="keunggulan-heading" className="sr-only">
          Keunggulan Lapak Tresnojoyo
        </h2>

        {/* Strip Fakta Horizontal 3 Kolom Rata Kiri dengan Ikon Outline & Garis Pembatas Tipis */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-emerald-950/10"
        >
          {daftarPilar.map((pilar, index) => (
            <div
              key={pilar.id}
              style={{
                transitionDelay: `${index * 120}ms`,
                transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
              }}
              className={`py-6 md:py-0 md:px-8 first:pt-0 md:first:pl-0 last:pb-0 md:last:pr-0 text-left transition-[transform,opacity] duration-600 motion-reduce:transition-none motion-reduce:translate-y-0 motion-reduce:opacity-100 ${
                isVisible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
              }`}
            >
              {ICON_BY_PILAR[pilar.id]}

              {/* Judul Tebal Bernuansa Hijau Tua (Figtree) */}
              <h3 className="font-display text-xl font-bold tracking-tight text-emerald-950">
                {pilar.judul}
              </h3>

              {/* Deskripsi Ringkas (Golos Text) */}
              <p className="text-neutral-700 text-base mt-2 leading-relaxed">
                {pilar.deskripsi}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
