import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { daftarPilar } from '../data/lapakData'

gsap.registerPlugin(ScrollTrigger)

export default function Keunggulan() {
  const gridRef = useRef(null)

  useEffect(() => {
    const gridEl = gridRef.current
    if (!gridEl) return

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) {
      return
    }

    const ctx = gsap.context(() => {
      const items = gridEl.querySelectorAll('.keunggulan-item')
      if (!items.length) return

      gsap.fromTo(
        items,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.12,
          ease: 'power3.out',
          clearProps: 'transform,willChange',
          scrollTrigger: {
            trigger: gridEl,
            start: 'top 85%',
            once: true,
          },
        }
      )
    }, gridRef)

    return () => ctx.revert()
  }, [])

  return (
    <section className="bg-[#F3F8F4] rounded-t-[40px] sm:rounded-t-[64px] -mt-16 sm:-mt-24 relative z-10 pt-14 sm:pt-20 pb-16 sm:pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Strip Fakta Horizontal 3 Kolom Rata Kiri dengan Indeks & Garis Pembatas Tipis */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-emerald-950/10"
        >
          {daftarPilar.map((pilar) => (
            <div
              key={pilar.id}
              className="keunggulan-item py-6 md:py-0 md:px-8 first:pt-0 md:first:pl-0 last:pb-0 md:last:pr-0 text-left will-change-transform"
            >
              <span className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-emerald-800 tabular-nums block mb-3">
                {pilar.kode}
              </span>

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
