import { useEffect, useRef } from 'react'
import { lapakInfo, getWaLink } from '../data/lapakData'
import AnimatedHeading from './AnimatedHeading'

export default function Hero() {
  const heroSectionRef = useRef(null)
  const heroBgRef = useRef(null)

  // Parallax desktop saja (>= 768px): muat GSAP secara dinamis agar tidak membebani bundle mobile
  useEffect(() => {
    const wrapperEl = heroSectionRef.current
    const bgEl = heroBgRef.current
    if (!wrapperEl || !bgEl) return

    const desktopMotionQuery = window.matchMedia(
      '(min-width: 768px) and (prefers-reduced-motion: no-preference)'
    )
    if (!desktopMotionQuery.matches) return

    let cancelled = false
    let cleanup = null

    Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(
      ([{ default: gsap }, { ScrollTrigger }]) => {
        if (cancelled) return
        gsap.registerPlugin(ScrollTrigger)

        const mm = gsap.matchMedia()
        mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
          gsap.fromTo(
            bgEl,
            { yPercent: 0 },
            {
              yPercent: 12,
              ease: 'none',
              scrollTrigger: {
                trigger: wrapperEl,
                start: 'top top',
                end: 'bottom top',
                scrub: true,
              },
            }
          )
        })

        cleanup = () => mm.revert()
      }
    )

    return () => {
      cancelled = true
      cleanup?.()
    }
  }, [])

  return (
    <section
      id="hero"
      ref={heroSectionRef}
      className="relative bg-[#1B4332] overflow-hidden text-white pt-24 md:pt-28 pb-36 sm:pb-44"
    >
      {/* Layer background <img> standar untuk LCP discovery cepat & responsif mobile/desktop */}
      <img
        ref={heroBgRef}
        src={lapakInfo.heroImage}
        srcSet={`${lapakInfo.heroImageMobile} 800w, ${lapakInfo.heroImage} 1600w`}
        sizes="100vw"
        alt=""
        aria-hidden="true"
        width={lapakInfo.heroImageWidth}
        height={lapakInfo.heroImageHeight}
        fetchPriority="high"
        loading="eager"
        decoding="sync"
        className="absolute -top-[10%] left-0 w-full h-[120%] object-cover object-center scale-110 will-change-transform pointer-events-none select-none"
      />

      {/* Overlay tipis: menjaga ketajaman ilustrasi kiri-kanan sekaligus kontras teks Hero */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#102A1E]/65 via-[#102A1E]/10 to-[#102A1E]/35 pointer-events-none"
      />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Headline Utama langsung terlihat (opacity: 1) untuk FCP & LCP instan */}
        <AnimatedHeading
          as="h1"
          disableAnimation
          text="Grosir Semangka Segar, Langsung dari Bos Lapak."
          className="font-display text-4xl sm:text-6xl font-extrabold tracking-tight leading-[1.1] text-white"
        />

        {/* Subheadline langsung terlihat tanpa menunggu animasi JS */}
        <p className="text-neutral-100 text-lg sm:text-xl max-w-2xl mx-auto mt-5 leading-relaxed font-normal">
          Pasokan semangka partai truk dan eceran di Pasar Induk Kramat Jati. Langsung dari petani, sortir ketuk di tempat, dan timbang akurat untuk pedagang buah, katering, hingga warung jus.
        </p>

        {/* Info Singkat Lokasi & Jam Operasional */}
        <p className="mt-4 text-xs sm:text-sm font-semibold tracking-wide text-white/95">
          Los D No. 194 • Buka 24 Jam Nonstop
        </p>

        {/* CTA Utama (Pill Bulat Penuh Tanpa Ikon) */}
        <div className="mt-7 flex justify-center">
          <a
            href={getWaLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[48px] inline-flex items-center justify-center rounded-full bg-[#15803D] hover:bg-[#166534] text-white font-bold px-8 py-3.5 transition-[background-color,transform] duration-150 motion-safe:hover:-translate-y-0.5 motion-safe:hover:scale-[1.01] motion-safe:active:scale-[0.98] shadow-sm"
          >
            Chat WhatsApp
          </a>
        </div>
      </div>
    </section>
  )
}
