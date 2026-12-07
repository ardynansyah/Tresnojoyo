import { useReducedMotion } from 'motion/react'
import { varianSemangka, getWaLink } from '../data/lapakData'
import AnimatedHeading from './AnimatedHeading'

export default function Katalog() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section id="katalog" className="scroll-mt-0 bg-white pt-16 md:pt-20 pb-14 md:pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header Section Rata Kiri Ringkas & Proporsional */}
        <div className="max-w-2xl mb-8 md:mb-10">
          <p className="text-xs font-bold uppercase tracking-widest text-emerald-800 mb-1.5">
            Pilihan Varietas Unggulan
          </p>
          <AnimatedHeading
            as="h2"
            text="Katalog Semangka Pilihan"
            className="font-display text-3xl sm:text-4xl font-extrabold text-emerald-950 tracking-tight"
          />
          <p className="mt-2 text-base text-neutral-700 leading-relaxed">
            Pasokan rutin siap kirim dalam kuantitas tonase truk maupun partai eceran dengan jaminan sortir manis dan segar.
          </p>
        </div>

        {/* Grid 3 Kolom Varian Sejajar Presisi */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {varianSemangka.map((varian) => (
            <article
              key={varian.id}
              className={`group bg-[#F3F8F4] rounded-2xl p-5 flex flex-col h-full border border-emerald-950/10 hover:border-emerald-950/20 transition-[transform,border-color] duration-200 ${
                shouldReduceMotion ? '' : 'hover:-translate-y-0.5'
              }`}
            >
              {/* Bingkai Foto Rasio 4:3 Terkunci ke Tumpukan & Belahan Buah */}
              <div className="aspect-[4/3] w-full overflow-hidden rounded-xl mb-4 bg-white">
                <img
                  src={varian.gambar}
                  alt={varian.nama}
                  width={varian.width}
                  height={varian.height}
                  className={`w-full h-full object-cover object-[50%_82%] transition-transform duration-500 will-change-transform ${
                    shouldReduceMotion ? '' : 'group-hover:scale-[1.03]'
                  }`}
                  loading="lazy"
                  decoding="async"
                />
              </div>

              {/* Konten Kartu: Baseline Judul, Grade, & Deskripsi Sejajar */}
              <div className="flex-1 flex flex-col">
                <h3 className="font-display text-lg xl:text-xl font-bold tracking-tight text-emerald-950 leading-snug">
                  {varian.nama}
                </h3>

                <p className="text-sm font-semibold text-neutral-800 mt-1 tabular-nums">
                  {varian.spesifikasi}
                </p>

                <p className="text-neutral-700 text-sm leading-relaxed mt-2">
                  {varian.deskripsi}
                </p>

                <div className="mt-auto pt-4">
                  <div className="pt-3 border-t border-emerald-950/10">
                    <p className="text-xs font-semibold text-neutral-800 uppercase tracking-wider mb-1">
                      Cocok Untuk:
                    </p>
                    <p className="text-sm text-neutral-700 leading-normal">
                      {varian.kecocokanUsaha.join(' • ')}
                    </p>
                  </div>

                  <a
                    href={getWaLink(
                      `Halo Pak, saya mau tanya ketersediaan stok & harga untuk ${varian.nama} hari ini.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 w-full min-h-[44px] inline-flex items-center justify-center rounded-full bg-[#15803D] hover:bg-[#166534] active:scale-[0.98] text-white text-sm font-bold py-2.5 px-4 text-center transition-[background-color,transform] duration-150"
                  >
                    Tanya Stok Varian Ini
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  )
}
