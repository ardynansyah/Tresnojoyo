import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { getWaLink } from '../data/lapakData'

export default function StickyMobileBar() {
  const [tampilFab, setTampilFab] = useState(false)
  const shouldReduceMotion = useReducedMotion()

  useEffect(() => {
    const heroEl = document.getElementById('hero')

    if (heroEl && typeof IntersectionObserver !== 'undefined') {
      const observer = new IntersectionObserver(
        ([entry]) => {
          setTampilFab(!entry.isIntersecting && entry.boundingClientRect.top < 0)
        },
        { threshold: 0 }
      )
      observer.observe(heroEl)
      return () => observer.disconnect()
    }

    const handleScroll = () => {
      setTampilFab(window.scrollY > 320)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <AnimatePresence>
      {tampilFab && (
        <motion.a
          href={getWaLink()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat WhatsApp dengan Lapak Tresnojoyo"
          title="Chat WhatsApp"
          initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.75, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={shouldReduceMotion ? undefined : { opacity: 0, scale: 0.75, y: 16 }}
          whileHover={shouldReduceMotion ? undefined : { scale: 1.06 }}
          whileTap={shouldReduceMotion ? undefined : { scale: 0.92 }}
          transition={{ type: 'spring', stiffness: 420, damping: 26 }}
          className="fixed right-5 bottom-[calc(1.25rem+env(safe-area-inset-bottom))] z-40 md:hidden w-14 h-14 rounded-full flex items-center justify-center bg-[#15803D] hover:bg-[#166534] text-white shadow-lg shadow-black/25 ring-1 ring-black/5 transition-colors"
        >
          <svg
            viewBox="0 0 24 24"
            aria-hidden="true"
            className="w-7 h-7 fill-white"
          >
            <path d="M12.04 2C6.51 2 2.02 6.48 2.02 12c0 1.76.46 3.48 1.34 5l-1.41 5.14 5.26-1.38c1.47.8 3.12 1.22 4.82 1.22h.01c5.53 0 10.02-4.48 10.02-10S17.57 2 12.04 2zm5.82 14.21c-.25.7-1.44 1.34-2 1.42-.51.07-1.15.1-1.85-.12-.43-.14-.98-.32-1.69-.63-2.97-1.28-4.91-4.27-5.06-4.47-.15-.2-1.21-1.61-1.21-3.07 0-1.46.77-2.18 1.04-2.48.27-.3.59-.38.79-.38.2 0 .4 0 .57.01.18.01.43-.07.67.51.25.6.85 2.07.92 2.22.07.15.12.33.02.53-.1.2-.15.33-.3.5-.15.18-.31.4-.45.53-.15.15-.3.31-.13.61.18.3.78 1.29 1.68 2.09 1.15 1.03 2.13 1.35 2.43 1.5.3.15.48.13.66-.08.18-.2.76-.89.96-1.2.2-.3.4-.25.67-.15.27.1 1.74.82 2.04.97.3.15.5.22.57.35.08.13.08.73-.17 1.43z" />
          </svg>
        </motion.a>
      )}
    </AnimatePresence>
  )
}
