import { createFileRoute } from "@tanstack/react-router";
import gallery3 from "@/assets/gallery-3.jpg";
import { TESTIMONIALS } from "@/lib/site";

export const Route = createFileRoute("/tentang")({
  head: () => ({
    meta: [
      { title: "Tentang Kami — PapuaTour" },
      {
        name: "description",
        content:
          "PapuaTour adalah penyedia jasa trekking lokal Papua Pegunungan. Mengutamakan keselamatan, etika alam, dan layanan personal.",
      },
      { property: "og:title", content: "Tentang Kami — PapuaTour" },
      {
        property: "og:description",
        content: "Tim pemandu lokal Papua yang membantu langkah & menjaga cerita perjalanan Anda.",
      },
      { property: "og:url", content: "https://peak-quest-booking.lovable.app/tentang" },
    ],
    links: [{ rel: "canonical", href: "https://peak-quest-booking.lovable.app/tentang" }],
  }),
  component: TentangPage,
});

function TentangPage() {
  return (
    <>
      <section className="px-6 md:px-8 pt-16 pb-12 max-w-5xl mx-auto">
        <span className="inline-block px-3 py-1 border border-primary/20 text-primary text-xs font-bold tracking-widest uppercase">
          Tentang Kami
        </span>
        <h1 className="text-5xl md:text-7xl font-display font-bold tracking-tighter mt-4 max-w-4xl">
          KAMI MEMANDU LANGKAH, MENJAGA CERITA.
        </h1>
        <p className="text-lg text-stone-muted mt-6 max-w-2xl leading-relaxed">
          PapuaTour lahir dari kecintaan kami terhadap pegunungan Indonesia. Sejak 2015, kami
          telah memandu lebih dari 3.000 pendaki dari pemula hingga ekspedisi serius, dengan satu
          komitmen: setiap orang pulang dengan selamat dan dengan cerita yang layak diingat.
        </p>
      </section>

      <section className="px-6 md:px-8 py-12 max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <img
          src={gallery3}
          alt="Pemandu profesional memeriksa peralatan"
          loading="lazy"
          width={1024}
          height={1024}
          className="w-full aspect-square object-cover shadow-elegant"
        />
        <div className="space-y-8">
          {[
            {
              title: "Keselamatan Mutlak",
              body:
                "Seluruh pemandu kami bersertifikat APGI dengan pengetahuan medis lapangan yang mumpuni untuk menghadapi segala kondisi cuaca.",
            },
            {
              title: "Etika Alam",
              body:
                "Kami menerapkan prinsip Leave No Trace secara ketat untuk menjaga kelestarian pegunungan Indonesia bagi generasi mendatang.",
            },
            {
              title: "Layanan Personal",
              body:
                "Rasio pemandu 1:3 untuk memastikan perhatian penuh pada setiap peserta selama pendakian berlangsung.",
            },
          ].map((v) => (
            <div key={v.title} className="flex gap-4">
              <div className="shrink-0 w-12 h-px bg-accent mt-3" />
              <div>
                <h3 className="font-display font-bold text-xl mb-1">{v.title}</h3>
                <p className="text-stone-muted leading-relaxed">{v.body}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-primary text-primary-foreground py-24 px-6 md:px-8">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-8 text-center">
          {[
            { n: "10+", l: "Tahun Pengalaman" },
            { n: "3.000+", l: "Pendaki Dipandu" },
            { n: "15+", l: "Destinasi Aktif" },
            { n: "100%", l: "Pemandu Bersertifikat" },
          ].map((s) => (
            <div key={s.l}>
              <div className="text-5xl md:text-6xl font-display font-bold text-accent">{s.n}</div>
              <div className="text-xs uppercase tracking-widest mt-3 text-primary-foreground/70">
                {s.l}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="px-6 md:px-8 py-24 max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-display font-bold tracking-tighter mb-12">
          KATA MEREKA
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t) => (
            <figure key={t.name} className="border-t border-stone-200 pt-6">
              <div className="text-accent tracking-widest mb-4">★★★★★</div>
              <blockquote className="font-display text-lg leading-snug italic">
                "{t.quote}"
              </blockquote>
              <figcaption className="mt-6">
                <div className="font-bold uppercase text-sm tracking-widest">{t.name}</div>
                <div className="text-xs text-stone-muted mt-1">{t.role}</div>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
    </>
  );
}
