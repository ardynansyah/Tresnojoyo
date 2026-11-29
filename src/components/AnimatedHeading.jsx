import { Fragment, useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * Heading animasi per kata menggunakan GSAP + ScrollTrigger.
 * Aman terhadap React StrictMode via gsap.context() + ctx.revert().
 * @param {object} props
 * @param {string} props.text - Teks lengkap judul
 * @param {'h1'|'h2'|'h3'} [props.as='h2'] - Tag heading semantik
 * @param {string} [props.className=''] - Class Tailwind/CSS tambahan
 * @param {boolean} [props.triggerOnMount=false] - Jika true, animasi langsung jalan saat mount (untuk Hero)
 * @param {number} [props.delay=0] - Delay opsional dalam detik
 * @param {string} [props.id] - ID opsional elemen heading
 */
export default function AnimatedHeading({
  text,
  as = 'h2',
  className = '',
  triggerOnMount = false,
  delay = 0,
  id,
}) {
  const headingRef = useRef(null)
  const Tag = as
  const words = text.trim().split(/\s+/)

  useEffect(() => {
    const el = headingRef.current
    if (!el) return

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) {
      return
    }

    const ctx = gsap.context(() => {
      const wordNodes = el.querySelectorAll('.animated-word')
      if (!wordNodes.length) return

      const animVars = {
        yPercent: 0,
        opacity: 1,
        duration: 0.7,
        stagger: 0.045,
        ease: 'power3.out',
        delay,
        clearProps: 'transform,willChange',
      }

      if (!triggerOnMount) {
        animVars.scrollTrigger = {
          trigger: el,
          start: 'top 85%',
          once: true,
        }
      }

      gsap.fromTo(wordNodes, { yPercent: 110, opacity: 0 }, animVars)
    }, headingRef)

    return () => ctx.revert()
  }, [text, triggerOnMount, delay])

  return (
    <Tag ref={headingRef} id={id} className={className} aria-label={text}>
      {words.map((word, index) => (
        <Fragment key={`${word}-${index}`}>
          <span
            aria-hidden="true"
            className="inline-block overflow-hidden align-bottom pt-[0.08em] -mt-[0.08em] pb-[0.12em] -mb-[0.12em]"
          >
            <span className="animated-word inline-block will-change-transform">
              {word}
            </span>
          </span>
          {index < words.length - 1 ? ' ' : ''}
        </Fragment>
      ))}
    </Tag>
  )
}
