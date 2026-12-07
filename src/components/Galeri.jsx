import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { fotoGaleri } from '../data/lapakData'
import AnimatedHeading from './AnimatedHeading'

// Fokus awal pada kartu ke-2 (index 1) agar saat pertama dimuat langsung berada di tengah
// dengan kartu pengapit terlihat di sisi kiri dan kanan.
const INITIAL_INDEX = 1

function GaleriSlideCard({
  foto,
  index,
  isActive,
  centerOffset,
  stepDistance,
  scrollX,
  shouldReduceMotion,
  onSelect,
  setCardRef,
}) {
  const safeStep = Math.max(stepDistance, 1)

  const scale = useTransform(
    scrollX,
    [centerOffset - safeStep, centerOffset, centerOffset + safeStep],
    shouldReduceMotion ? [1, 1, 1] : [0.86, 1, 0.86]
  )

  const opacity = useTransform(
    scrollX,
    [centerOffset - safeStep, centerOffset, centerOffset + safeStep],
    shouldReduceMotion ? [1, 1, 1] : [0.65, 1, 0.65]
  )

  return (
    <div
      ref={(el) => setCardRef(index, el)}
      className="snap-center shrink-0 w-[280px] sm:w-[420px] lg:w-[520px]"
    >
      <motion.figure
        style={{ scale, opacity }}
        onClick={() => {
          if (!isActive) {
            onSelect(index)
          }
        }}
        className={`origin-center flex flex-col select-none ${
          isActive ? 'cursor-default' : 'cursor-pointer'
        }`}
      >
        <div className="aspect-[4/3] sm:aspect-[16/10] w-full overflow-hidden rounded-2xl bg-white border border-emerald-950/10 shadow-md shadow-emerald-950/5">
          <img
            src={foto.src}
            alt={foto.alt || foto.caption}
            className={`w-full h-full object-cover ${foto.objectPosition || 'object-center'}`}
            loading="lazy"
            decoding="async"
            draggable={false}
          />
        </div>

        <figcaption className="mt-3 px-1 text-center text-xs sm:text-sm font-medium text-neutral-800 leading-relaxed">
          {foto.caption}
        </figcaption>
      </motion.figure>
    </div>
  )
}

export default function Galeri() {
  const shouldReduceMotion = useReducedMotion()
  const trackRef = useRef(null)
  const cardRefs = useRef([])
  const hasInitializedScrollRef = useRef(false)

  // Susun urutan agar kartu ke-2 (fokus awal tengah) menampilkan foto utama operasional suasana lapak,
  // diapit papan identitas resmi di kiri dan aktivitas bongkar muat truk di kanan.
  const daftarFoto = useMemo(() => {
    if (fotoGaleri.length < 2) return fotoGaleri
    const [fotoSuasana, fotoPapan, ...lainnya] = fotoGaleri
    const fotoBongkar = lainnya.find((item) => item.id === 'galeri-bongkar-truk')
    const sisaFoto = lainnya.filter((item) => item.id !== 'galeri-bongkar-truk')
    return [fotoPapan, fotoSuasana, ...(fotoBongkar ? [fotoBongkar] : []), ...sisaFoto]
  }, [])

  const initialSafeIndex = Math.min(INITIAL_INDEX, Math.max(daftarFoto.length - 1, 0))
  const [activeIndex, setActiveIndex] = useState(initialSafeIndex)
  const activeIndexRef = useRef(initialSafeIndex)

  // Menyimpan titik scroll tengah tiap kartu & jarak antar-kartu untuk interpolasi useTransform
  const [layoutMetrics, setLayoutMetrics] = useState(() => ({
    centers: daftarFoto.map((_, i) => i * 536),
    step: 536,
  }))

  const { scrollX } = useScroll({ container: trackRef })

  const setCardRef = useCallback((index, el) => {
    cardRefs.current[index] = el
  }, [])

  const measureTrack = useCallback(() => {
    const trackEl = trackRef.current
    const cards = cardRefs.current.filter(Boolean)
    if (!trackEl || !cards.length) return null

    const containerHalf = trackEl.clientWidth / 2
    const centers = cards.map(
      (cardEl) => cardEl.offsetLeft + cardEl.offsetWidth / 2 - containerHalf
    )
    const step =
      centers.length > 1
        ? Math.abs(centers[1] - centers[0])
        : cards[0].offsetWidth

    setLayoutMetrics({ centers, step })
    return { trackEl, centers, step }
  }, [])

  // Atur posisi scroll awal tepat di kartu ke-2 sebelum first paint tanpa menggeser scroll vertikal halaman
  useLayoutEffect(() => {
    const measured = measureTrack()
    if (!measured || hasInitializedScrollRef.current) return

    const { trackEl, centers } = measured
    const targetLeft = centers[initialSafeIndex] ?? 0
    trackEl.scrollLeft = targetLeft
    hasInitializedScrollRef.current = true
  }, [measureTrack, initialSafeIndex])

  // Sinkronkan MotionValue scrollX setelah listener useScroll terpasang & pantau perubahan ukuran layar
  useEffect(() => {
    const trackEl = trackRef.current
    if (!trackEl) return

    trackEl.dispatchEvent(new Event('scroll'))

    if (typeof ResizeObserver === 'undefined') return
    const resizeObserver = new ResizeObserver(() => {
      const measured = measureTrack()
      if (measured) {
        const currentCenter = measured.centers[activeIndexRef.current]
        if (typeof currentCenter === 'number') {
          measured.trackEl.scrollLeft = currentCenter
          measured.trackEl.dispatchEvent(new Event('scroll'))
        }
      }
    })

    resizeObserver.observe(trackEl)
    return () => resizeObserver.disconnect()
  }, [measureTrack])

  // Perbarui indeks kartu aktif hanya saat melewati titik tengah antar-kartu (tanpa re-render berlebih)
  useMotionValueEvent(scrollX, 'change', (latestScrollLeft) => {
    const { centers } = layoutMetrics
    if (!centers.length) return

    let nearestIdx = 0
    let minDistance = Infinity
    for (let i = 0; i < centers.length; i += 1) {
      const dist = Math.abs(latestScrollLeft - centers[i])
      if (dist < minDistance) {
        minDistance = dist
        nearestIdx = i
      }
    }

    if (nearestIdx !== activeIndexRef.current) {
      activeIndexRef.current = nearestIdx
      setActiveIndex(nearestIdx)
    }
  })

  const scrollToCard = useCallback(
    (targetIndex) => {
      const clampedIndex = Math.max(0, Math.min(targetIndex, daftarFoto.length - 1))
      const cardEl = cardRefs.current[clampedIndex]
      if (!cardEl) return

      cardEl.scrollIntoView({
        behavior: shouldReduceMotion ? 'auto' : 'smooth',
        inline: 'center',
        block: 'nearest',
      })
    },
    [daftarFoto.length, shouldReduceMotion]
  )

  return (
    <section id="galeri" className="scroll-mt-20 bg-[#F3F8F4] pt-16 md:pt-20 pb-14 md:pb-20 overflow-hidden">
      {/* Header Section & Tombol Navigasi Panah Minimalis */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 md:mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-emerald-800 mb-1.5">
              Dokumentasi Operasional Lapak
            </p>
            <AnimatedHeading
              as="h2"
              text="Suasana Lapak & Bongkar Muat Harian"
              className="font-display text-3xl sm:text-4xl font-extrabold text-emerald-950 tracking-tight"
            />
            <p className="mt-2 text-base text-neutral-700 leading-relaxed">
              Dokumentasi pasokan harian dan aktivitas bongkar muat langsung di los buah Pasar Induk Kramat Jati, Jakarta Timur.
            </p>
          </div>

          {/* Kontrol Navigasi Prev / Next Aksesibel */}
          <div className="flex items-center gap-2.5 shrink-0 self-start sm:self-end">
            <span
              className="text-xs font-semibold text-emerald-950/70 tabular-nums mr-1 select-none"
              aria-live="polite"
            >
              {activeIndex + 1} / {daftarFoto.length}
            </span>

            <button
              type="button"
              onClick={() => scrollToCard(activeIndex - 1)}
              disabled={activeIndex <= 0}
              aria-label="Lihat foto dokumentasi sebelumnya"
              className="min-h-[44px] min-w-[44px] w-11 h-11 rounded-full inline-flex items-center justify-center border border-emerald-950/15 bg-white text-emerald-950 hover:bg-emerald-950 hover:text-white disabled:opacity-35 disabled:pointer-events-none transition-colors duration-150 cursor-pointer touch-manipulation focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-950"
            >
              <ChevronLeft className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => scrollToCard(activeIndex + 1)}
              disabled={activeIndex >= daftarFoto.length - 1}
              aria-label="Lihat foto dokumentasi berikutnya"
              className="min-h-[44px] min-w-[44px] w-11 h-11 rounded-full inline-flex items-center justify-center border border-emerald-950/15 bg-white text-emerald-950 hover:bg-emerald-950 hover:text-white disabled:opacity-35 disabled:pointer-events-none transition-colors duration-150 cursor-pointer touch-manipulation focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-950"
            >
              <ChevronRight className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Track Horizontal Scroll Center-Focused dengan Padding Simetris */}
      <div
        ref={trackRef}
        role="region"
        aria-label="Galeri foto dokumentasi operasional Lapak Tresnojoyo"
        tabIndex={0}
        className="relative flex items-start gap-2 sm:gap-3 lg:gap-4 overflow-x-auto snap-x snap-mandatory no-scrollbar py-2 px-[calc(50%-140px)] sm:px-[calc(50%-210px)] lg:px-[calc(50%-260px)] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-emerald-950/40"
      >
        {daftarFoto.map((foto, index) => (
          <GaleriSlideCard
            key={foto.id}
            foto={foto}
            index={index}
            isActive={index === activeIndex}
            centerOffset={layoutMetrics.centers[index] ?? index * layoutMetrics.step}
            stepDistance={layoutMetrics.step}
            scrollX={scrollX}
            shouldReduceMotion={shouldReduceMotion}
            onSelect={scrollToCard}
            setCardRef={setCardRef}
          />
        ))}
      </div>

      {/* Indikator Titik Minimalis untuk Orientasi & Pintasan Cepat */}
      <div className="mt-5 flex items-center justify-center gap-1" role="tablist" aria-label="Pilih foto dokumentasi">
        {daftarFoto.map((foto, index) => {
          const isCurrent = index === activeIndex
          return (
            <button
              key={foto.id}
              type="button"
              role="tab"
              aria-selected={isCurrent}
              aria-label={`Tampilkan foto ${index + 1}`}
              onClick={() => scrollToCard(index)}
              className="min-h-[44px] min-w-[28px] px-1.5 inline-flex items-center justify-center cursor-pointer touch-manipulation focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-950 rounded-full"
            >
              <span
                aria-hidden="true"
                className={`w-2 h-2 rounded-full bg-emerald-950 transition-[transform,opacity] duration-200 ${
                  isCurrent ? 'scale-125 opacity-100' : 'scale-90 opacity-25 hover:opacity-50'
                }`}
              />
            </button>
          )
        })}
      </div>
    </section>
  )
}
