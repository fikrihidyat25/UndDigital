import Image from "next/image";
import Link from "next/link";

const themes = [
  {
    id: "rustic-vineyard",
    title: "Rustic Vineyard Garden",
    tagline: "Rustic & Romantis: Sentuhan alam yang memikat.",
    description:
      "Ilustrasi daun anggur, palet sage dan krem, tipografi serif klasik — sempurna untuk resepsi outdoor di kebun.",
    image: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=600&q=85",
    accent: "from-emerald-900/60",
    badge: "Terlaris",
    featured: true,
  },
  {
    id: "urban-chic",
    title: "Urban Chic Minimalist",
    tagline: "Modern & Elegan: Garis bersih, kesan metropolitan.",
    description:
      "Layout geometris, hitam-putih dengan aksen emas, font sans-serif tegas — ideal untuk venue rooftop kota.",
    image: "https://images.unsplash.com/photo-1465492759473-5ed85c3213f6?w=600&q=85",
    accent: "from-slate-900/50",
    badge: "Baru",
    featured: false,
  },
  {
    id: "javanese-heritage",
    title: "Javanese Heritage Gold",
    tagline: "Adat & Berkelas: Warisan budaya dalam sentuhan digital.",
    description:
      "Motif batik halus, ornamen wayang, warna emas dan cokelat hangat — menghormati tradisi dengan tampilan kontemporer.",
    image: "https://images.unsplash.com/photo-1583939002239-8b9298c1c9a4?w=600&q=85",
    accent: "from-amber-900/50",
    badge: null,
    featured: false,
  },
  {
    id: "tropical-paradise",
    title: "Tropical Paradise Bloom",
    tagline: "Ceria & Segar: Nuansa pantai tropis yang memukau.",
    description:
      "Bunga hibiscus, gradasi biru laut dan koral, tipografi script lembut — cocok untuk pernikahan destination Bali.",
    image: "https://images.unsplash.com/photo-1522673607870-1d02a1d2e6a5?w=600&q=85",
    accent: "from-teal-800/50",
    badge: null,
    featured: false,
  },
  {
    id: "midnight-luxe",
    title: "Midnight Luxe Noir",
    tagline: "Mewah & Dramatis: Kemewahan malam berbintang.",
    description:
      "Latar navy gelap, foil emas digital, efek partikel halus — untuk pasangan yang menginginkan kesan glamor.",
    image: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=600&q=85",
    accent: "from-indigo-950/70",
    badge: "Premium",
    featured: false,
  },
  {
    id: "pastel-dream",
    title: "Pastel Dream Garden",
    tagline: "Lembut & Manis: Palet pastel yang menyentuh hati.",
    description:
      "Aquarel bunga peony, blush pink dan lavender, font tulisan tangan — romantis untuk resepsi siang hari.",
    image: "https://images.unsplash.com/photo-1520854221256-17451cc791c5?w=600&q=85",
    accent: "from-rose-900/40",
    badge: null,
    featured: false,
  },
];

export default function Catalog() {
  return (
    <section id="desain-tematik" className="section-pad bg-[#F5F0E8]">
      <div id="galeri" className="section-container">
        <div className="flex flex-col gap-4 sm:gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#c9a227] sm:tracking-[0.2em]">
              Inspirasi Tematik
            </p>
            <h2 className="mt-3 font-serif text-2xl font-bold text-[#1a2420] sm:mt-4 sm:text-3xl lg:text-5xl">
              Katalog Desain Siap Pakai
            </h2>
            <p className="mt-3 text-base text-[#5c656d] sm:mt-4 sm:text-lg">
              Pilih tema yang mencerminkan kisah Anda — setiap template dirancang
              oleh tim desainer khusus pernikahan, bukan template generik.
            </p>
          </div>
          <Link
            href="#harga-paket"
            className="w-full shrink-0 rounded-full border border-emerald/20 bg-white px-6 py-3 text-center text-sm font-semibold text-emerald transition hover:border-emerald hover:shadow-md sm:w-auto"
          >
            Lihat Semua 40+ Tema →
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:mt-14 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {themes.map((theme) => (
            <article
              key={theme.id}
              className={`card-lift group overflow-hidden rounded-2xl bg-white shadow-sm ${
                theme.featured ? "lg:col-span-2" : ""
              }`}
            >
              <div
                className={`relative ${
                  theme.featured
                    ? "aspect-[16/10] sm:aspect-[2/1] lg:aspect-[21/9]"
                    : "aspect-[4/5] sm:aspect-[3/4]"
                }`}
              >
                <Image
                  src={theme.image}
                  alt={theme.title}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-105"
                  sizes={
                    theme.featured
                      ? "(max-width: 1024px) 100vw, 66vw"
                      : "(max-width: 640px) 100vw, 50vw"
                  }
                />
                <div className={`absolute inset-0 bg-gradient-to-t ${theme.accent} to-transparent`} />
                {theme.badge && (
                  <span className="absolute right-3 top-3 rounded-full border border-[#d4af37] bg-emerald px-2.5 py-0.5 text-[10px] font-semibold text-white sm:right-4 sm:top-4 sm:px-3 sm:py-1 sm:text-xs">
                    {theme.badge}
                  </span>
                )}
              </div>
              <div className="border-t border-emerald/5 p-4 sm:p-6">
                <h3 className="font-serif text-lg font-semibold text-[#1a2420] sm:text-xl">
                  {theme.title}
                </h3>
                <p className="mt-1 text-xs font-medium italic text-emerald sm:text-sm">
                  {theme.tagline}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#5c656d] sm:mt-3 sm:text-sm">
                  {theme.description}
                </p>
                <button
                  type="button"
                  className="mt-3 text-xs font-semibold text-emerald transition hover:text-emerald-light sm:mt-4 sm:text-sm"
                >
                  Pratinjau Template →
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
