const features = [
  {
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
    title: "Editor Visual Intuitif",
    description:
      "Sesuaikan foto, warna, dan teks undangan dalam hitungan menit — tanpa perlu keahlian desain.",
  },
  {
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" />
      </svg>
    ),
    title: "Katalog Musik Lengkap",
    description:
      "Lengkapi momen dengan musik latar pilihan — dari instrumental lembut hingga lagu favorit pasangan.",
  },
  {
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
      </svg>
    ),
    title: "RSVP Online Real-time",
    description:
      "Pantau konfirmasi kehadiran tamu langsung di dashboard — tidak perlu mengecek chat satu per satu.",
  },
  {
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
      </svg>
    ),
    title: "Kirim ke 100+ Tamu",
    description:
      "Bagikan lewat WhatsApp, email, atau link — satu klik untuk ratusan tamu di seluruh Indonesia.",
  },
  {
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
      </svg>
    ),
    title: "Enkripsi & Privasi",
    description:
      "Data acara Anda aman dengan enkripsi standar industri — hanya tamu terundang yang bisa mengakses.",
  },
  {
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    title: "Aktif dalam 24 Jam",
    description:
      "Undangan siap dibagikan dalam sehari — ideal untuk pasangan dengan timeline pernikahan ketat.",
  },
];

export default function Features() {
  return (
    <section id="fitur" className="section-pad bg-white">
      <div className="section-container">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.15em] text-gold sm:tracking-[0.2em]">
            Mengapa E-Undang.co
          </p>
          <h2 className="mt-3 font-serif text-2xl font-bold text-[#1a2420] sm:mt-4 sm:text-3xl lg:text-5xl">
            Fitur Premium, Pengalaman Tanpa Ribet
          </h2>
          <p className="mt-3 text-base text-[#5c656d] sm:mt-4 sm:text-lg">
            Semua yang Anda butuhkan untuk undangan digital berkelas — dalam satu
            platform yang dirancang untuk pasangan modern Indonesia.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:mt-16 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {features.map((feature) => (
            <article
              key={feature.title}
              className="card-lift group rounded-2xl border border-emerald/10 bg-[#FDFBF7] p-5 sm:p-6 lg:p-8"
            >
              <div className="mb-4 inline-flex rounded-xl bg-emerald/10 p-3 text-emerald transition-colors group-hover:bg-emerald group-hover:text-white sm:mb-5">
                {feature.icon}
              </div>
              <h3 className="font-serif text-lg font-semibold text-[#1a2420] sm:text-xl">
                {feature.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#5c656d] sm:mt-3 sm:text-base">
                {feature.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
