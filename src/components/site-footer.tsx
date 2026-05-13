import Link from "next/link";

import { footerNavigation, siteConfig } from "@/data/site";
import { getCategorySummaries } from "@/lib/articles";

export function SiteFooter() {
  const categories = getCategorySummaries().slice(0, 4);

  return (
    <footer className="mt-24 border-t border-black/10 bg-[rgba(17,17,17,0.98)] text-stone-200">
      <div className="container-shell py-16">
        <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr_0.85fr]">
          <div className="space-y-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-stone-500">
              Revista cultural independiente
            </p>
            <p className="font-display text-4xl text-white sm:text-5xl">
              {siteConfig.name}
            </p>
            <p className="max-w-xl text-sm leading-7 text-stone-400">
              {siteConfig.description} El proyecto mantiene una lectura limpia,
              secciones claras y una estructura preparada para monetizacion
              responsable con anuncios visibles.
            </p>
          </div>

          <div>
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.24em] text-stone-500">
              Navegacion
            </h2>
            <div className="mt-5 space-y-3">
              {footerNavigation.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="block text-sm text-stone-300 transition hover:text-white"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.24em] text-stone-500">
              Secciones
            </h2>
            <div className="mt-5 space-y-3">
              {categories.map((category) => (
                <Link
                  key={category.slug}
                  href={`/articulos?categoria=${category.slug}`}
                  className="block text-sm text-stone-300 transition hover:text-white"
                >
                  {category.name}
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-6 text-sm text-stone-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {siteConfig.name}. Todos los derechos reservados.</p>
          <p>Publicaciones semanales, SEO base y bloques listos para Google AdSense.</p>
        </div>
      </div>
    </footer>
  );
}
