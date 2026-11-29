import { motion, useReducedMotion } from 'motion/react'
import { lapakInfo } from '../data/lapakData'

const navItems = [
  { label: 'Katalog', href: '#katalog' },
  { label: 'Galeri', href: '#galeri' },
  { label: 'Lokasi', href: '#lokasi' },
]

export default function Navbar() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <header className="bg-transparent text-white w-full">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex items-center justify-between gap-2 sm:gap-4">
        {/* Brand Wordmark (Sisi Kiri, area sentuh minimal 44px) */}
        <a href="#" className="min-h-[44px] inline-flex items-center group shrink-0">
          <span className="inline-flex items-baseline gap-1">
            <span className="font-display text-base sm:text-2xl md:text-3xl font-extrabold tracking-tight text-white transition-colors">
              {lapakInfo.namaLapak.toUpperCase()}
            </span>
            <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-[#E11D48] inline-block"></span>
          </span>
        </a>

        {/* Container Menu Navigasi Kapsul Frosted Glass (Tepat di Tengah Horizontal pada >= md) */}
        <nav
          aria-label="Navigasi utama"
          className="md:absolute md:left-1/2 md:-translate-x-1/2 flex items-center gap-3.5 sm:gap-6 md:gap-8 px-3.5 sm:px-5 md:px-6 py-0.5 md:py-2.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 shadow-lg shadow-black/10 shrink-0"
        >
          {navItems.map((item) => (
            <motion.a
              key={item.href}
              href={item.href}
              data-text={item.label}
              whileHover={shouldReduceMotion ? undefined : { scale: 1.04 }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="min-h-[44px] md:min-h-0 inline-flex flex-col items-center justify-center text-xs sm:text-sm font-medium text-white/80 hover:text-white hover:font-bold tracking-wide transition-[color,font-weight] duration-200 ease-out after:content-[attr(data-text)] after:font-bold after:h-0 after:invisible after:overflow-hidden after:select-none after:pointer-events-none"
            >
              {item.label}
            </motion.a>
          ))}
        </nav>
      </div>
    </header>
  )
}
