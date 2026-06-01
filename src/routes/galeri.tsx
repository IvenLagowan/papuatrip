import { createFileRoute } from "@tanstack/react-router";
import g1 from "@/assets/gallery-1.jpg";
import g2 from "@/assets/gallery-2.jpg";
import g3 from "@/assets/gallery-3.jpg";
import g4 from "@/assets/gallery-4.jpg";
import rinjani from "@/assets/pkg-rinjani.jpg";
import semeru from "@/assets/pkg-semeru.jpg";
import prau from "@/assets/pkg-prau.jpg";

export const Route = createFileRoute("/galeri")({
  head: () => ({
    meta: [
      { title: "Galeri Perjalanan — PapuaTour" },
      {
        name: "description",
        content:
          "Foto-foto perjalanan trekking PapuaTour: trail Papua Pegunungan, camp di bawah bintang, dan momen puncak.",
      },
      { property: "og:title", content: "Galeri Perjalanan — PapuaTour" },
      {
        property: "og:description",
        content: "Cuplikan visual dari ekspedisi PapuaTour di Papua Pegunungan.",
      },
      { property: "og:url", content: "https://peak-quest-booking.lovable.app/galeri" },
    ],
    links: [{ rel: "canonical", href: "https://peak-quest-booking.lovable.app/galeri" }],
  }),
  component: GaleriPage,
});

const photos = [
  { src: g1, alt: "Trail hutan berkabut", span: "md:col-span-2 md:row-span-2" },
  { src: rinjani, alt: "Kaldera Rinjani saat sunrise", span: "" },
  { src: g2, alt: "Camp di bawah Milky Way", span: "" },
  { src: semeru, alt: "Tanjakan pasir Semeru", span: "md:row-span-2" },
  { src: g4, alt: "Selebrasi di puncak", span: "md:col-span-2" },
  { src: g3, alt: "Pemandu memeriksa gear", span: "" },
  { src: prau, alt: "Lanskap Prau Dieng", span: "" },
];

function GaleriPage() {
  return (
    <>
      <section className="px-6 md:px-8 pt-16 pb-12 max-w-7xl mx-auto">
        <span className="inline-block px-3 py-1 border border-primary/20 text-primary text-xs font-bold tracking-widest uppercase">
          Field Notes
        </span>
        <h1 className="text-5xl md:text-7xl font-display font-bold tracking-tighter mt-4">
          GALERI PERJALANAN
        </h1>
        <p className="text-lg text-stone-muted mt-4 max-w-2xl">
          Momen-momen yang kami abadikan bersama pendaki di puncak-puncak nusantara.
        </p>
      </section>

      <section className="px-6 md:px-8 pb-24 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 auto-rows-[280px] gap-3">
          {photos.map((p, i) => (
            <figure key={i} className={`overflow-hidden ${p.span} group`}>
              <img
                src={p.src}
                alt={p.alt}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </figure>
          ))}
        </div>
      </section>
    </>
  );
}
