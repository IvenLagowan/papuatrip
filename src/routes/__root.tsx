import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  ScriptOnce,
} from "@tanstack/react-router";

import appCss from "../styles.css?url";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-display font-bold text-primary">404</h1>
        <h2 className="mt-4 text-xl font-semibold">Halaman tidak ditemukan</h2>
        <p className="mt-2 text-sm text-stone-muted">
          Halaman yang Anda cari tidak tersedia atau telah dipindah.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center bg-primary px-6 py-3 text-sm font-display font-medium uppercase tracking-wider text-primary-foreground transition-colors hover:bg-foreground"
          >
            Kembali ke Home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold">Terjadi kesalahan</h1>
        <p className="mt-2 text-sm text-stone-muted">{error.message}</p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => { router.invalidate(); reset(); }}
            className="bg-primary px-6 py-3 text-sm font-display font-medium uppercase tracking-wider text-primary-foreground hover:bg-foreground"
          >
            Coba lagi
          </button>
          <a
            href="/"
            className="border border-stone-200 px-6 py-3 text-sm font-display font-medium uppercase tracking-wider hover:bg-stone-100"
          >
            Home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "PapuaTour — Jasa Trekking Papua Pegunungan" },
      {
        name: "description",
        content:
          "PapuaTour — jasa paket trekking lokal di Papua Pegunungan. Pemandu berpengalaman, rute autentik Kurima & Lembah Baliem, booking via WhatsApp.",
      },
      { name: "author", content: "PapuaTour" },
      { name: "keywords", content: "trekking Papua, paket trekking Kurima, Lembah Baliem, jasa pendakian Papua Pegunungan, open trip Papua" },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "PapuaTour" },
      { property: "og:locale", content: "id_ID" },
      { property: "og:title", content: "PapuaTour — Jasa Trekking Papua Pegunungan" },
      {
        property: "og:description",
        content: "Jelajahi Papua Pegunungan bersama pemandu lokal PapuaTour. Paket trekking aman, autentik, dan personal.",
      },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "PapuaTour — Jasa Trekking Papua Pegunungan" },
      {
        name: "twitter:description",
        content: "Paket trekking lokal Papua Pegunungan. Booking mudah via WhatsApp.",
      },
      { name: "description", content: "Trek Planner Pro is a professional web application for booking trekking tour packages." },
      { property: "og:description", content: "Trek Planner Pro is a professional web application for booking trekking tour packages." },
      { name: "twitter:description", content: "Trek Planner Pro is a professional web application for booking trekking tour packages." },
      { property: "og:image", content: "https://storage.googleapis.com/gpt-engineer-file-uploads/ZPDNMTxGafblQarNymYNwxHJ1Un2/social-images/social-1779632680973-1000455494.webp" },
      { name: "twitter:image", content: "https://storage.googleapis.com/gpt-engineer-file-uploads/ZPDNMTxGafblQarNymYNwxHJ1Un2/social-images/social-1779632680973-1000455494.webp" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;500;700&family=Plus+Jakarta+Sans:wght@400;500;600&display=swap",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "TravelAgency",
          name: "PapuaTour",
          description: "Jasa paket trekking di Papua Pegunungan.",
          url: "https://peak-quest-booking.lovable.app",
          email: "kurimatrip@gmail.com",
          telephone: "+6285254221251",
          address: {
            "@type": "PostalAddress",
            streetAddress: "Jln Kurima",
            addressRegion: "Papua Pegunungan",
            addressCountry: "ID",
          },
        }),
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body>
        <ScriptOnce>{`(function(){try{var t=localStorage.getItem('theme');var d=t?t==='dark':window.matchMedia('(prefers-color-scheme: dark)').matches;if(d)document.documentElement.classList.add('dark');}catch(e){}})();`}</ScriptOnce>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  return (
    <QueryClientProvider client={queryClient}>
      <div className="flex min-h-screen flex-col bg-surface">
        <SiteHeader />
        <main className="flex-1">
          <Outlet />
        </main>
        <SiteFooter />
        <FloatingWhatsApp />
      </div>
    </QueryClientProvider>
  );
}
