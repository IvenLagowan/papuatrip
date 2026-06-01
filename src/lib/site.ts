export const SITE = {
  name: "PapuaTour",
  tagline: "Jasa Trekking Papua Pegunungan",
  whatsapp: "6285254221251",
  email: "kurimatrip@gmail.com",
  address: "Jln Kurima, Papua Pegunungan",
  mapsEmbed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d63209.84947!2d139.45!3d-4.45!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sKurima!5e0!3m2!1sen!2sid!4v1700000000000",
};

export function waLink(message = "Halo PapuaTour, saya tertarik dengan paket trekking Anda.") {
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`;
}

export type Pkg = {
  slug: string;
  name: string;
  region: "JAWA" | "LOMBOK" | "SUMATERA";
  mountain: string;
  elevation: string;
  duration: string;
  difficulty: "Easy" | "Moderate" | "Difficult";
  price: number;
  image: string;
  summary: string;
};

import rinjani from "@/assets/pkg-rinjani.jpg";
import semeru from "@/assets/pkg-semeru.jpg";
import prau from "@/assets/pkg-prau.jpg";

export const PACKAGES: Pkg[] = [
  {
    slug: "exotic-rinjani",
    name: "Exotic Rinjani",
    region: "LOMBOK",
    mountain: "Mount Rinjani",
    elevation: "3.726 mdpl",
    duration: "3 Hari 2 Malam",
    difficulty: "Moderate",
    price: 2450000,
    image: rinjani,
    summary:
      "Pendakian via jalur Senaru menuju Plawangan dan Danau Segara Anak yang memukau.",
  },
  {
    slug: "semeru-mahameru",
    name: "Semeru Mahameru",
    region: "JAWA",
    mountain: "Mount Semeru",
    elevation: "3.676 mdpl",
    duration: "4 Hari 3 Malam",
    difficulty: "Difficult",
    price: 1850000,
    image: semeru,
    summary:
      "Ekspedisi ke atap Pulau Jawa via Ranu Pani, melewati Ranu Kumbolo dan Tanjakan Cinta.",
  },
  {
    slug: "prau-golden-sunrise",
    name: "Prau Golden Sunrise",
    region: "JAWA",
    mountain: "Mount Prau",
    elevation: "2.565 mdpl",
    duration: "2 Hari 1 Malam",
    difficulty: "Easy",
    price: 750000,
    image: prau,
    summary:
      "Pendakian ramah pemula dengan sunrise terbaik se-Asia Tenggara di dataran tinggi Dieng.",
  },
];

export const TESTIMONIALS = [
  {
    quote:
      "Pengalaman terbaik mendaki Rinjani. Semua detail diperhatikan, dari tenda yang bersih sampai makanan yang luar biasa enak di atas gunung. PapuaTour memang juara!",
    name: "Andini Prasetya",
    role: "Solo Traveler · Jakarta",
  },
  {
    quote:
      "Pemandunya ramah, profesional, dan sangat memperhatikan keselamatan. Anak saya yang baru pertama mendaki pun merasa aman. Wajib coba!",
    name: "Budi Santoso",
    role: "Family Trip · Surabaya",
  },
  {
    quote:
      "Itinerary fleksibel, fotografi grup juga dibantu. Semeru jadi pengalaman tak terlupakan. Sampai jumpa di trip berikutnya!",
    name: "Maria Hartono",
    role: "Group Adventure · Bandung",
  },
];

export function formatRupiah(n: number) {
  return "Rp " + n.toLocaleString("id-ID");
}

export type InvoiceData = {
  ref: string;
  name: string;
  phone: string;
  date: string;
  pax: number;
  pkg: Pkg;
  total: number;
  dp: number;
  notes?: string;
};

export function generateInvoiceRef(name: string) {
  const now = new Date();
  const ymd =
    now.getFullYear().toString().slice(-2) +
    String(now.getMonth() + 1).padStart(2, "0") +
    String(now.getDate()).padStart(2, "0");
  const hms =
    String(now.getHours()).padStart(2, "0") +
    String(now.getMinutes()).padStart(2, "0") +
    String(now.getSeconds()).padStart(2, "0");
  const initial = (name.trim()[0] || "X").toUpperCase();
  const rnd = Math.floor(Math.random() * 900 + 100);
  return `SP-${ymd}-${hms}-${initial}${rnd}`;
}

export function printInvoice(data: InvoiceData) {
  const w = window.open("", "_blank", "width=820,height=1000");
  if (!w) return;
  const issued = new Date().toLocaleString("id-ID", {
    dateStyle: "long",
    timeStyle: "short",
  });
  const html = `<!doctype html><html lang="id"><head><meta charset="utf-8"/>
<title>Kwitansi ${data.ref} — ${SITE.name}</title>
<style>
  *{box-sizing:border-box} body{font-family:Georgia,'Times New Roman',serif;color:#1c1917;margin:0;padding:48px;max-width:780px;margin:0 auto;line-height:1.55}
  .head{display:flex;justify-content:space-between;align-items:flex-start;border-bottom:2px solid #1c1917;padding-bottom:16px;margin-bottom:24px}
  .brand{font-family:Helvetica,Arial,sans-serif;font-size:11px;letter-spacing:.25em;text-transform:uppercase;color:#057a55;font-weight:700}
  .title{font-size:36px;margin:4px 0 0;letter-spacing:-.02em}
  .meta{font-family:Helvetica,Arial,sans-serif;font-size:12px;color:#57534e;text-align:right}
  .ref{font-family:Helvetica,Arial,sans-serif;font-size:13px;letter-spacing:.1em;background:#1c1917;color:#fff;padding:6px 10px;display:inline-block;margin-top:6px}
  h2{font-family:Helvetica,Arial,sans-serif;font-size:11px;text-transform:uppercase;letter-spacing:.18em;color:#78716c;margin:24px 0 8px}
  table{width:100%;border-collapse:collapse;font-family:Helvetica,Arial,sans-serif;font-size:13px}
  th,td{text-align:left;padding:9px 0;border-bottom:1px solid #e7e5e4;vertical-align:top}
  th{color:#78716c;font-weight:600;text-transform:uppercase;letter-spacing:.1em;font-size:11px;width:38%}
  .num{text-align:right}
  .total-row td{border-top:2px solid #1c1917;border-bottom:none;padding-top:14px;font-weight:700}
  .dp{background:#fef3c7;padding:14px;margin-top:18px;font-family:Helvetica,Arial,sans-serif;font-size:13px;display:flex;justify-content:space-between;align-items:center}
  .dp .label{text-transform:uppercase;letter-spacing:.15em;font-size:11px;color:#78716c;font-weight:700}
  .dp .amt{font-size:24px;color:#b45309;font-weight:700}
  .foot{margin-top:36px;padding-top:16px;border-top:2px solid #1c1917;font-family:Helvetica,Arial,sans-serif;font-size:12px;color:#57534e}
  .stamp{margin-top:24px;border:2px dashed #057a55;color:#057a55;padding:10px 16px;display:inline-block;font-family:Helvetica,Arial,sans-serif;font-size:11px;text-transform:uppercase;letter-spacing:.2em;font-weight:700}
  @media print{body{padding:24px} .noprint{display:none}}
  .btn{display:inline-block;background:#057a55;color:#fff;padding:10px 18px;text-decoration:none;font-family:Helvetica,Arial,sans-serif;font-size:12px;letter-spacing:.15em;text-transform:uppercase;margin-bottom:16px;border:0;cursor:pointer}
</style></head><body>
<button class="btn noprint" onclick="window.print()">Simpan / Cetak PDF</button>
<div class="head">
  <div>
    <div class="brand">${SITE.name} · ${SITE.tagline}</div>
    <h1 class="title">KWITANSI BOOKING</h1>
    <div class="ref">REF · ${data.ref}</div>
  </div>
  <div class="meta">
    Diterbitkan<br/><strong>${issued}</strong><br/><br/>
    WhatsApp +${SITE.whatsapp}<br/>${SITE.email}
  </div>
</div>

<h2>Data Pelanggan</h2>
<table>
  <tr><th>Nama</th><td>${data.name}</td></tr>
  <tr><th>No. WhatsApp</th><td>${data.phone}</td></tr>
  <tr><th>Tanggal Berangkat</th><td>${data.date}</td></tr>
  ${data.notes ? `<tr><th>Catatan</th><td>${data.notes}</td></tr>` : ""}
</table>

<h2>Detail Paket</h2>
<table>
  <tr><th>Paket</th><td>${data.pkg.name}</td></tr>
  <tr><th>Gunung</th><td>${data.pkg.mountain} · ${data.pkg.elevation}</td></tr>
  <tr><th>Durasi</th><td>${data.pkg.duration}</td></tr>
  <tr><th>Tingkat</th><td>${data.pkg.difficulty}</td></tr>
</table>

<h2>Rincian Biaya</h2>
<table>
  <tr><th>Harga / orang</th><td class="num">${formatRupiah(data.pkg.price)}</td></tr>
  <tr><th>Jumlah peserta</th><td class="num">${data.pax} orang</td></tr>
  <tr class="total-row"><td>TOTAL</td><td class="num">${formatRupiah(data.total)}</td></tr>
</table>

<div class="dp">
  <span class="label">DP 30% (Dibayar via QRIS)</span>
  <span class="amt">${formatRupiah(data.dp)}</span>
</div>

<div class="stamp">Menunggu Konfirmasi Pembayaran</div>

<div class="foot">
  Kwitansi ini sah sebagai tanda booking setelah pembayaran DP dikonfirmasi admin via WhatsApp.<br/>
  Pelunasan paling lambat H-3 keberangkatan. Simpan nomor referensi untuk komunikasi selanjutnya.<br/><br/>
  ${SITE.name} — ${SITE.address}
</div>
<script>setTimeout(()=>window.print(),400);</script>
</body></html>`;
  w.document.write(html);
  w.document.close();
}

export function printPackagePDF(p: Pkg) {
  const w = window.open("", "_blank", "width=820,height=1000");
  if (!w) return;
  const html = `<!doctype html><html lang="id"><head><meta charset="utf-8"/>
<title>${p.name} — ${SITE.name}</title>
<style>
  *{box-sizing:border-box} body{font-family:Georgia,'Times New Roman',serif;color:#1c1917;margin:0;padding:48px;max-width:780px;margin:0 auto;line-height:1.55}
  .brand{font-family:Helvetica,Arial,sans-serif;font-size:11px;letter-spacing:.25em;text-transform:uppercase;color:#057a55;font-weight:700}
  h1{font-size:42px;margin:8px 0 4px;letter-spacing:-.02em}
  .sub{color:#78716c;font-size:13px;font-family:Helvetica,Arial,sans-serif;text-transform:uppercase;letter-spacing:.15em}
  img{width:100%;height:320px;object-fit:cover;margin:24px 0;border:1px solid #e7e5e4}
  table{width:100%;border-collapse:collapse;margin:16px 0;font-family:Helvetica,Arial,sans-serif;font-size:13px}
  th,td{text-align:left;padding:10px 0;border-bottom:1px solid #e7e5e4}
  th{color:#78716c;font-weight:600;text-transform:uppercase;letter-spacing:.1em;font-size:11px;width:40%}
  .price{font-size:28px;color:#b45309;font-weight:700;font-family:Helvetica,Arial,sans-serif}
  ul{font-family:Helvetica,Arial,sans-serif;font-size:13px;padding-left:18px}
  .foot{margin-top:32px;padding-top:16px;border-top:2px solid #1c1917;font-family:Helvetica,Arial,sans-serif;font-size:12px;color:#57534e}
  @media print{body{padding:24px} .noprint{display:none}}
  .btn{display:inline-block;background:#057a55;color:#fff;padding:10px 18px;text-decoration:none;font-family:Helvetica,Arial,sans-serif;font-size:12px;letter-spacing:.15em;text-transform:uppercase;margin-bottom:16px;border:0;cursor:pointer}
</style></head><body>
<button class="btn noprint" onclick="window.print()">Simpan / Cetak PDF</button>
<div class="brand">${SITE.name} · ${p.region}</div>
<h1>${p.name}</h1>
<div class="sub">${p.mountain} · ${p.elevation}</div>
<img src="${p.image}" alt="${p.mountain}"/>
<p>${p.summary}</p>
<table>
  <tr><th>Durasi</th><td>${p.duration}</td></tr>
  <tr><th>Tingkat Kesulitan</th><td>${p.difficulty}</td></tr>
  <tr><th>Ketinggian</th><td>${p.elevation}</td></tr>
  <tr><th>Harga / orang</th><td class="price">${formatRupiah(p.price)}</td></tr>
</table>
<h3 style="font-family:Helvetica,Arial,sans-serif;font-size:13px;text-transform:uppercase;letter-spacing:.15em;margin-top:24px">Sudah Termasuk</h3>
<ul>
  <li>Pemandu bersertifikat & porter</li>
  <li>Tenda, sleeping bag, matras, peralatan masak</li>
  <li>Makan 3x sehari + snack & air mineral</li>
  <li>Tiket masuk taman nasional & SIMAKSI</li>
  <li>Transportasi lokal dari meeting point</li>
  <li>Dokumentasi perjalanan (foto/video)</li>
  <li>P3K & asuransi perjalanan</li>
</ul>
<h3 style="font-family:Helvetica,Arial,sans-serif;font-size:13px;text-transform:uppercase;letter-spacing:.15em;margin-top:24px">Pembayaran</h3>
<ul>
  <li>DP 30% via QRIS untuk konfirmasi slot</li>
  <li>Pelunasan paling lambat H-3 keberangkatan</li>
  <li>Bukti pembayaran dikirim ke admin via WhatsApp</li>
</ul>
<div class="foot">
  ${SITE.name} — ${SITE.tagline}<br/>
  WhatsApp: +${SITE.whatsapp} · Email: ${SITE.email}<br/>
  ${SITE.address}
</div>
<script>setTimeout(()=>window.print(),400);</script>
</body></html>`;
  w.document.write(html);
  w.document.close();
}
