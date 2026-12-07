import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { motion, useReducedMotion } from 'motion/react'
import { lapakInfo, getWaLink } from '../data/lapakData'
import AnimatedHeading from './AnimatedHeading'

gsap.registerPlugin(ScrollTrigger)

export default function Hero() {
  const shouldReduceMotion = useReducedMotion()
  const heroSectionRef = useRef(null)
  const heroBgRef = useRef(null)

  useEffect(() => {
    const wrapperEl = heroSectionRef.current
    const bgEl = heroBgRef.current
    if (!wrapperEl || !bgEl) return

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

    return () => mm.revert()
  }, [])

  return (
    <section
      id="hero"
      ref={heroSectionRef}
      className="relative bg-[#1B4332] overflow-hidden text-white pt-24 md:pt-28 pb-36 sm:pb-44"
    >
      {/* Layer background <img> standar untuk LCP discovery cepat & parallax halus */}
      <img
        ref={heroBgRef}
        src={lapakInfo.heroImage}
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

        {/* Headline Utama (Word-by-word reveal GSAP saat mount) */}
        <AnimatedHeading
          as="h1"
          triggerOnMount
          text="Grosir Semangka Segar, Langsung dari Bos Lapak."
          className="font-display text-4xl sm:text-6xl font-extrabold tracking-tight leading-[1.1] text-white"
        />

        {/* Subheadline (Putih Lembut text-neutral-100, Bahasa Dagang Pasar Induk) */}
        <motion.p
          initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="text-neutral-100 text-lg sm:text-xl max-w-2xl mx-auto mt-5 leading-relaxed font-normal"
        >
          Pasokan semangka partai truk dan eceran di Pasar Induk Kramat Jati. Langsung dari petani, sortir ketuk di tempat, dan timbang akurat untuk pedagang buah, katering, hingga warung jus.
        </motion.p>

        {/* Info Singkat Lokasi & Jam Operasional */}
        <motion.p
          initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
          className="mt-4 text-xs sm:text-sm font-semibold tracking-wide text-white/95"
        >
          Los D No. 194 • Buka 24 Jam Nonstop
        </motion.p>

        {/* CTA Utama (Pill Bulat Penuh Tanpa Ikon) */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="mt-7 flex justify-center"
        >
          <motion.a
            href={getWaLink()}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={shouldReduceMotion ? undefined : { y: -2, scale: 1.01 }}
            whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 450, damping: 32 }}
            className="min-h-[48px] inline-flex items-center justify-center rounded-full bg-[#15803D] hover:bg-[#166534] text-white font-bold px-8 py-3.5 transition-colors shadow-sm"
          >
            Chat WhatsApp
          </motion.a>
        </motion.div>

      </div>
    </section>
  )
}
