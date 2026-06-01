import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import { SITE, waLink, PACKAGES, formatRupiah } from "@/lib/site";
import { ThemeToggle } from "@/components/ThemeToggle";
import logo from "@/assets/logo-papuatour.png";

const nav = [
  { to: "/", label: "Home" },
  { to: "/paket", label: "Paket" },
  { to: "/tentang", label: "Tentang" },
  { to: "/galeri", label: "Galeri" },
  { to: "/kontak", label: "Kontak" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [pkgOpen, setPkgOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-surface/85 backdrop-blur-md border-b border-border">
      <nav className="flex items-center justify-between px-6 md:px-8 py-4 max-w-7xl mx-auto">
        <Link to="/" className="flex items-center gap-2 text-2xl font-display font-bold tracking-tight text-primary uppercase">
          <img src={logo} alt={`${SITE.name} logo`} width={40} height={40} className="h-10 w-10 object-contain" />
          <span>{SITE.name}</span>
        </Link>

        <div className="hidden md:flex items-center gap-7 font-medium text-sm uppercase tracking-wider">
          {nav.map((n) =>
            n.to === "/paket" ? (
              <div
                key={n.to}
                className="relative"
                onMouseEnter={() => setPkgOpen(true)}
                onMouseLeave={() => setPkgOpen(false)}
              >
                <Link
                  to={n.to}
                  activeProps={{ className: "text-accent" }}
                  className="inline-flex items-center gap-1 hover:text-accent transition-colors"
                >
                  {n.label} <ChevronDown className="h-3 w-3" />
                </Link>
                {pkgOpen && (
                  <div className="absolute left-0 top-full pt-3">
                    <div className="w-72 bg-card border border-border shadow-elegant">
                      <div className="px-4 py-2 text-[10px] uppercase tracking-widest text-stone-muted border-b border-border">
                        Paket Tersedia
                      </div>
                      <ul>
                        {PACKAGES.map((p) => (
                          <li key={p.slug}>
                            <Link
                              to="/booking"
                              search={{ paket: p.slug }}
                              className="flex items-center justify-between gap-3 px-4 py-3 hover:bg-secondary transition-colors"
                            >
                              <span>
                                <span className="block text-sm font-semibold normal-case tracking-normal text-foreground">
                                  {p.name}
                                </span>
                                <span className="block text-[10px] text-stone-muted tracking-widest">
                                  {p.region} · {p.duration}
                                </span>
                              </span>
                              <span className="text-xs font-bold text-accent normal-case">
                                {formatRupiah(p.price)}
                              </span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                      <Link
                        to="/paket"
                        className="block text-center px-4 py-2 text-[11px] uppercase tracking-widest bg-secondary hover:bg-primary hover:text-primary-foreground transition-colors"
                      >
                        Lihat semua paket →
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <Link
                key={n.to}
                to={n.to}
                activeOptions={{ exact: n.to === "/" }}
                activeProps={{ className: "text-accent" }}
                className="hover:text-accent transition-colors"
              >
                {n.label}
              </Link>
            ),
          )}
        </div>

        <div className="hidden md:flex items-center gap-3">
          <ThemeToggle />
          <a
            href={waLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-primary text-primary-foreground px-6 py-3 font-display font-medium hover:bg-foreground transition-colors text-sm uppercase tracking-wider"
          >
            Book Now
          </a>
        </div>

        <div className="md:hidden flex items-center gap-2">
          <ThemeToggle />
          <button
            aria-label="Toggle menu"
            onClick={() => setOpen((v) => !v)}
            className="p-2 -mr-2"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="md:hidden border-t border-border bg-surface px-6 py-6 space-y-4">
          {nav.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              onClick={() => setOpen(false)}
              activeOptions={{ exact: n.to === "/" }}
              activeProps={{ className: "text-accent" }}
              className="block text-sm uppercase tracking-wider font-medium"
            >
              {n.label}
            </Link>
          ))}
          <div className="border-t border-border pt-4">
            <div className="text-[10px] uppercase tracking-widest text-stone-muted mb-3">
              Paket Tersedia
            </div>
            <ul className="space-y-2">
              {PACKAGES.map((p) => (
                <li key={p.slug}>
                  <Link
                    to="/booking"
                    search={{ paket: p.slug }}
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-between text-sm"
                  >
                    <span>{p.name}</span>
                    <span className="text-xs font-bold text-accent">{formatRupiah(p.price)}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <a
            href={waLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="block text-center bg-primary text-primary-foreground px-6 py-3 font-display font-medium text-sm uppercase tracking-wider"
          >
            Book Now
          </a>
        </div>
      )}
    </header>
  );
}
