import { createFileRoute, Link } from "@tanstack/react-router";
import { SITE } from "@/lib/site";
import { DownloadPDFButton } from "@/components/DownloadPDFButton";

export const Route = createFileRoute("/kebijakan-privasi")({
  head: () => ({
    meta: [
      { title: `Kebijakan Privasi — ${SITE.name}` },
      { name: "description", content: `Kebijakan privasi ${SITE.name}. Pelajari bagaimana kami mengelola data pribadi Anda.` },
      { property: "og:title", content: `Kebijakan Privasi — ${SITE.name}` },
      { property: "og:description", content: `Kebijakan privasi ${SITE.name}. Pelajari bagaimana kami mengelola data pribadi Anda.` },
      { property: "og:url", content: "https://peak-quest-booking.lovable.app/kebijakan-privasi" },
      { property: "og:type", content: "website" },
      { property: "twitter:card", content: "summary" },
      { property: "twitter:title", content: `Kebijakan Privasi — ${SITE.name}` },
      { property: "twitter:description", content: `Kebijakan privasi ${SITE.name}. Pelajari bagaimana kami mengelola data pribadi Anda.` },
      { tagName: "link", rel: "canonical", href: "https://peak-quest-booking.lovable.app/kebijakan-privasi" },
    ],
  }),
  component: KebijakanPrivasiPage,
});

function KebijakanPrivasiPage() {
  return (
    <main className="bg-background">
      <div className="px-6 md:px-8 py-16 max-w-3xl mx-auto">
        <nav className="text-sm text-stone-muted mb-8">
          <Link to="/" className="hover:text-accent">Home</Link>
          <span className="mx-2">/</span>
          <span className="text-foreground">Kebijakan Privasi</span>
        </nav>

        <DownloadPDFButton filename="kebijakan-privasi-papuatour.pdf">
          <h1 className="text-3xl md:text-4xl font-display font-bold text-primary mb-6">Kebijakan Privasi</h1>
          <p className="text-sm text-stone-muted mb-10">
            Terakhir diperbarui: {new Date().toLocaleDateString("id-ID", { year: "numeric", month: "long", day: "numeric" })}
          </p>

          <div className="prose prose-stone max-w-none">
            <section className="mb-8">
              <h2 className="text-xl font-bold text-foreground mb-3">1. Pendahuluan</h2>
              <p className="text-foreground/80 leading-relaxed text-sm">
                {SITE.name} menghargai privasi Anda. Kebijakan privasi ini menjelaskan bagaimana kami mengumpulkan, menggunakan, menyimpan, dan melindungi data pribadi Anda saat menggunakan layanan kami.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-bold text-foreground mb-3">2. Data yang Kami Kumpulkan</h2>
              <p className="text-foreground/80 leading-relaxed text-sm mb-2">
                Kami mengumpulkan informasi yang Anda berikan secara langsung, termasuk:
              </p>
              <ul className="list-disc pl-5 text-sm text-foreground/80 space-y-1">
                <li>Nama lengkap</li>
                <li>Nomor WhatsApp / telepon</li>
                <li>Alamat email</li>
                <li>Tanggal keberangkatan dan pilihan paket</li>
                <li>Informasi peserta pendakian</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-bold text-foreground mb-3">3. Penggunaan Data</h2>
              <p className="text-foreground/80 leading-relaxed text-sm mb-2">
                Data Anda digunakan untuk:
              </p>
              <ul className="list-disc pl-5 text-sm text-foreground/80 space-y-1">
                <li>Memproses dan mengkonfirmasi booking trip</li>
                <li>Komunikasi terkait jadwal dan persiapan perjalanan</li>
                <li>Kebutuhan dokumentasi dan asuransi perjalanan</li>
                <li>Memberikan informasi promo atau jadwal trip terbaru (jika Anda setuju)</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-bold text-foreground mb-3">4. Perlindungan Data</h2>
              <p className="text-foreground/80 leading-relaxed text-sm">
                Kami menjaga keamanan data Anda dengan tidak membagikan informasi pribadi kepada pihak ketiga tanpa izin, kecuali untuk keperluan operasional trip (misal: penyedia asuransi, taman nasional) yang memerlukan data minimal sesuai peraturan.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-bold text-foreground mb-3">5. Cookie dan Tracking</h2>
              <p className="text-foreground/80 leading-relaxed text-sm">
                Situs ini menggunakan cookie teknis dasar untuk memastikan fungsionalitas booking. Kami tidak menggunakan cookie pelacakan pihak ketiga untuk iklan.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-bold text-foreground mb-3">6. Hak Anda</h2>
              <p className="text-foreground/80 leading-relaxed text-sm mb-2">
                Anda berhak untuk:
              </p>
              <ul className="list-disc pl-5 text-sm text-foreground/80 space-y-1">
                <li>Mengakses data pribadi yang kami simpan</li>
                <li>Meminta perbaikan data yang tidak akurat</li>
                <li>Meminta penghapusan data (selama tidak bertentangan dengan kewajiban hukum)</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-bold text-foreground mb-3">7. Kontak</h2>
              <p className="text-foreground/80 leading-relaxed text-sm">
                Untuk pertanyaan terkait privasi, hubungi kami melalui WhatsApp atau email di {SITE.email}.
              </p>
            </section>
          </div>
        </DownloadPDFButton>
      </div>
    </main>
  );
}
