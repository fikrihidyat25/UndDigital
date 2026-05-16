const testimonials = [
  {
    quote:
      "Undangannya cantik banget dan hemat biaya! Tamu-tamu kami suka banget desainnya, banyak yang bilang lebih elegan dari undangan kertas.",
    name: "Rachael",
    event: "Pernikahan di Bandung",
    avatar: "R",
    verified: true,
  },
  {
    quote:
      "RSVP online-nya membantu banget — kami langsung tahu siapa yang datang tanpa repot tanya satu-satu di grup WhatsApp.",
    name: "Sari & Dimas",
    event: "Resepsi Jakarta Selatan",
    avatar: "S",
    verified: true,
  },
  {
    quote:
      "Tim supportnya responsif. Template Javanese Heritage-nya pas banget buat acara adat kami. Highly recommended!",
    name: "Budi Santoso",
    event: "Pernikahan adat Jogja",
    avatar: "B",
    verified: true,
  },
  {
    quote:
      "Prosesnya gampang banget! Dari pilih template sampai kirim ke tamu cuma beberapa jam. Tamu pada kagum sama tampilannya.",
    name: "Maya & Rizky",
    event: "Pernikahan di Surabaya",
    avatar: "M",
    verified: true,
  },
];

export default function Testimonials() {
  return (
    <section className="section-pad bg-emerald-deep text-white">
      <div className="section-container">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#e8d48b] sm:tracking-[0.2em]">
            Testimoni Terverifikasi
          </p>
          <h2 className="mt-3 font-serif text-2xl font-bold sm:mt-4 sm:text-3xl lg:text-5xl">
            Kisah Bahagia dari Pasangan Nyata
          </h2>
          <p className="mt-3 text-base text-white/70 sm:mt-4 sm:text-lg">
            Lebih dari 12.000 undangan telah dibagikan — ini kata mereka yang
            sudah merasakan sendiri.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:mt-14 sm:grid-cols-2 sm:gap-6">
          {testimonials.map((t) => (
            <blockquote
              key={t.name}
              className="card-lift rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm sm:p-6 lg:p-8"
            >
              <div className="mb-3 flex gap-0.5 text-[#e8d48b] sm:mb-4">
                {Array.from({ length: 5 }).map((_, i) => (
                  <svg key={i} className="h-3.5 w-3.5 fill-current sm:h-4 sm:w-4" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-base leading-relaxed text-white/90 sm:text-lg">
                &ldquo;{t.quote}&rdquo;
              </p>
              <footer className="mt-5 flex flex-col gap-3 sm:mt-6 sm:flex-row sm:items-center sm:gap-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#c9a227] font-serif text-base font-bold text-emerald-deep sm:h-12 sm:w-12 sm:text-lg">
                    {t.avatar}
                  </div>
                  <div className="min-w-0">
                    <cite className="not-italic text-sm font-semibold text-white sm:text-base">
                      {t.name}
                    </cite>
                    <p className="truncate text-xs text-white/60 sm:text-sm">{t.event}</p>
                  </div>
                </div>
                {t.verified && (
                  <span className="inline-flex w-fit items-center gap-1 rounded-full bg-emerald/30 px-2.5 py-1 text-[10px] font-medium text-[#e8d48b] sm:ml-auto sm:text-xs">
                    <svg className="h-3 w-3 sm:h-3.5 sm:w-3.5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    Terverifikasi
                  </span>
                )}
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
