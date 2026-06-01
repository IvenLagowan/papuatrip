import { Link } from "@tanstack/react-router";
import { MessageCircle } from "lucide-react";
import { SITE, waLink } from "@/lib/site";
import logo from "@/assets/logo-papuatour.png";

export function SiteFooter() {
  return (
    <footer className="border-t border-stone-200 bg-surface">
      <div className="px-6 md:px-8 py-16 max-w-7xl mx-auto grid md:grid-cols-4 gap-12">
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <img src={logo} alt={`${SITE.name} logo`} width={40} height={40} loading="lazy" className="h-10 w-10 object-contain" />
            <span className="text-2xl font-display font-bold text-primary uppercase">{SITE.name}</span>
          </div>
          <p className="text-sm text-stone-muted leading-relaxed">
            Jasa trekking lokal di Papua Pegunungan. Pemandu berpengalaman, rute autentik, dan
            layanan personal untuk setiap petualangan.
          </p>
          <a
            href={waLink()}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Chat WhatsApp ${SITE.name}`}
            className="inline-flex items-center gap-2 bg-whatsapp text-white px-4 py-2 text-xs font-bold uppercase tracking-widest hover:opacity-90 transition-opacity"
          >
            <MessageCircle className="h-4 w-4" /> WhatsApp Kami
          </a>
        </div>
        <div>
          <h5 className="font-bold mb-6 uppercase text-xs tracking-widest text-stone-muted">
            Lokasi Kami
          </h5>
          <p className="text-sm text-foreground/80 leading-relaxed">{SITE.address}</p>
          <p className="text-sm text-foreground/80 mt-3">
            <span className="text-stone-muted">Email · </span>
            <a href={`mailto:${SITE.email}`} className="hover:text-accent">{SITE.email}</a>
          </p>
        </div>
        <div>
          <h5 className="font-bold mb-6 uppercase text-xs tracking-widest text-stone-muted">
            Navigasi
          </h5>
          <ul className="text-sm space-y-3 text-foreground/80 font-medium">
            <li><Link to="/tentang" className="hover:text-accent">Tentang Kami</Link></li>
            <li><Link to="/paket" className="hover:text-accent">Paket Pendakian</Link></li>
            <li><Link to="/galeri" className="hover:text-accent">Galeri</Link></li>
            <li><Link to="/booking" className="hover:text-accent">Booking</Link></li>
            <li><Link to="/kontak" className="hover:text-accent">Kontak</Link></li>
          </ul>
        </div>
        <div>
          <h5 className="font-bold mb-6 uppercase text-xs tracking-widest text-stone-muted">
            Newsletter
          </h5>
          <p className="text-sm text-stone-muted mb-4">Jadwal trip terbaru langsung ke inbox.</p>
          <form
            onSubmit={(e) => e.preventDefault()}
            className="flex border border-stone-200 bg-white"
          >
            <input
              type="email"
              required
              placeholder="Email anda"
              className="bg-transparent px-4 py-3 text-sm w-full outline-none"
            />
            <button className="bg-primary text-primary-foreground px-4 text-sm uppercase font-bold tracking-widest hover:bg-foreground transition-colors">
              →
            </button>
          </form>
        </div>
      </div>
      <div className="border-t border-stone-200 px-6 md:px-8 py-6 max-w-7xl mx-auto text-xs text-stone-muted flex flex-col md:flex-row justify-between items-center gap-3">
        <span>© {new Date().getFullYear()} {SITE.name}. All rights reserved.</span>
        <div className="flex items-center gap-4">
          <Link to="/kebijakan-privasi" className="hover:text-accent transition-colors">Kebijakan Privasi</Link>
          <span className="text-stone-200">|</span>
          <Link to="/syarat-ketentuan" className="hover:text-accent transition-colors">Syarat & Ketentuan</Link>
        </div>
        <span className="uppercase tracking-widest">Developed by Iven Lagowan</span>
      </div>
    </footer>
  );
}
