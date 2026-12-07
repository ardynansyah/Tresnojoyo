import { useEffect } from 'react'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { MotionConfig } from 'motion/react'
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

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F3F8F4] text-neutral-950 font-sans selection:bg-[#E11D48] selection:text-white overflow-x-clip">
        {/* Pinned Navbar di top-level */}
        <Navbar />

        {/* Konten Utama */}
        <main className="relative">
          <Hero />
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
