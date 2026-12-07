import { Fragment, useEffect, useRef, useState } from 'react'

/**
 * Heading animasi per kata ringan berbasis IntersectionObserver + CSS transition.
 * Ketika `triggerOnMount` atau `disableAnimation` aktif (mis. Hero H1),
 * teks langsung dirender terlihat (opacity: 1) tanpa animasi JS agar FCP/LCP instan.
 *
 * @param {object} props
 * @param {string} props.text - Teks lengkap judul
 * @param {'h1'|'h2'|'h3'} [props.as='h2'] - Tag heading semantik
 * @param {string} [props.className=''] - Class Tailwind/CSS tambahan
 * @param {boolean} [props.triggerOnMount=false] - Jika true, tampil langsung tanpa menyembunyikan teks
 * @param {boolean} [props.disableAnimation=false] - Jika true, render heading statis tanpa animasi masuk
 * @param {number} [props.delay=0] - Delay opsional dalam detik
 * @param {string} [props.id] - ID opsional elemen heading
 */
export default function AnimatedHeading({
  text,
  as = 'h2',
  className = '',
  triggerOnMount = false,
  disableAnimation = false,
  delay = 0,
  id,
}) {
  const headingRef = useRef(null)
  const isInstant = triggerOnMount || disableAnimation
  const [isVisible, setIsVisible] = useState(() => {
    if (isInstant) return true
    if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') return true
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches
  })
  const Tag = as

  useEffect(() => {
    if (isVisible) return

    const el = headingRef.current
    if (!el || typeof IntersectionObserver === 'undefined') return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { rootMargin: '0px 0px -12% 0px', threshold: 0.01 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [isVisible])

  if (isInstant) {
    return (
      <Tag id={id} className={className}>
        {text}
      </Tag>
    )
  }

  const words = text.trim().split(/\s+/)

  return (
    <Tag ref={headingRef} id={id} className={className} aria-label={text}>
      {words.map((word, index) => (
        <Fragment key={`${word}-${index}`}>
          <span
            aria-hidden="true"
            className="inline-block overflow-hidden align-bottom pt-[0.08em] -mt-[0.08em] pb-[0.12em] -mb-[0.12em]"
          >
            <span
              style={{
                transitionDelay: `${Math.round((delay + index * 0.045) * 1000)}ms`,
                transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
              }}
              className={`inline-block transition-[transform,opacity] duration-700 motion-reduce:transition-none motion-reduce:translate-y-0 motion-reduce:opacity-100 ${
                isVisible ? 'translate-y-0 opacity-100' : 'translate-y-[110%] opacity-0'
              }`}
            >
              {word}
            </span>
          </span>
          {index < words.length - 1 ? ' ' : ''}
        </Fragment>
      ))}
    </Tag>
  )
}
