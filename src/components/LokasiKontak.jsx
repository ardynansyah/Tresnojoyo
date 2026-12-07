import { useEffect, useRef, useState } from 'react'
import { Check, Copy, ExternalLink, Lock, MapPin, MessageCircle, Move } from 'lucide-react'
import { lapakInfo, getWaLink } from '../data/lapakData'
import AnimatedHeading from './AnimatedHeading'

const ALAMAT_RINGKAS =
  'Pasar Induk Kramat Jati, Los D. 194, Jl. Raya Bogor KM. 20, Jakarta Timur 13540'

const ALAMAT_SALIN_LENGKAP =
  'Lapak Tresnojoyo — Pasar Induk Kramat Jati, Los D. 194, Jl. Raya Bogor No.KM. 20, Kota Jakarta Timur, DKI Jakarta 13540 (Plus Code: PV39+J7 Kp. Tengah)'

export default function LokasiKontak() {
  const [sudahSalin, setSudahSalin] = useState(false)
  const [petaAktifMobile, setPetaAktifMobile] = useState(false)
  const salinTimerRef = useRef(null)
  const petaContainerRef = useRef(null)

  useEffect(() => {
    return () => {
      if (salinTimerRef.current) {
        clearTimeout(salinTimerRef.current)
      }
    }
  }, [])

  // Kembalikan guard scroll peta di mobile/tablet saat pengguna mengetuk area luar atau menekan Escape
  useEffect(() => {
    if (!petaAktifMobile) return

    const handleOutsidePointer = (event) => {
      if (petaContainerRef.current && !petaContainerRef.current.contains(event.target)) {
        setPetaAktifMobile(false)
      }
    }

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setPetaAktifMobile(false)
      }
    }

    document.addEventListener('pointerdown', handleOutsidePointer)
    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('pointerdown', handleOutsidePointer)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [petaAktifMobile])

  const handleSalinAlamat = async () => {
    if (!navigator?.clipboard?.writeText) return

    try {
      await navigator.clipboard.writeText(ALAMAT_SALIN_LENGKAP)
      setSudahSalin(true)
      if (salinTimerRef.current) {
        clearTimeout(salinTimerRef.current)
      }
      salinTimerRef.current = setTimeout(() => setSudahSalin(false), 2200)
    } catch {
      // Abaikan jika izin clipboard ditolak browser
    }
  }

  return (
    <section id="lokasi" className="scroll-mt-24 bg-white py-14 sm:py-16 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Asymmetric Grid 5:7 — Proporsi Compact & Peta Landscape Lega (~480px-510px di Desktop) */}
        <div className="bg-emerald-950 text-white rounded-[28px] sm:rounded-[36px] overflow-hidden grid grid-cols-1 lg:grid-cols-12 lg:min-h-[490px] shadow-xl shadow-emerald-950/10">

          {/* Panel Kiri (5 Kolom): Hierarki Informasi Ringkas & Single Dominant CTA */}
          <div className="lg:col-span-5 p-6 sm:p-8 lg:p-9 flex flex-col justify-between gap-6">
            <div className="space-y-5">
              {/* Header Panel */}
              <div>
                <span className="text-neutral-300 font-semibold uppercase tracking-widest text-xs mb-1.5 block">
                  Lokasi &amp; Pemesanan
                </span>
                <AnimatedHeading
                  as="h2"
                  text="Kunjungi Langsung Lapak Kami"
                  className="font-display text-2xl sm:text-3xl font-extrabold text-white tracking-tight leading-tight"
                />
              </div>

              {/* Blok Alamat, Patokan & Utilitas Terpadu */}
              <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-4">
                <div className="flex items-start gap-2.5">
                  <MapPin
                    className="w-4 h-4 text-neutral-300 shrink-0 mt-0.5"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <p className="text-sm sm:text-[15px] text-white font-medium leading-snug">
                      {ALAMAT_RINGKAS}
                    </p>
                    <p className="text-xs text-neutral-300 mt-1 leading-normal">
                      Patokan: <span className="text-neutral-200 font-medium">{lapakInfo.patokanLokasi}</span>
                    </p>
                  </div>
                </div>

                {/* Inline Subtle Actions (Tidak Bersaing dengan CTA Utama) */}
                <div className="mt-3 pt-2.5 border-t border-white/10 flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={handleSalinAlamat}
                    className="min-h-[38px] inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-neutral-200 hover:text-white hover:bg-white/[0.08] transition-colors cursor-pointer touch-manipulation focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    {sudahSalin ? (
                      <Check className="w-3.5 h-3.5 text-white shrink-0" strokeWidth={2} aria-hidden="true" />
                    ) : (
                      <Copy className="w-3.5 h-3.5 text-neutral-300 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                    )}
                    <span>{sudahSalin ? 'Alamat Tersalin' : 'Salin Alamat'}</span>
                  </button>

                  <span className="text-white/15 select-none" aria-hidden="true">
                    |
                  </span>

                  <a
                    href={lapakInfo.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[38px] inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-neutral-200 hover:text-white hover:bg-white/[0.08] transition-colors touch-manipulation focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    <ExternalLink className="w-3.5 h-3.5 text-neutral-300 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                    <span>Buka Google Maps</span>
                  </a>

                  <span role="status" aria-live="polite" className="sr-only">
                    {sudahSalin ? 'Alamat Tersalin' : ''}
                  </span>
                </div>
              </div>

              {/* Metadata 2 Kolom Sejajar (Jam Operasional & Kontak Langsung) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <p className="text-xs uppercase tracking-wider text-neutral-300 font-medium mb-1">
                    Jam Operasional
                  </p>
                  <p className="text-sm font-semibold text-white leading-snug">
                    24 Jam Nonstop
                  </p>
                  <p className="text-xs text-neutral-300 mt-0.5 leading-snug">
                    Buka setiap hari
                  </p>
                </div>

                <div className="sm:border-l sm:border-white/10 sm:pl-4">
                  <p className="text-xs uppercase tracking-wider text-neutral-300 font-medium mb-1">
                    Kontak Langsung
                  </p>
                  <p className="text-sm font-semibold text-white leading-snug tabular-nums">
                    {lapakInfo.nomorTampil}
                  </p>
                  <p className="text-xs text-neutral-300 mt-0.5 leading-snug">
                    {lapakInfo.namaPemilik}
                  </p>
                </div>
              </div>
            </div>

            {/* Single Dominant Primary CTA (WCAG AA #15803D -> #166534) */}
            <div>
              <a
                href={getWaLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 rounded-full bg-[#15803D] hover:bg-[#166534] active:scale-[0.99] text-white text-sm sm:text-base font-bold px-6 py-3 transition-[background-color,transform] duration-150 shadow-sm text-center touch-manipulation cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <MessageCircle className="w-4 h-4 shrink-0" strokeWidth={2} aria-hidden="true" />
                <span>Chat WhatsApp Sekarang</span>
              </a>
            </div>
          </div>

          {/* Panel Kanan (7 Kolom): Google Maps Landscape & Guard Anti-Scroll-Trap Mobile/Tablet */}
          <div
            ref={petaContainerRef}
            className="relative lg:col-span-7 w-full h-[280px] sm:h-[340px] lg:h-auto lg:min-h-[490px] bg-neutral-900"
          >
            <iframe
              src={lapakInfo.mapsEmbedUrl}
              className={`w-full h-full border-0 ${
                petaAktifMobile ? 'pointer-events-auto' : 'pointer-events-none lg:pointer-events-auto'
              }`}
              title="Peta Lokasi Lapak Grosir Semangka Tresnojoyo (PV39+J7 Kp. Tengah, Pasar Induk Kramat Jati)"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />

            {/* Guard Tap-to-Interact khusus Mobile & Tablet (< lg) agar bebas Scroll Trap */}
            {!petaAktifMobile ? (
              <div className="lg:hidden absolute inset-0 flex items-end justify-center p-4 bg-gradient-to-t from-black/35 via-transparent to-transparent pointer-events-none">
                <button
                  type="button"
                  onClick={() => setPetaAktifMobile(true)}
                  className="pointer-events-auto min-h-[44px] inline-flex items-center justify-center gap-2 rounded-full bg-emerald-950/90 hover:bg-emerald-950 text-white text-xs font-semibold px-4 py-2 border border-white/20 shadow-md backdrop-blur-sm transition-colors cursor-pointer touch-manipulation focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <Move className="w-3.5 h-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                  <span>Ketuk untuk geser peta</span>
                </button>
              </div>
            ) : (
              <div className="lg:hidden absolute bottom-3 right-3 z-10">
                <button
                  type="button"
                  onClick={() => setPetaAktifMobile(false)}
                  className="min-h-[40px] inline-flex items-center justify-center gap-1.5 rounded-full bg-emerald-950/90 hover:bg-emerald-950 text-white text-xs font-semibold px-3.5 py-2 border border-white/20 shadow-md backdrop-blur-sm transition-colors cursor-pointer touch-manipulation focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <Lock className="w-3.5 h-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                  <span>Kunci peta</span>
                </button>
              </div>
            )}
          </div>

        </div>

      </div>
    </section>
  )
}
