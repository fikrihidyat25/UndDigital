import Link from "next/link";

const plans = [
  {
    name: "E-Basic",
    price: "Rp 30.000",
    period: "per undangan",
    description: "Cocok untuk acara intim dengan tamu terbatas.",
    features: [
      "Bebas Template Dasar",
      "1 Halaman Undangan",
      "Bagikan via Link & WhatsApp",
      "Masa aktif 30 hari",
      "Dukungan email",
    ],
    cta: "Beli Paket",
    highlighted: false,
  },
  {
    name: "E-Sweet",
    price: "Rp 80.000",
    period: "per undangan",
    description: "Pilihan terpopuler untuk pernikahan modern.",
    features: [
      "Semua fitur E-Basic",
      "Katalog Musik (20+ lagu)",
      "RSVP Online Real-time",
      "Galeri Foto Pre-wedding",
      "Countdown Hari H",
      "Kustomisasi warna & font",
    ],
    cta: "Beli Paket",
    highlighted: true,
    badge: "Paling Populer",
  },
  {
    name: "E-Complete",
    price: "Rp 200.000",
    period: "per undangan",
    description: "Solusi lengkap tanpa batas untuk hari istimewa.",
    features: [
      "Semua fitur E-Sweet",
      "Kirim ke 100+ Tamu",
      "Template Premium Eksklusif",
      "Amplop Digital & Transfer",
      "Live Streaming Embed",
      "Prioritas dukungan WhatsApp",
      "Masa aktif 1 tahun",
    ],
    cta: "Beli Paket",
    highlighted: false,
  },
];

export default function Pricing() {
  return (
    <section id="harga-paket" className="section-pad bg-[#FDFBF7] pattern-dots">
      <div className="section-container">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#c9a227] sm:tracking-[0.2em]">
            Paket Premium Tanpa Ribet
          </p>
          <h2 className="mt-3 font-serif text-2xl font-bold text-[#1a2420] sm:mt-4 sm:text-3xl lg:text-5xl">
            Harga Transparan, Tanpa Biaya Tersembunyi
          </h2>
          <p className="mt-3 text-base text-[#5c656d] sm:mt-4 sm:text-lg">
            Bayar sekali, nikmati selamanya selama masa aktif. Tidak ada langganan
            bulanan yang menguras kantong pasangan muda.
          </p>
        </div>

        <div className="mt-10 flex flex-col gap-6 sm:mt-16 lg:grid lg:grid-cols-3 lg:gap-8 lg:items-stretch">
          {plans.map((plan) => (
            <article
              key={plan.name}
              className={`card-lift relative flex w-full max-w-md flex-col self-center rounded-2xl border p-6 sm:max-w-none sm:rounded-3xl sm:p-8 lg:max-w-none ${
                plan.highlighted
                  ? "order-first border-[#d4af37] bg-emerald-deep text-white shadow-[0_24px_48px_-12px_rgba(13,79,60,0.4)] lg:order-none lg:scale-105"
                  : "border-emerald/10 bg-white lg:order-none"
              }`}
            >
              {plan.badge && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border-2 border-[#d4af37] bg-[#c9a227] px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-emerald-deep sm:px-4 sm:text-xs">
                  {plan.badge}
                </span>
              )}

              <h3
                className={`font-serif text-xl font-bold sm:text-2xl ${
                  plan.highlighted ? "text-white" : "text-[#1a2420]"
                }`}
              >
                {plan.name}
              </h3>
              <p
                className={`mt-2 text-sm ${
                  plan.highlighted ? "text-white/75" : "text-[#5c656d]"
                }`}
              >
                {plan.description}
              </p>

              <div className="mt-5 flex flex-wrap items-baseline gap-x-2 gap-y-1 sm:mt-6">
                <span
                  className={`font-serif text-3xl font-bold sm:text-4xl ${
                    plan.highlighted ? "gold-shimmer" : "text-emerald"
                  }`}
                >
                  {plan.price}
                </span>
                <span
                  className={`text-xs sm:text-sm ${
                    plan.highlighted ? "text-white/60" : "text-[#5c656d]"
                  }`}
                >
                  {plan.period}
                </span>
              </div>

              <ul className="mt-6 flex-1 space-y-2.5 sm:mt-8 sm:space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5 text-sm sm:gap-3">
                    <svg
                      className={`mt-0.5 h-4 w-4 shrink-0 sm:h-5 sm:w-5 ${
                        plan.highlighted ? "text-[#e8d48b]" : "text-emerald"
                      }`}
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <span className={plan.highlighted ? "text-white/90" : "text-[#2c3338]"}>
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <Link
                href="#"
                className={`mt-6 block rounded-xl py-3.5 text-center text-sm font-semibold transition sm:mt-8 ${
                  plan.highlighted
                    ? "border-2 border-[#d4af37] bg-white text-emerald-deep hover:bg-[#FDFBF7]"
                    : plan.name === "E-Complete"
                      ? "border-2 border-emerald bg-emerald text-white hover:bg-emerald-light"
                      : "border-2 border-emerald/20 bg-[#FDFBF7] text-emerald hover:border-emerald"
                }`}
              >
                {plan.cta}
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
