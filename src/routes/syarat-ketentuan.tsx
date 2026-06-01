import { createFileRoute, Link } from "@tanstack/react-router";
import { SITE, waLink } from "@/lib/site";
import { DownloadPDFButton } from "@/components/DownloadPDFButton";

export const Route = createFileRoute("/syarat-ketentuan")({
  head: () => ({
    meta: [
      { title: `Syarat & Ketentuan — ${SITE.name}` },
      { name: "description", content: `Syarat dan ketentuan layanan ${SITE.name}. Pahami aturan booking, pembatalan, dan tanggung jawab sebelum melakukan reservasi.` },
      { property: "og:title", content: `Syarat & Ketentuan — ${SITE.name}` },
      { property: "og:description", content: `Syarat dan ketentuan layanan ${SITE.name}. Pahami aturan booking, pembatalan, dan tanggung jawab.` },
      { property: "og:url", content: "https://peak-quest-booking.lovable.app/syarat-ketentuan" },
      { property: "og:type", content: "website" },
      { property: "twitter:card", content: "summary" },
      { property: "twitter:title", content: `Syarat & Ketentuan — ${SITE.name}` },
      { property: "twitter:description", content: `Syarat dan ketentuan layanan ${SITE.name}. Pahami aturan booking, pembatalan, dan tanggung jawab.` },
      { tagName: "link", rel: "canonical", href: "https://peak-quest-booking.lovable.app/syarat-ketentuan" },
    ],
  }),
  component: SyaratKetentuanPage,
});

function SyaratKetentuanPage() {
  return (
    <main className="bg-background">
      <div className="px-6 md:px-8 py-16 max-w-3xl mx-auto">
        <nav className="text-sm text-stone-muted mb-8">
          <Link to="/" className="hover:text-accent">Home</Link>
          <span className="mx-2">/</span>
          <span className="text-foreground">Syarat & Ketentuan</span>
        </nav>

        <DownloadPDFButton filename="syarat-ketentuan-papuatour.pdf">
          <h1 className="text-3xl md:text-4xl font-display font-bold text-primary mb-6">Syarat & Ketentuan</h1>
          <p className="text-sm text-stone-muted mb-10">
            Terakhir diperbarui: {new Date().toLocaleDateString("id-ID", { year: "numeric", month: "long", day: "numeric" })}
          </p>

          <div className="prose prose-stone max-w-none">
            <section className="mb-8">
              <h2 className="text-xl font-bold text-foreground mb-3">1. Ketentuan Umum</h2>
              <p className="text-foreground/80 leading-relaxed text-sm">
                Dengan melakukan booking melalui {SITE.name}, Anda menyetujui syarat dan ketentuan ini. Pastikan membaca seluruh ketentuan sebelum melakukan pembayaran.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-bold text-foreground mb-3">2. Proses Booking & DP</h2>
              <ul className="list-disc pl-5 text-sm text-foreground/80 space-y-1">
                <li>Booking dianggap sah setelah pembayaran DP 30% diterima dan dikonfirmasi admin.</li>
                <li>DP dapat dibayarkan melalui metode QRIS yang tersedia di halaman booking.</li>
                <li>Sisa pelunasan harus dibayar paling lambat H-3 sebelum tanggal keberangkatan.</li>
                <li>Kwitansi booking akan diterbitkan setelah pembayaran DP terkonfirmasi.</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-bold text-foreground mb-3">3. Pembatalan & Pengembalian Dana</h2>
              <ul className="list-disc pl-5 text-sm text-foreground/80 space-y-1">
                <li>Pembatalan lebih dari 14 hari sebelum keberangkatan: pengembalian DP 100%.</li>
                <li>Pembatalan 7–14 hari sebelum keberangkatan: pengembalian DP 50%.</li>
                <li>Pembatalan kurang dari 7 hari sebelum keberangkatan: DP tidak dapat dikembalikan.</li>
                <li>Force majeure (bencana alam, cuaca ekstrem, penutupan jalur oleh pihak berwenang) dapat mengakibatkan penjadwalan ulang tanpa biaya tambahan atau pengembalian sesuai kebijakan internal.</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-bold text-foreground mb-3">4. Persyaratan Peserta</h2>
              <ul className="list-disc pl-5 text-sm text-foreground/80 space-y-1">
                <li>Peserta wajib dalam kondisi kesehatan yang baik dan tidak memiliki penyakit yang membahayakan saat aktivitas fisik berat.</li>
                <li>Peserta di bawah 18 tahun wajib didampingi orang tua atau wali yang memberikan surat izin.</li>
                <li>Wajib mengikuti arahan pemandu selama perjalanan demi keselaman bersama.</li>
                <li>Peserta wajib membawa dokumen identitas yang masih berlaku.</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-bold text-foreground mb-3">5. Tanggung Jawab & Risiko</h2>
              <p className="text-foreground/80 leading-relaxed text-sm mb-2">
                Pendakian gunung merupakan aktivitas dengan risiko inheren. {SITE.name} telah menyediakan:
              </p>
              <ul className="list-disc pl-5 text-sm text-foreground/80 space-y-1">
                <li>Pemandu bersertifikat dan berpengalaman</li>
                <li>Peralatan standar keselamatan</li>
                <li>Perlengkapan P3K dan asuransi perjalanan dasar</li>
              </ul>
              <p className="text-foreground/80 leading-relaxed text-sm mt-2">
                Namun, setiap peserta tetap bertanggung jawab atas risiko pribadinya. {SITE.name} tidak bertanggung jawab atas kecelakaan akibat kelalaian peserta atau kondisi alam di luar kendali manusiawi.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-bold text-foreground mb-3">6. Perubahan Jadwal & Rute</h2>
              <p className="text-foreground/80 leading-relaxed text-sm">
                {SITE.name} berhak mengubah jadwal atau rute jika diperlukan demi keselamatan (cuaca buruk, kondisi jalur, atau instruksi pihak berwenang). Peserta akan diberitahu secepatnya dan alternatif akan disediakan jika memungkinkan.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-bold text-foreground mb-3">7. Dokumentasi</h2>
              <p className="text-foreground/80 leading-relaxed text-sm">
                Foto dan video yang diambil selama trip dapat digunakan {SITE.name} untuk keperluan promosi dan dokumentasi, kecuali peserta menyatakan secara tertulis bahwa mereka menolak.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-bold text-foreground mb-3">8. Pertanyaan & Kontak</h2>
              <p className="text-foreground/80 leading-relaxed text-sm">
                Untuk pertanyaan terkait syarat dan ketentuan, silakan hubungi admin melalui{" "}
                <a href={waLink()} target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">WhatsApp</a>{" "}
                atau email <a href={`mailto:${SITE.email}`} className="text-accent hover:underline">{SITE.email}</a>.
              </p>
            </section>
          </div>
        </DownloadPDFButton>
      </div>
    </main>
  );
}
