import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Shield, Package, Leaf } from "lucide-react";
import heroImage from "@/assets/hero-mountain.jpg";
import { PACKAGES, TESTIMONIALS, formatRupiah, waLink } from "@/lib/site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "PapuaTour — Jasa Trekking Papua Pegunungan" },
      {
        name: "description",
        content:
          "Paket trekking lokal di Papua Pegunungan bersama PapuaTour. Pemandu berpengalaman, rute autentik Kurima & Lembah Baliem, booking mudah via WhatsApp.",
      },
      { property: "og:title", content: "PapuaTour — Jasa Trekking Papua Pegunungan" },
      {
        property: "og:description",
        content: "Jelajahi puncak & lembah Papua bersama pemandu lokal PapuaTour.",
      },
      { property: "og:url", content: "https://peak-quest-booking.lovable.app/" },
      { property: "og:image", content: "https://peak-quest-booking.lovable.app/og-cover.jpg" },
      { name: "twitter:image", content: "https://peak-quest-booking.lovable.app/og-cover.jpg" },
    ],
    links: [{ rel: "canonical", href: "https://peak-quest-booking.lovable.app/" }],
  }),
  component: Home,
});

function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative px-6 md:px-8 py-12 md:py-24 max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-6 animate-fade-up">
          <span className="inline-block px-3 py-1 border border-primary/20 text-primary text-xs font-bold tracking-widest uppercase">
            Certified Trekking Agency · Est. 2015
          </span>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold leading-[0.9] tracking-tighter">
            JELAJAHI <span className="text-accent italic">PUNCAK</span> TERSEMBUNYI.
          </h1>
          <p className="text-lg text-stone-muted max-w-md leading-relaxed">
            Pengalaman trekking profesional ke atap nusantara dengan pemandu bersertifikat,
            perlengkapan standar internasional, dan rute eksklusif.
          </p>
          <div className="flex flex-wrap gap-4 pt-4">
            <Link
              to="/paket"
              className="bg-accent text-accent-foreground px-8 py-4 font-display font-bold text-base md:text-lg hover:shadow-elegant transition-shadow uppercase tracking-wider"
            >
              Lihat Paket
            </Link>
            <a
              href={waLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="border border-stone-300 px-8 py-4 font-display font-bold text-base md:text-lg hover:bg-stone-100 uppercase tracking-wider"
            >
              Konsultasi WA
            </a>
          </div>
        </div>
        <div className="relative">
          <img
            src={heroImage}
            alt="Pemandangan pegunungan saat sunrise dengan pendaki di kejauhan"
            width={1280}
            height={1600}
            className="w-full aspect-[4/5] object-cover rounded-sm shadow-elegant"
          />
          <div className="absolute -bottom-6 -left-6 bg-card p-6 shadow-elegant border border-stone-100 hidden md:block">
            <div className="text-3xl font-display font-bold text-primary">15+</div>
            <div className="text-xs text-stone-muted uppercase tracking-widest mt-1">
              Destinasi Aktif
            </div>
          </div>
        </div>
      </section>

      {/* KEY FEATURES */}
      <section className="bg-primary text-primary-foreground py-20">
        <div className="max-w-7xl mx-auto px-6 md:px-8 grid md:grid-cols-3 gap-12">
          {[
            {
              icon: Shield,
              title: "Safety First",
              desc: "Seluruh pemandu kami memiliki lisensi resmi APGI dan dilengkapi peralatan medis darurat lengkap.",
            },
            {
              icon: Package,
              title: "All-In Service",
              desc: "Dari logistik, tenda, makanan bergizi, hingga porter—semua kami urus untuk kenyamanan Anda.",
            },
            {
              icon: Leaf,
              title: "Sustainable Trip",
              desc: "Kami berkomitmen menjaga kelestarian alam dengan kebijakan zero-waste di setiap perjalanan.",
            },
          ].map((f) => (
            <div key={f.title} className="space-y-4">
              <div className="h-px w-12 bg-accent" />
              <f.icon className="h-6 w-6 text-accent" />
              <h3 className="text-2xl font-display font-bold">{f.title}</h3>
              <p className="text-primary-foreground/75 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* PACKAGES PREVIEW */}
      <section className="px-6 md:px-8 py-24 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
          <div>
            <h2 className="text-4xl md:text-5xl font-display font-bold tracking-tighter">
              PILIH PETUALANGANMU
            </h2>
            <p className="text-stone-muted mt-2">
              Tersedia berbagai tingkat kesulitan dari pemula hingga ahli.
            </p>
          </div>
          <Link
            to="/paket"
            className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-accent hover:gap-4 transition-all"
          >
            Lihat Semua <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {PACKAGES.map((p) => (
            <article key={p.slug} className="group">
              <div className="overflow-hidden">
                <img
                  src={p.image}
                  alt={`${p.mountain} ${p.elevation}`}
                  loading="lazy"
                  width={800}
                  height={1024}
                  className="w-full aspect-[4/5] object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="mt-6 flex justify-between items-start gap-4">
                <div>
                  <p className="text-[10px] font-medium uppercase tracking-[0.15em] text-stone-muted mb-1">
                    {p.mountain} · {p.elevation}
                  </p>
                  <h3 className="text-xl font-display font-bold group-hover:text-accent transition-colors">
                    {p.name}
                  </h3>
                  <p className="text-sm text-stone-muted mt-1">
                    {p.duration} · {p.difficulty}
                  </p>
                </div>
                <div className="text-right shrink-0">
                  <div className="text-sm font-bold text-primary">{formatRupiah(p.price)}</div>
                  <div className="text-[10px] text-stone-muted uppercase">Per Orang</div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* TESTIMONIAL */}
      <section className="bg-stone-100 py-24 px-6 md:px-8" style={{ background: "oklch(0.94 0.01 80)" }}>
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <div className="text-accent text-2xl tracking-widest">★★★★★</div>
          <p className="text-2xl md:text-3xl font-display font-medium leading-snug italic">
            "{TESTIMONIALS[0].quote}"
          </p>
          <div className="space-y-1">
            <div className="font-bold uppercase tracking-widest text-sm">
              {TESTIMONIALS[0].name}
            </div>
            <div className="text-xs text-stone-muted">{TESTIMONIALS[0].role}</div>
          </div>
          <Link
            to="/galeri"
            className="inline-block text-xs font-bold uppercase tracking-widest border-b border-accent pb-1 hover:text-accent"
          >
            Lihat Galeri Perjalanan
          </Link>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 md:px-8 py-24 max-w-7xl mx-auto">
        <div className="bg-primary text-primary-foreground p-12 md:p-24 text-center">
          <h2 className="text-4xl md:text-6xl font-display font-bold mb-6 tracking-tighter">
            SIAP UNTUK MENDAKI?
          </h2>
          <p className="text-primary-foreground/75 mb-12 max-w-lg mx-auto">
            Tanyakan jadwal, custom itinerary, atau reservasi langsung melalui WhatsApp kami.
            Customer support siap 24/7.
          </p>
          <a
            href={waLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-surface text-primary px-12 py-5 font-display font-bold text-lg md:text-xl inline-block hover:bg-accent hover:text-accent-foreground transition-colors uppercase tracking-wider"
          >
            Chat WhatsApp Sekarang
          </a>
        </div>
      </section>
    </>
  );
}
