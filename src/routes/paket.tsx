import { createFileRoute, Link } from "@tanstack/react-router";
import { PACKAGES, formatRupiah, waLink, printPackagePDF } from "@/lib/site";
import { Download } from "lucide-react";

export const Route = createFileRoute("/paket")({
  head: () => ({
    meta: [
      { title: "Paket Trekking Papua — PapuaTour" },
      {
        name: "description",
        content:
          "Daftar paket trekking PapuaTour di Papua Pegunungan & nusantara. Lihat harga, durasi, tingkat kesulitan, dan booking via WhatsApp.",
      },
      { property: "og:title", content: "Paket Trekking Papua — PapuaTour" },
      {
        property: "og:description",
        content: "Pilih paket pendakian yang sesuai untukmu — open trip & private trip.",
      },
      { property: "og:url", content: "https://peak-quest-booking.lovable.app/paket" },
    ],
    links: [{ rel: "canonical", href: "https://peak-quest-booking.lovable.app/paket" }],
  }),
  component: PaketPage,
});

const filters = ["ALL", "JAWA", "LOMBOK", "SUMATERA"] as const;

function PaketPage() {
  return (
    <>
      <section className="px-6 md:px-8 pt-16 pb-12 max-w-7xl mx-auto">
        <span className="inline-block px-3 py-1 border border-primary/20 text-primary text-xs font-bold tracking-widest uppercase">
          Open Trip & Private Trip
        </span>
        <h1 className="text-5xl md:text-7xl font-display font-bold tracking-tighter mt-4">
          PAKET TREKKING
        </h1>
        <p className="text-lg text-stone-muted mt-4 max-w-2xl">
          Setiap paket sudah termasuk pemandu bersertifikat, porter, perlengkapan camping, makanan,
          tiket masuk, dan dokumentasi perjalanan.
        </p>

        <div className="flex gap-2 mt-10 flex-wrap">
          {filters.map((f, i) => (
            <span
              key={f}
              className={
                i === 0
                  ? "px-4 py-2 bg-primary text-primary-foreground text-xs font-bold rounded-full uppercase tracking-widest"
                  : "px-4 py-2 border border-stone-200 text-xs font-bold rounded-full text-stone-muted uppercase tracking-widest"
              }
            >
              {f}
            </span>
          ))}
        </div>
      </section>

      <section className="px-6 md:px-8 pb-24 max-w-7xl mx-auto">
        <div className="space-y-16 md:space-y-24">
          {PACKAGES.map((p, i) => (
            <article
              key={p.slug}
              className="grid md:grid-cols-2 gap-8 md:gap-12 items-center"
            >
              <div className={i % 2 === 1 ? "md:order-2" : ""}>
                <img
                  src={p.image}
                  alt={`${p.mountain} ${p.elevation}`}
                  loading="lazy"
                  width={800}
                  height={1024}
                  className="w-full aspect-[4/5] object-cover shadow-elegant"
                />
              </div>
              <div className={i % 2 === 1 ? "md:order-1" : ""}>
                <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-accent mb-3">
                  {p.region} · {p.mountain} · {p.elevation}
                </p>
                <h2 className="text-4xl md:text-5xl font-display font-bold tracking-tighter">
                  {p.name}
                </h2>
                <p className="text-stone-muted mt-4 leading-relaxed">{p.summary}</p>

                <dl className="grid grid-cols-3 gap-4 mt-8 border-y border-stone-200 py-6">
                  <div>
                    <dt className="text-[10px] uppercase tracking-widest text-stone-muted">Durasi</dt>
                    <dd className="text-sm font-bold mt-1">{p.duration}</dd>
                  </div>
                  <div>
                    <dt className="text-[10px] uppercase tracking-widest text-stone-muted">Level</dt>
                    <dd className="text-sm font-bold mt-1">{p.difficulty}</dd>
                  </div>
                  <div>
                    <dt className="text-[10px] uppercase tracking-widest text-stone-muted">Mulai</dt>
                    <dd className="text-sm font-bold mt-1 text-accent">{formatRupiah(p.price)}</dd>
                  </div>
                </dl>

                <div className="flex flex-wrap gap-3 mt-8">
                  <Link
                    to="/booking"
                    search={{ paket: p.slug }}
                    className="bg-primary text-primary-foreground px-6 py-3 font-display font-bold text-sm uppercase tracking-wider hover:bg-foreground transition-colors"
                  >
                    Booking
                  </Link>
                  <a
                    href={waLink(`Halo PapuaTour, saya tertarik dengan paket ${p.name}.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="border border-stone-300 px-6 py-3 font-display font-bold text-sm uppercase tracking-wider hover:bg-stone-100"
                  >
                    Tanya WA
                  </a>
                  <button
                    type="button"
                    onClick={() => printPackagePDF(p)}
                    className="border border-stone-300 px-6 py-3 font-display font-bold text-sm uppercase tracking-wider hover:bg-stone-100 inline-flex items-center gap-2"
                  >
                    <Download className="h-4 w-4" /> Cetak PDF
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
