import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#FDFBF7] pattern-dots">
      <div className="pointer-events-none absolute -right-20 top-10 h-48 w-48 rounded-full bg-emerald/5 blur-3xl sm:-right-32 sm:top-20 sm:h-96 sm:w-96" />
      <div className="pointer-events-none absolute -left-10 bottom-0 h-40 w-40 rounded-full bg-[#e8d48b]/20 blur-3xl sm:-left-20 sm:h-72 sm:w-72" />

      <div className="section-container relative grid items-center gap-8 py-10 sm:gap-10 sm:py-14 lg:grid-cols-2 lg:gap-12 lg:py-20">
        <div className="relative mx-auto w-full max-w-md lg:order-2 lg:max-w-none">
          <div className="absolute -inset-3 rounded-[1.5rem] bg-gradient-to-br from-emerald/10 via-transparent to-[#e8d48b]/30 sm:-inset-6 sm:rounded-[2.5rem]" />
          <div className="relative overflow-hidden rounded-2xl border border-white/60 shadow-[0_20px_40px_-12px_rgba(13,79,60,0.25)] sm:rounded-[2rem] sm:shadow-[0_32px_64px_-16px_rgba(13,79,60,0.25)]">
            <Image
              src="https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=800&q=85"
              alt="Pasangan bahagia melihat undangan digital di smartphone"
              width={640}
              height={800}
              className="aspect-[4/5] w-full object-cover object-center"
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-emerald-deep/50 via-transparent to-transparent sm:from-emerald-deep/40" />

            <div className="absolute bottom-3 left-3 right-3 flex justify-center gap-2 sm:bottom-6 sm:left-6 sm:right-6 sm:gap-3">
              <div className="w-[36%] overflow-hidden rounded-lg border-2 border-white/90 bg-white shadow-lg sm:w-[38%] sm:rounded-xl sm:shadow-xl">
                <Image
                  src="https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=200&q=80"
                  alt="Preview undangan Rustic Vineyard"
                  width={120}
                  height={200}
                  className="aspect-[9/16] w-full object-cover"
                />
              </div>
              <div className="w-[36%] -translate-y-2 overflow-hidden rounded-lg border-2 border-[#d4af37]/80 bg-white shadow-xl sm:w-[38%] sm:-translate-y-4 sm:rounded-xl sm:shadow-2xl">
                <Image
                  src="https://images.unsplash.com/photo-1519741497674-611481863552?w=200&q=80"
                  alt="Preview undangan Urban Chic"
                  width={120}
                  height={200}
                  className="aspect-[9/16] w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-5 sm:space-y-6 lg:order-1 lg:space-y-8">
          <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-emerald/15 bg-white/80 px-3 py-1 text-xs font-medium text-emerald shadow-sm backdrop-blur-sm sm:px-4 sm:py-1.5 sm:text-sm">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#c9a227]" />
            <span className="truncate">Platform Undangan Digital Terpercaya</span>
          </div>

          <h1 className="font-serif text-[1.75rem] font-bold leading-[1.12] tracking-tight text-[#1a2420] min-[400px]:text-3xl sm:text-4xl sm:leading-[1.08] lg:text-[3.25rem]">
            Sebarkan Bahagia Anda{" "}
            <span className="italic text-emerald">Secara Digital</span>
          </h1>

          <p className="max-w-lg text-base leading-relaxed text-[#5c656d] sm:text-lg">
            Bebaskan Kreativitas Anda: Undangan Digital Premium & Hemat Tanpa
            Kompromi.
          </p>

          <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4 sm:pt-2">
            <Link
              href="#desain-tematik"
              className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border-2 border-[#d4af37] bg-emerald px-6 py-3.5 text-sm font-semibold text-white shadow-[0_8px_30px_rgba(20,107,82,0.35)] transition-all hover:bg-emerald-light sm:w-auto sm:px-10 sm:py-4 sm:text-base"
            >
              Mulai Desain Anda
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
            <Link
              href="#galeri"
              className="w-full py-2 text-center text-sm font-medium text-[#2c3338] underline-offset-4 transition hover:text-emerald hover:underline sm:w-auto sm:py-0 sm:text-base"
            >
              Jelajahi Galeri Tematik
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-4 border-t border-emerald/10 pt-6 sm:flex sm:items-center sm:gap-6 sm:pt-8">
            <div>
              <p className="font-serif text-2xl font-bold text-emerald-deep sm:text-3xl">12.000+</p>
              <p className="text-xs text-[#5c656d] sm:text-sm">Undangan terkirim</p>
            </div>
            <div className="hidden h-12 w-px bg-emerald/15 sm:block" />
            <div className="border-l border-emerald/10 pl-4 sm:border-0 sm:pl-0">
              <p className="font-serif text-2xl font-bold text-emerald-deep sm:text-3xl">4.9</p>
              <p className="text-xs text-[#5c656d] sm:text-sm">Rating terverifikasi</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
