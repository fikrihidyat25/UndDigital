import Link from "next/link";

const footerLinks = {
  Produk: [
    { label: "Fitur", href: "#fitur" },
    { label: "Desain Tematik", href: "#desain-tematik" },
    { label: "Harga Paket", href: "#harga-paket" },
    { label: "Galeri", href: "#galeri" },
  ],
  Dukungan: [
    { label: "Pusat Bantuan", href: "#" },
    { label: "Tutorial Video", href: "#" },
    { label: "FAQ", href: "#" },
    { label: "Hubungi Kami", href: "#" },
  ],
};

export default function Footer() {
  return (
    <footer className="border-t border-emerald/10 bg-[#1a2420] text-white">
      <div className="section-container py-12 sm:py-16">
        <div className="grid grid-cols-2 gap-8 sm:gap-10 lg:grid-cols-4 lg:gap-12">
          <div className="col-span-2 lg:col-span-2">
            <Link href="/" className="inline-flex items-baseline gap-0.5">
              <span className="font-[family-name:var(--font-great-vibes)] text-3xl text-white sm:text-4xl">
                E-Undang
              </span>
              <span className="text-sm font-semibold text-[#c9a227]">.co</span>
            </Link>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/60 sm:mt-4">
              Platform undangan digital premium untuk pasangan Indonesia. Hemat,
              elegan, dan ramah lingkungan — tanpa mengurangi esensi momen sakral
              Anda.
            </p>
            <div className="mt-5 flex gap-3 sm:mt-6 sm:gap-4">
              {["instagram", "tiktok", "facebook"].map((social) => (
                <a
                  key={social}
                  href="#"
                  aria-label={social}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/70 transition hover:border-[#c9a227] hover:text-[#c9a227] sm:h-10 sm:w-10"
                >
                  <span className="text-xs font-semibold uppercase">
                    {social[0]}
                  </span>
                </a>
              ))}
            </div>
          </div>

          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[#e8d48b] sm:text-sm">
                {title}
              </h4>
              <ul className="mt-3 space-y-2 sm:mt-4">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-xs text-white/60 transition hover:text-white sm:text-sm"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-center text-xs text-white/50 sm:mt-12 sm:flex-row sm:pt-8 sm:text-left sm:text-sm">
          <p>© 2026 E-Undang.co. Semua hak dilindungi.</p>
          <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
            <Link href="#" className="hover:text-white">
              Kebijakan Privasi
            </Link>
            <Link href="#" className="hover:text-white">
              Syarat & Ketentuan
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
