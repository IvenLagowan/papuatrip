import { createFileRoute } from "@tanstack/react-router";
import { MessageCircle, Mail, MapPin } from "lucide-react";
import { SITE, waLink } from "@/lib/site";

export const Route = createFileRoute("/kontak")({
  head: () => ({
    meta: [
      { title: "Kontak — PapuaTour" },
      {
        name: "description",
        content: "Hubungi PapuaTour via WhatsApp 0852-5422-1251 atau email kurimatrip@gmail.com. Basecamp di Jln Kurima, Papua Pegunungan.",
      },
      { property: "og:title", content: "Kontak — PapuaTour" },
      {
        property: "og:description",
        content: "Mari bicara tentang perjalanan Anda — WhatsApp, email, atau kunjungi basecamp Kurima.",
      },
      { property: "og:url", content: "https://peak-quest-booking.lovable.app/kontak" },
    ],
    links: [{ rel: "canonical", href: "https://peak-quest-booking.lovable.app/kontak" }],
  }),
  component: KontakPage,
});

function KontakPage() {
  return (
    <>
      <section className="px-6 md:px-8 pt-16 pb-16 max-w-7xl mx-auto">
        <span className="inline-block px-3 py-1 border border-primary/20 text-primary text-xs font-bold tracking-widest uppercase">
          Hubungi Kami
        </span>
        <h1 className="text-5xl md:text-7xl font-display font-bold tracking-tighter mt-4 max-w-3xl">
          MARI BICARA TENTANG PERJALANAN ANDA.
        </h1>

        <div className="grid md:grid-cols-3 gap-8 mt-16">
          <a
            href={waLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="border border-stone-200 p-8 hover:border-accent hover:shadow-elegant transition-all group"
          >
            <MessageCircle className="h-8 w-8 text-accent mb-6" />
            <h3 className="font-display font-bold text-xl">WhatsApp</h3>
            <p className="text-stone-muted text-sm mt-2">Respon cepat 24/7</p>
            <p className="font-mono text-sm mt-4 group-hover:text-accent">
              +{SITE.whatsapp}
            </p>
          </a>
          <a
            href={`mailto:${SITE.email}`}
            className="border border-stone-200 p-8 hover:border-accent hover:shadow-elegant transition-all group"
          >
            <Mail className="h-8 w-8 text-accent mb-6" />
            <h3 className="font-display font-bold text-xl">Email</h3>
            <p className="text-stone-muted text-sm mt-2">Untuk inquiry & itinerary</p>
            <p className="font-mono text-sm mt-4 group-hover:text-accent">{SITE.email}</p>
          </a>
          <div className="border border-stone-200 p-8">
            <MapPin className="h-8 w-8 text-accent mb-6" />
            <h3 className="font-display font-bold text-xl">Basecamp</h3>
            <p className="text-stone-muted text-sm mt-2">{SITE.address}</p>
          </div>
        </div>
      </section>

      <section className="px-6 md:px-8 pb-24 max-w-7xl mx-auto">
        <h2 className="font-display font-bold uppercase text-xs tracking-widest text-stone-muted mb-4">
          Lokasi
        </h2>
        <div className="aspect-[16/9] md:aspect-[21/9] w-full overflow-hidden border border-stone-200">
          <iframe
            src={SITE.mapsEmbed}
            title="Lokasi PapuaTour"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </section>
    </>
  );
}
