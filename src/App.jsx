import { Suspense, lazy, useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Keunggulan from './components/Keunggulan'
import Katalog from './components/Katalog'
import Footer from './components/Footer'
import StickyMobileBar from './components/StickyMobileBar'

const Galeri = lazy(() => import('./components/Galeri'))
const LokasiKontak = lazy(() => import('./components/LokasiKontak'))

function GaleriFallback() {
  return (
    <section
      aria-label="Memuat galeri foto dokumentasi lapak"
      className="bg-[#F3F8F4] pt-16 md:pt-20 pb-14 md:pb-20 min-h-[560px] sm:min-h-[620px]"
    />
  )
}

function LokasiKontakFallback() {
  return (
    <section
      aria-label="Memuat informasi lokasi dan peta lapak"
      className="bg-white py-14 sm:py-16 md:py-20 min-h-[600px] lg:min-h-[650px]"
    />
  )
}

export default function App() {
  // Smooth wheel scroll khusus perangkat pointer halus (desktop); tidak dimuat di mobile
  useEffect(() => {
    const finePointerMotion = window.matchMedia(
      '(pointer: fine) and (prefers-reduced-motion: no-preference)'
    )
    if (!finePointerMotion.matches) {
      return
    }

    let cancelled = false
    let rafId = 0
    let lenisInstance = null

    Promise.all([import('lenis'), import('lenis/dist/lenis.css')]).then(([{ default: Lenis }]) => {
      if (cancelled) return

      const lenis = new Lenis({
        lerp: 0.1,
        smoothWheel: true,
        anchors: { offset: 0 },
      })
      lenisInstance = lenis

      const raf = (time) => {
        if (cancelled) return
        lenis.raf(time)
        rafId = window.requestAnimationFrame(raf)
      }
      rafId = window.requestAnimationFrame(raf)
    })

    return () => {
      cancelled = true
      if (rafId) {
        window.cancelAnimationFrame(rafId)
      }
      lenisInstance?.destroy()
    }
  }, [])

  return (
    <div className="min-h-screen bg-[#F3F8F4] text-neutral-950 font-sans selection:bg-[#E11D48] selection:text-white overflow-x-clip">
      {/* Pinned Navbar di top-level */}
      <Navbar />

      {/* Konten Utama */}
      <main className="relative">
        <Hero />
        <Keunggulan />
        <Katalog />

        {/* Section bawah lipatan dimuat terpisah (code-split) dengan anchor permanen */}
        <div id="galeri" className="scroll-mt-20">
          <Suspense fallback={<GaleriFallback />}>
            <Galeri />
          </Suspense>
        </div>

        <div id="lokasi" className="scroll-mt-24">
          <Suspense fallback={<LokasiKontakFallback />}>
            <LokasiKontak />
          </Suspense>
        </div>
      </main>

      {/* Footer Minimalis Bersih */}
      <Footer />

      {/* Sticky Mobile Bar khusus layar HP */}
      <StickyMobileBar />
    </div>
  )
}
