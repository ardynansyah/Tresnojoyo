import { useCallback, useEffect, useRef, useSyncExternalStore } from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import { WheelGesturesPlugin } from 'embla-carousel-wheel-gestures'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { fotoGaleri } from '../data/lapakData'
import AnimatedHeading from './AnimatedHeading'

const EMBLA_OPTIONS = {
  loop: true,
  align: 'center',
  skipSnaps: true,
  duration: 28,
}

const WHEEL_GESTURES_OPTIONS = {
  forceWheelAxis: 'x',
}

const MIN_SCALE = 0.88
const MIN_OPACITY = 0.55

export default function Galeri() {
  const [emblaRef, emblaApi] = useEmblaCarousel(EMBLA_OPTIONS, [
    WheelGesturesPlugin(WHEEL_GESTURES_OPTIONS),
  ])
  const tweenNodesRef = useRef([])

  const subscribeSelectedSnap = useCallback(
    (onStoreChange) => {
      if (!emblaApi) return () => {}
      emblaApi.on('select', onStoreChange).on('reInit', onStoreChange)
      return () => {
        emblaApi.off('select', onStoreChange).off('reInit', onStoreChange)
      }
    },
    [emblaApi]
  )

  const selectedIndex = useSyncExternalStore(
    subscribeSelectedSnap,
    () => (emblaApi ? emblaApi.selectedScrollSnap() : 0),
    () => 0
  )

  const tweenScale = useCallback((api) => {
    if (!api) return

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const engine = api.internalEngine()
    const scrollProgress = api.scrollProgress()
    const snapList = api.scrollSnapList()
    const snapStep = snapList.length > 1 ? Math.abs(snapList[1] - snapList[0]) : 1

    snapList.forEach((scrollSnap, snapIndex) => {
      const slidesInSnap = engine.slideRegistry[snapIndex] ?? [snapIndex]

      slidesInSnap.forEach((slideIndex) => {
        const frameNode = tweenNodesRef.current[slideIndex]
        if (!frameNode) return

        if (prefersReduced) {
          frameNode.style.transform = 'scale(1)'
          frameNode.style.opacity = '1'
          return
        }

        let diffToTarget = scrollSnap - scrollProgress

        if (engine.options.loop) {
          engine.slideLooper.loopPoints.forEach((loopItem) => {
            const target = loopItem.target()

            if (slideIndex === loopItem.index && target !== 0) {
              const sign = Math.sign(target)

              if (sign === -1) {
                diffToTarget = scrollSnap - (1 + scrollProgress)
              }
              if (sign === 1) {
                diffToTarget = scrollSnap + (1 - scrollProgress)
              }
            }
          })
        }

        const normalizedDistance = Math.min(Math.abs(diffToTarget) / snapStep, 1)
        const scale = 1 - normalizedDistance * (1 - MIN_SCALE)
        const opacity = 1 - normalizedDistance * (1 - MIN_OPACITY)

        frameNode.style.transform = `scale(${scale.toFixed(4)})`
        frameNode.style.opacity = opacity.toFixed(4)
      })
    })
  }, [])

  useEffect(() => {
    if (!emblaApi) return

    tweenScale(emblaApi)

    emblaApi
      .on('reInit', tweenScale)
      .on('scroll', tweenScale)
      .on('select', tweenScale)
      .on('slideFocus', tweenScale)

    return () => {
      emblaApi
        .off('reInit', tweenScale)
        .off('scroll', tweenScale)
        .off('select', tweenScale)
        .off('slideFocus', tweenScale)
    }
  }, [emblaApi, tweenScale])

  const handlePrev = useCallback(() => {
    if (!emblaApi) return
    emblaApi.scrollPrev()
  }, [emblaApi])

  const handleNext = useCallback(() => {
    if (!emblaApi) return
    emblaApi.scrollNext()
  }, [emblaApi])

  const handleSlideClick = useCallback(
    (index) => {
      if (!emblaApi) return
      if (typeof emblaApi.clickAllowed === 'function' && !emblaApi.clickAllowed()) {
        return
      }
      if (index !== emblaApi.selectedScrollSnap()) {
        emblaApi.scrollTo(index)
      }
    },
    [emblaApi]
  )

  const handleDotClick = useCallback(
    (index) => {
      if (!emblaApi) return
      emblaApi.scrollTo(index)
    },
    [emblaApi]
  )

  return (
    <section id="galeri" className="scroll-mt-20 bg-[#F3F8F4] pt-16 md:pt-20 pb-14 md:pb-20 overflow-hidden">
      {/* Header Section & Kontrol Navigasi Sebelumnya / Berikutnya */}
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

          {/* Kontrol Navigasi Minimalis & Aksesibel */}
          <div className="flex items-center gap-2.5 shrink-0 self-start sm:self-end">
            <span
              className="text-xs font-semibold text-emerald-950/70 tabular-nums mr-1 select-none"
              aria-live="polite"
            >
              {selectedIndex + 1} / {fotoGaleri.length}
            </span>

            <button
              type="button"
              onClick={handlePrev}
              aria-label="Foto dokumentasi sebelumnya"
              className="min-h-[44px] min-w-[44px] w-11 h-11 rounded-full inline-flex items-center justify-center border border-emerald-950/15 bg-white text-emerald-950 hover:bg-emerald-950 hover:text-white transition-colors duration-150 cursor-pointer touch-manipulation focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-950"
            >
              <ChevronLeft className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Foto dokumentasi berikutnya"
              className="min-h-[44px] min-w-[44px] w-11 h-11 rounded-full inline-flex items-center justify-center border border-emerald-950/15 bg-white text-emerald-950 hover:bg-emerald-950 hover:text-white transition-colors duration-150 cursor-pointer touch-manipulation focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-950"
            >
              <ChevronRight className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Embla Viewport & Track (data-lenis-prevent-horizontal & touch-pan-y agar deltaX menggeser slide dan deltaY tetap menggulir halaman) */}
      <div
        ref={emblaRef}
        data-lenis-prevent-horizontal
        className="embla__viewport overflow-hidden overscroll-x-contain cursor-grab active:cursor-grabbing select-none"
        role="region"
        aria-roledescription="carousel"
        aria-label="Galeri foto dokumentasi operasional Lapak Tresnojoyo"
      >
        <div className="embla__container flex touch-pan-y pinch-zoom">
          {fotoGaleri.map((foto, index) => {
            const isSelected = index === selectedIndex
            return (
              <div
                key={foto.id}
                className="embla__slide flex-[0_0_80%] sm:flex-[0_0_440px] lg:flex-[0_0_560px] min-w-0 px-1.5 sm:px-2.5"
              >
                <figure
                  onClick={() => handleSlideClick(index)}
                  className={`flex flex-col select-none ${
                    isSelected ? 'cursor-grab active:cursor-grabbing' : 'cursor-pointer'
                  }`}
                >
                  {/* Image Frame Wrapper: hanya frame gambar yang menerima scale & opacity 60fps tanpa CSS transition */}
                  <div
                    ref={(el) => {
                      tweenNodesRef.current[index] = el
                    }}
                    className="aspect-[4/3] sm:aspect-[16/10] w-full overflow-hidden rounded-2xl bg-white border border-emerald-950/10 shadow-md shadow-emerald-950/5 origin-center will-change-[transform,opacity]"
                  >
                    <img
                      src={foto.src}
                      alt={foto.alt || foto.caption}
                      width={foto.width}
                      height={foto.height}
                      className={`w-full h-full object-cover ${foto.objectPosition || 'object-center'}`}
                      loading="lazy"
                      decoding="async"
                      draggable={false}
                    />
                  </div>

                  {/* Teks Caption Terpisah: hanya transisi opacity agar tipografi tetap tajam & rata */}
                  <figcaption
                    className={`mt-3 px-2 text-center text-xs sm:text-sm font-medium text-neutral-800 leading-relaxed transition-opacity duration-200 ${
                      isSelected ? 'opacity-100' : 'opacity-60'
                    }`}
                  >
                    {foto.caption}
                  </figcaption>
                </figure>
              </div>
            )
          })}
        </div>
      </div>

      {/* Indikator Posisi Slide Minimalis */}
      <div
        className="mt-5 flex items-center justify-center gap-1"
        role="tablist"
        aria-label="Pilih slide foto dokumentasi"
      >
        {fotoGaleri.map((foto, index) => {
          const isCurrent = index === selectedIndex
          return (
            <button
              key={foto.id}
              type="button"
              role="tab"
              aria-selected={isCurrent}
              aria-label={`Tampilkan foto ${index + 1}`}
              onClick={() => handleDotClick(index)}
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
