import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { z } from "zod";
import { PACKAGES, formatRupiah, waLink, SITE, printInvoice, generateInvoiceRef } from "@/lib/site";
import qrisImg from "@/assets/qris-summitpeak.jpg";
import { Copy, Download, FileText, MessageCircle } from "lucide-react";
import { toast } from "sonner";

const searchSchema = z.object({
  paket: z.string().optional(),
});

export const Route = createFileRoute("/booking")({
  validateSearch: (s) => searchSchema.parse(s),
  head: () => ({
    meta: [
      { title: "Booking Online — PapuaTour" },
      {
        name: "description",
        content:
          "Reservasi paket trekking PapuaTour secara online. Bayar DP via QRIS, konfirmasi instan via WhatsApp, kwitansi siap unduh.",
      },
      { property: "og:title", content: "Booking Trekking — PapuaTour" },
      {
        property: "og:description",
        content: "Pesan paket trekking Papua Pegunungan dalam hitungan menit.",
      },
      { property: "og:url", content: "https://peak-quest-booking.lovable.app/booking" },
    ],
    links: [{ rel: "canonical", href: "https://peak-quest-booking.lovable.app/booking" }],
  }),
  component: BookingPage,
});

const formSchema = z.object({
  name: z.string().trim().min(2, "Nama minimal 2 karakter").max(100),
  phone: z.string().trim().min(8, "Nomor telepon tidak valid").max(20),
  paket: z.string().min(1, "Pilih paket"),
  date: z.string().min(1, "Pilih tanggal"),
  pax: z.coerce.number().int().min(1, "Minimal 1 orang").max(30),
  notes: z.string().max(500).optional(),
  agreeTerms: z.literal(true, {
    errorMap: () => ({ message: "Anda harus menyetujui Kebijakan Privasi dan Syarat & Ketentuan" }),
  }),
});

function BookingPage() {
  const { paket } = Route.useSearch();
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [selected, setSelected] = useState(paket || PACKAGES[0].slug);
  const [pax, setPax] = useState(2);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");
  const [notes, setNotes] = useState("");
  const [agreeTerms, setAgreeTerms] = useState(false);

  const pkg = PACKAGES.find((p) => p.slug === selected) ?? PACKAGES[0];
  const total = pkg.price * pax;
  const dp = Math.round(total * 0.3);

  function validate() {
    const parsed = formSchema.safeParse({ name, phone, paket: selected, date, pax, notes, agreeTerms });
    if (!parsed.success) {
      const errs: Record<string, string> = {};
      parsed.error.issues.forEach((i) => (errs[i.path[0] as string] = i.message));
      setErrors(errs);
      return null;
    }
    setErrors({});
    return parsed.data;
  }

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = validate();
    if (!d) return;
    const pkgName = PACKAGES.find((p) => p.slug === d.paket)?.name ?? d.paket;
    const msg = `Halo PapuaTour, saya ingin booking:
• Nama: ${d.name}
• No. HP: ${d.phone}
• Paket: ${pkgName}
• Tanggal: ${d.date}
• Jumlah: ${d.pax} orang
• Catatan: ${d.notes || "-"}`;
    window.open(waLink(msg), "_blank");
  }

  function paymentLink() {
    const d = validate();
    if (!d) return "#";
    const pkgName = PACKAGES.find((p) => p.slug === d.paket)?.name ?? d.paket;
    const lineTotal = formatRupiah(pkg.price * d.pax);
    const lineDp = formatRupiah(Math.round(pkg.price * d.pax * 0.3));
    const msg = `Halo admin ${SITE.name}, saya ingin mengirimkan bukti pembayaran DP untuk booking berikut:

📋 Detail Booking
• Nama: ${d.name}
• No. HP: ${d.phone}
• Paket: ${pkgName}
• Tanggal: ${d.date}
• Jumlah Peserta: ${d.pax} orang
• Total: ${lineTotal}

💰 Nominal DP (30%): ${lineDp}

Mohon konfirmasi setelah bukti transfer saya kirim. Terima kasih! 🙏`;
    return waLink(msg);
  }

  function handlePaymentClick(e: React.MouseEvent<HTMLButtonElement>) {
    if (!agreeTerms) {
      e.preventDefault();
      toast.error("Anda harus menyetujui Kebijakan Privasi dan Syarat & Ketentuan sebelum melanjutkan pembayaran");
      setErrors((prev) => ({ ...prev, agreeTerms: "Anda harus menyetujui Kebijakan Privasi dan Syarat & Ketentuan" }));
      return;
    }
    const link = paymentLink();
    if (link === "#") {
      e.preventDefault();
    } else {
      window.open(link, "_blank", "noopener,noreferrer");
    }
  }

  function handleDownloadInvoice() {
    const d = validate();
    if (!d) {
      toast.error("Lengkapi form booking terlebih dahulu");
      return;
    }
    const pkgSel = PACKAGES.find((p) => p.slug === d.paket) ?? pkg;
    const lineTotal = pkgSel.price * d.pax;
    printInvoice({
      ref: generateInvoiceRef(d.name),
      name: d.name,
      phone: d.phone,
      date: d.date,
      pax: d.pax,
      pkg: pkgSel,
      total: lineTotal,
      dp: Math.round(lineTotal * 0.3),
      notes: d.notes,
    });
  }

  return (
    <section className="px-6 md:px-8 py-16 max-w-6xl mx-auto">
      <span className="inline-block px-3 py-1 border border-primary/20 text-primary text-xs font-bold tracking-widest uppercase">
        Reservasi Online
      </span>
      <h1 className="text-5xl md:text-7xl font-display font-bold tracking-tighter mt-4">
        BOOKING
      </h1>
      <p className="text-lg text-stone-muted mt-4 max-w-2xl">
        Isi form di bawah, tim kami akan mengkonfirmasi ketersediaan slot via WhatsApp dalam 1×24 jam.
      </p>

      <div className="grid md:grid-cols-[1fr_360px] gap-12 mt-12">
        <form onSubmit={onSubmit} className="space-y-6">
          <Field
            label="Nama Lengkap"
            name="name"
            required
            error={errors.name}
            value={name}
            onChange={setName}
          />
          <Field
            label="Nomor WhatsApp"
            name="phone"
            type="tel"
            placeholder="08xx-xxxx-xxxx"
            required
            error={errors.phone}
            value={phone}
            onChange={setPhone}
          />

          <div>
            <label className="block text-xs font-bold uppercase tracking-widest text-stone-muted mb-2">
              Paket
            </label>
            <select
              name="paket"
              value={selected}
              onChange={(e) => setSelected(e.target.value)}
              className="w-full bg-card border border-stone-200 px-4 py-3 text-sm focus:border-accent outline-none"
            >
              {PACKAGES.map((p) => (
                <option key={p.slug} value={p.slug}>
                  {p.name} — {p.duration}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Field
              label="Tanggal Berangkat"
              name="date"
              type="date"
              required
              error={errors.date}
              value={date}
              onChange={setDate}
            />
            <div>
              <label className="block text-xs font-bold uppercase tracking-widest text-stone-muted mb-2">
                Jumlah Peserta
              </label>
              <input
                name="pax"
                type="number"
                min={1}
                max={30}
                value={pax}
                onChange={(e) => setPax(Math.max(1, Number(e.target.value) || 1))}
                className="w-full bg-card border border-stone-200 px-4 py-3 text-sm focus:border-accent outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-widest text-stone-muted mb-2">
              Catatan (opsional)
            </label>
            <textarea
              name="notes"
              rows={4}
              maxLength={500}
              placeholder="Permintaan khusus, kondisi medis, dll."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full bg-card border border-stone-200 px-4 py-3 text-sm focus:border-accent outline-none resize-none"
            />
          </div>

          <div className="flex items-start gap-3">
            <input
              id="agreeTerms"
              name="agreeTerms"
              type="checkbox"
              checked={agreeTerms}
              onChange={(e) => setAgreeTerms(e.target.checked)}
              className="mt-1 h-4 w-4 accent-accent shrink-0"
            />
            <label htmlFor="agreeTerms" className="text-sm text-stone-700 dark:text-stone-300 leading-relaxed cursor-pointer">
              <span className="inline-flex items-center gap-2 flex-wrap">
                Saya menyetujui{" "}
                <Link to="/kebijakan-privasi" className="underline hover:text-accent">
                  Kebijakan Privasi
                </Link>{" "}
                dan{" "}
                <Link to="/syarat-ketentuan" className="underline hover:text-accent">
                  Syarat & Ketentuan
                </Link>{" "}
                yang berlaku.
                <span className="text-[10px] bg-destructive text-destructive-foreground px-1.5 py-0.5 rounded font-bold uppercase tracking-wide">
                  Wajib
                </span>
              </span>
            </label>
          </div>
          {errors.agreeTerms && <p className="text-xs text-destructive -mt-4">{errors.agreeTerms}</p>}

          <button
            type="submit"
            className="w-full bg-accent text-accent-foreground py-4 font-display font-bold uppercase tracking-wider hover:shadow-elegant transition-shadow"
          >
            Kirim & Lanjut ke WhatsApp
          </button>
        </form>

        <aside className="bg-primary text-primary-foreground p-8 h-fit md:sticky md:top-24">
          <p className="text-[10px] uppercase tracking-widest text-primary-foreground/60">
            Ringkasan
          </p>
          <h3 className="font-display font-bold text-2xl mt-2">{pkg.name}</h3>
          <p className="text-sm text-primary-foreground/70 mt-1">
            {pkg.mountain} · {pkg.elevation}
          </p>

          <dl className="space-y-3 mt-6 border-t border-primary-foreground/15 pt-6 text-sm">
            <Row k="Durasi" v={pkg.duration} />
            <Row k="Tingkat" v={pkg.difficulty} />
            <Row k="Harga / orang" v={formatRupiah(pkg.price)} />
            <Row k="Jumlah peserta" v={`${pax} orang`} />
          </dl>

          <div className="border-t border-primary-foreground/15 pt-4 mt-4 flex justify-between items-baseline">
            <span className="text-xs uppercase tracking-widest text-primary-foreground/60">
              Estimasi total
            </span>
            <span className="font-display font-bold text-2xl text-accent">
              {formatRupiah(total)}
            </span>
          </div>

          <div className="border-t border-primary-foreground/15 pt-4 mt-4 flex justify-between items-baseline">
            <span className="text-xs uppercase tracking-widest text-primary-foreground/60">
              DP 30%
            </span>
            <span className="font-display font-bold text-xl text-accent">
              {formatRupiah(dp)}
            </span>
          </div>

          <p className="text-xs text-primary-foreground/60 mt-6 leading-relaxed">
            DP 30% via QRIS untuk konfirmasi slot. Pelunasan H-3 keberangkatan.
          </p>
        </aside>
      </div>

      <div id="pembayaran" className="mt-24 grid md:grid-cols-2 gap-12 items-start border-t border-stone-200 pt-16">
        <div>
          <span className="inline-block px-3 py-1 border border-primary/20 text-primary text-xs font-bold tracking-widest uppercase">
            Langkah 2 · Pembayaran
          </span>
          <h2 className="text-4xl md:text-5xl font-display font-bold tracking-tighter mt-4">
            BAYAR VIA QRIS
          </h2>
          <p className="text-stone-muted mt-4 leading-relaxed">
            Scan QRIS di samping menggunakan aplikasi mobile banking, GoPay, OVO, DANA, ShopeePay,
            atau e-wallet lainnya yang mendukung QRIS.
          </p>

          <ol className="mt-8 space-y-4 text-sm">
            {[
              "Isi form booking di atas.",
              "Scan kode QRIS menggunakan e-wallet / m-banking.",
              `Bayar DP sebesar ${formatRupiah(dp)} sesuai ringkasan di samping.`,
              "Screenshot bukti transfer.",
              "Tekan tombol Kirim Bukti Bayar di bawah untuk mengirim bukti ke admin via WhatsApp.",
            ].map((step, i) => (
              <li key={i} className="flex gap-4">
                <span className="font-display font-bold text-accent w-8 shrink-0">
                  0{i + 1}
                </span>
                <span className="text-stone-700">{step}</span>
              </li>
            ))}
          </ol>

          <div className="flex flex-wrap gap-3 mt-8">
            <button
              type="button"
              onClick={handlePaymentClick}
              disabled={!agreeTerms}
              className={`bg-whatsapp text-white px-6 py-3 font-display font-bold text-sm uppercase tracking-wider inline-flex items-center gap-2 hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none`}
            >
              <MessageCircle className="h-4 w-4" /> Kirim Bukti Bayar
            </button>
            <a
              href={qrisImg}
              download="QRIS-PapuaTour.jpg"
              className="border border-stone-300 px-6 py-3 font-display font-bold text-sm uppercase tracking-wider hover:bg-stone-100 inline-flex items-center gap-2"
            >
              <Download className="h-4 w-4" /> Simpan QRIS
            </a>
            <button
              type="button"
              onClick={handleDownloadInvoice}
              className="border border-primary bg-primary text-primary-foreground px-6 py-3 font-display font-bold text-sm uppercase tracking-wider hover:opacity-90 inline-flex items-center gap-2"
            >
              <FileText className="h-4 w-4" /> Unduh Kwitansi
            </button>
          </div>
        </div>

        <div className="bg-card border border-stone-200 p-6 md:p-8 shadow-elegant">
          <div className="flex items-center justify-between mb-4">
            <p className="text-[10px] uppercase tracking-widest text-stone-muted font-bold">
              QRIS Dinamis · All Payments
            </p>
            <p className="font-display font-bold text-sm">{SITE.name}</p>
          </div>

          <div className="bg-primary text-primary-foreground p-5 mb-5">
            <p className="text-[10px] uppercase tracking-widest text-primary-foreground/60">
              {pkg.name} · {pax} orang
            </p>
            <div className="mt-3 flex items-baseline justify-between gap-3">
              <span className="text-xs uppercase tracking-widest text-primary-foreground/70">
                DP 30%
              </span>
              <span className="font-display font-bold text-2xl text-accent">
                {formatRupiah(dp)}
              </span>
            </div>
            <div className="mt-2 flex items-baseline justify-between gap-3">
              <span className="text-[10px] uppercase tracking-widest text-primary-foreground/60">
                Total
              </span>
              <span className="font-display font-bold text-sm text-primary-foreground/90">
                {formatRupiah(total)}
              </span>
            </div>
            <button
              type="button"
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(String(dp));
                  toast.success(`Nominal DP ${formatRupiah(dp)} disalin`);
                } catch {
                  toast.error("Gagal menyalin nominal");
                }
              }}
              className="mt-4 w-full bg-accent text-accent-foreground py-2.5 font-display font-bold text-xs uppercase tracking-wider inline-flex items-center justify-center gap-2 hover:opacity-90"
            >
              <Copy className="h-3.5 w-3.5" /> Salin Nominal DP
            </button>
          </div>

          <img
            src={qrisImg}
            alt="QRIS pembayaran PapuaTour"
            width={768}
            height={768}
            loading="lazy"
            className="w-full aspect-square object-contain bg-white"
          />
          <p className="text-xs text-stone-muted mt-4 text-center leading-relaxed">
            Scan QRIS, lalu masukkan nominal <strong className="text-primary">{formatRupiah(dp)}</strong> di aplikasi e-wallet / m-banking.
          </p>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
  placeholder,
  error,
  value,
  onChange,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
  error?: string;
  value: string;
  onChange: (val: string) => void;
}) {
  return (
    <div>
      <label className="block text-xs font-bold uppercase tracking-widest text-stone-muted mb-2">
        {label}
      </label>
      <input
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full bg-card border border-stone-200 px-4 py-3 text-sm focus:border-accent outline-none"
      />
      {error && <p className="text-xs text-destructive mt-1">{error}</p>}
    </div>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex justify-between gap-4">
      <dt className="text-primary-foreground/60">{k}</dt>
      <dd className="font-medium text-right">{v}</dd>
    </div>
  );
}
