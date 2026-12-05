import { useReducedMotion } from 'motion/react'
import { fotoGaleri } from '../data/lapakData'
import AnimatedHeading from './AnimatedHeading'

function GaleriCard({ foto, frameClass, shouldReduceMotion }) {
  return (
    <figure className="group flex flex-col h-full">
      <div
        className={`${frameClass} w-full overflow-hidden rounded-2xl bg-white border border-emerald-950/10`}
      >
        <img
          src={foto.src}
          alt={foto.alt || foto.caption}
          className={`w-full h-full object-cover ${foto.objectPosition || 'object-center'} transition-transform duration-500 will-change-transform ${
            shouldReduceMotion ? '' : 'group-hover:scale-[1.03]'
          }`}
          loading="lazy"
          decoding="async"
        />
      </div>
      <figcaption className="text-sm font-medium text-neutral-800 mt-2.5 leading-relaxed">
        {foto.caption}
      </figcaption>
    </figure>
  )
}

export default function Galeri() {
  const shouldReduceMotion = useReducedMotion()
  const [fotoSuasana, fotoPapan, ...fotoGridBawah] = fotoGaleri

  return (
    <section id="galeri" className="scroll-mt-0 bg-[#F3F8F4] pt-16 md:pt-20 pb-14 md:pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header Section Rata Kiri Ringkas & Proporsional */}
        <div className="max-w-2xl mb-8 md:mb-10">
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

        {/* Baris 1 Bento Grid (7 + 5 Kolom, Tinggi Foto Sejajar Presisi) */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch">
          {fotoSuasana && (
            <div className="md:col-span-7">
              <GaleriCard
                foto={fotoSuasana}
                frameClass="aspect-[16/10] md:aspect-auto md:h-[220px] lg:h-[290px] xl:h-[340px]"
                shouldReduceMotion={shouldReduceMotion}
              />
            </div>
          )}

          {fotoPapan && (
            <div className="md:col-span-5">
              <GaleriCard
                foto={fotoPapan}
                frameClass="aspect-[16/10] md:aspect-auto md:h-[220px] lg:h-[290px] xl:h-[340px]"
                shouldReduceMotion={shouldReduceMotion}
              />
            </div>
          )}
        </div>

        {/* Baris 2 Bento Grid (4 Kartu Simetris Rasio Terkunci 4:3) */}
        <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
          {fotoGridBawah.map((foto) => (
            <GaleriCard
              key={foto.id}
              foto={foto}
              frameClass="aspect-[4/3]"
              shouldReduceMotion={shouldReduceMotion}
            />
          ))}
        </div>

      </div>
    </section>
  )
}
