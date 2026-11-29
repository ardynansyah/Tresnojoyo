import { useEffect, useRef } from 'react'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { MotionConfig } from 'motion/react'
import { lapakInfo } from './data/lapakData'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Keunggulan from './components/Keunggulan'
import Katalog from './components/Katalog'
import Galeri from './components/Galeri'
import LokasiKontak from './components/LokasiKontak'
import Footer from './components/Footer'
import StickyMobileBar from './components/StickyMobileBar'

gsap.registerPlugin(ScrollTrigger)

export default function App() {
  const heroWrapperRef = useRef(null)
  const heroBgRef = useRef(null)

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) {
      return
    }

    const lenis = new Lenis({
      lerp: 0.1,
      smoothWheel: true,
      anchors: { offset: 0 },
    })

    const onLenisScroll = () => {
      ScrollTrigger.update()
    }
    lenis.on('scroll', onLenisScroll)

    const onTick = (time) => {
      lenis.raf(time * 1000)
    }
    gsap.ticker.add(onTick)
    gsap.ticker.lagSmoothing(0)

    let cancelled = false
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (!cancelled) {
          ScrollTrigger.refresh()
        }
      })
    }

    return () => {
      cancelled = true
      gsap.ticker.remove(onTick)
      lenis.off('scroll', onLenisScroll)
      lenis.destroy()
    }
  }, [])

  useEffect(() => {
    const wrapperEl = heroWrapperRef.current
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
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F3F8F4] text-neutral-950 font-sans selection:bg-[#E11D48] selection:text-white pb-24 md:pb-0 overflow-x-clip">
        {/* Pinned Navbar di top-level (di luar wrapper parallax ber-transform) */}
        <Navbar />

        {/* Wrapper Atas: Latar Ilustrasi Semangka dengan Parallax Halus & Overlay Tipis */}
        <div
          ref={heroWrapperRef}
          className="relative bg-[#1B4332] overflow-hidden"
        >
          {/* Layer background terpisah agar hanya ilustrasi latar yang bergerak saat parallax */}
          <div
            ref={heroBgRef}
            aria-hidden="true"
            className="absolute -top-[10%] -bottom-[10%] inset-x-0 bg-cover bg-center bg-no-repeat scale-110 will-change-transform pointer-events-none"
            style={{ backgroundImage: `url(${lapakInfo.heroImage})` }}
          />

          {/* Overlay tipis: menjaga ketajaman ilustrasi kiri-kanan sekaligus kontras teks Hero */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#102A1E]/65 via-[#102A1E]/10 to-[#102A1E]/35 pointer-events-none" />

          {/* Konten Hero */}
          <div className="relative z-10 flex flex-col">
            <Hero />
          </div>
        </div>

        {/* Konten Utama */}
        <main className="relative">
          <Keunggulan />
          <Katalog />
          <Galeri />
          <LokasiKontak />
        </main>

        {/* Footer Minimalis Bersih */}
        <Footer />

        {/* Sticky Mobile Bar khusus layar HP */}
        <StickyMobileBar />
      </div>
    </MotionConfig>
  )
}
