import { useEffect, useRef, useState } from 'react'
import { lapakInfo } from '../data/lapakData'

const navItems = [
  { label: 'Katalog', href: '#katalog' },
  { label: 'Galeri', href: '#galeri' },
  { label: 'Lokasi', href: '#lokasi' },
]

function WatermelonIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="w-6 h-6"
    >
      {/* Kulit luar hijau tua */}
      <path
        d="M3.2 9.5C3.2 15.1 7.2 19.5 12 19.5C16.8 19.5 20.8 15.1 20.8 9.5"
        stroke="#15803D"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      {/* Lapisan kulit dalam hijau pucat */}
      <path
        d="M4.6 9.5C4.6 14.1 7.9 17.7 12 17.7C16.1 17.7 19.4 14.1 19.4 9.5"
        stroke="#DCFCE7"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      {/* Daging buah merah/koral */}
      <path
        d="M5.4 9.2H18.6C18.3 13.4 15.5 16.7 12 16.7C8.5 16.7 5.7 13.4 5.4 9.2Z"
        fill="#FB7185"
      />
      {/* Aksen bagian atas daging semangka lebih pekat */}
      <path
        d="M6.4 9.2H17.6C17.2 12.1 14.8 14.4 12 14.4C9.2 14.4 6.8 12.1 6.4 9.2Z"
        fill="#F43F5E"
      />
      {/* Detail biji kecil */}
      <circle cx="9.3" cy="11.2" r="0.7" fill="#18181B" />
      <circle cx="12" cy="12.5" r="0.7" fill="#18181B" />
      <circle cx="14.7" cy="11.2" r="0.7" fill="#18181B" />
    </svg>
  )
}

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('')
  const mobileMenuRef = useRef(null)

  // Tutup dropdown saat klik/tap di luar area menu atau menekan Escape
  useEffect(() => {
    if (!isOpen) return

    const handleOutsidePointer = (event) => {
      if (mobileMenuRef.current && !mobileMenuRef.current.contains(event.target)) {
        setIsOpen(false)
      }
    }

    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        setIsOpen(false)
      }
    }

    document.addEventListener('pointerdown', handleOutsidePointer)
    document.addEventListener('keydown', handleEscape)

    return () => {
      document.removeEventListener('pointerdown', handleOutsidePointer)
      document.removeEventListener('keydown', handleEscape)
    }
  }, [isOpen])

  // Pantau section yang sedang aktif di viewport
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return

    const sectionIds = ['hero', 'katalog', 'galeri', 'lokasi']
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean)

    if (!elements.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id
            setActiveSection(id === 'hero' ? '' : `#${id}`)
          }
        })
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
    )

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const handleLinkClick = (href) => {
    setActiveSection(href)
    setIsOpen(false)
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 lg:px-10 py-3.5 md:py-4 pointer-events-none">
      <div className="max-w-7xl mx-auto flex items-center justify-between md:grid md:grid-cols-3 md:items-center">
        {/* Kiri: Brand Wordmark Pill agar tetap kontras di atas latar gelap maupun terang */}
        <a
          href="#"
          onClick={() => handleLinkClick('')}
          className="pointer-events-auto justify-self-start min-h-[44px] inline-flex items-center rounded-full bg-[#122B1E]/75 backdrop-blur-md border border-white/15 shadow-lg shadow-black/15 px-4 sm:px-5 py-1.5 group shrink-0"
        >
          <span className="inline-flex items-baseline gap-1 leading-none">
            <span className="font-display text-base sm:text-xl md:text-2xl font-extrabold tracking-tight text-white leading-none">
              {lapakInfo.namaLapak.toUpperCase()}
            </span>
            <span
              aria-hidden="true"
              className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-[#D9383A] inline-block"
            />
          </span>
        </a>

        {/* Tengah Desktop (md+): Kapsul Kaca Transparan Terpusat */}
        <nav
          aria-label="Navigasi utama"
          className="hidden md:flex justify-self-center pointer-events-auto items-center gap-8 px-6 py-2.5 rounded-full bg-[#122B1E]/75 backdrop-blur-md border border-white/15 shadow-lg shadow-black/15 shrink-0"
        >
          {navItems.map((item) => {
            const isActive = activeSection === item.href
            return (
              <a
                key={item.href}
                href={item.href}
                data-text={item.label}
                onClick={() => handleLinkClick(item.href)}
                className={`inline-flex flex-col items-center justify-center text-sm tracking-wide transition-[color,font-weight,transform] duration-200 ease-out motion-safe:hover:scale-105 motion-safe:active:scale-95 after:content-[attr(data-text)] after:font-bold after:h-0 after:invisible after:overflow-hidden after:select-none after:pointer-events-none ${
                  isActive
                    ? 'font-bold text-white'
                    : 'font-medium text-white/80 hover:text-white hover:font-bold'
                }`}
              >
                {item.label}
              </a>
            )
          })}
        </nav>

        {/* Spacer Kanan Desktop untuk menjaga simetri 3 kolom */}
        <div className="hidden md:block" aria-hidden="true" />

        {/* Kanan Mobile (< md): Tombol Ikon Semangka & Dropdown Menu Kaca Transparan */}
        <div ref={mobileMenuRef} className="relative md:hidden pointer-events-auto">
          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-label={isOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            aria-expanded={isOpen}
            aria-controls="mobile-nav-menu"
            className={`min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full bg-[#122B1E]/75 backdrop-blur-md border border-white/20 p-2.5 shadow-lg shadow-black/15 cursor-pointer transition-transform duration-200 motion-safe:hover:scale-105 motion-safe:active:scale-90 ${
              isOpen ? 'motion-safe:rotate-12' : 'motion-safe:hover:-rotate-6'
            }`}
          >
            <WatermelonIcon />
          </button>

          {isOpen && (
            <nav
              id="mobile-nav-menu"
              aria-label="Navigasi seluler"
              className="dropdown-menu-enter absolute right-0 top-full mt-2.5 w-52 bg-[#122B1E]/90 backdrop-blur-xl border border-white/15 rounded-2xl shadow-2xl p-2 flex flex-col gap-1 origin-top-right"
            >
              {navItems.map((item) => {
                const isActive = activeSection === item.href
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => handleLinkClick(item.href)}
                    className={`min-h-[44px] w-full px-4 py-2.5 rounded-xl flex items-center justify-between text-sm transition-[color,background-color,font-weight] duration-150 hover:bg-white/10 hover:text-white hover:font-bold ${
                      isActive
                        ? 'bg-white/10 text-white font-bold'
                        : 'text-white/85 font-medium'
                    }`}
                  >
                    <span>{item.label}</span>
                    <span
                      aria-hidden="true"
                      className={`w-2 h-2 rounded-full transition-opacity ${
                        isActive
                          ? 'bg-[#15803D] opacity-100'
                          : 'bg-white/40 opacity-0'
                      }`}
                    />
                  </a>
                )
              })}
            </nav>
          )}
        </div>
      </div>
    </header>
  )
}
