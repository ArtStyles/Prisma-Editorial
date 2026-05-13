"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

import { navigation, siteConfig } from "@/data/site";

function isNavigationActive(href: string, pathname: string) {
  if (href === "/") {
    return pathname === "/";
  }

  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="relative z-40 border-b border-black/10 bg-[rgba(251,248,243,0.98)]">
      <div className="hidden border-b border-black/8 lg:block">
        <div className="container-shell flex items-center justify-center gap-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-stone-500">
          <span>Revista cultural independiente</span>
          <span className="h-1 w-1 rounded-full bg-stone-300" />
          <span>{siteConfig.publicationCadence}</span>
          <span className="h-1 w-1 rounded-full bg-stone-300" />
          <Link
            href="/politica-editorial"
            className="transition hover:text-slate-950"
            onClick={() => setMobileMenuOpen(false)}
          >
            Politica editorial
          </Link>
        </div>
      </div>

      <div className="container-shell py-3 lg:py-4">
        <div className="grid items-center gap-4 lg:grid-cols-[auto_1fr_auto]">
          <div className="hidden lg:block">
            <span className="rounded-full border border-black/8 bg-white px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-stone-500">
              Edicion semanal
            </span>
          </div>

          <div className="flex items-center justify-between gap-4 lg:block">
            <Link
              href="/"
              className="block text-left lg:text-center"
              onClick={() => setMobileMenuOpen(false)}
            >
              <p className="font-display text-[2.35rem] leading-none text-slate-950 sm:text-[2.9rem] lg:text-[3.15rem]">
                {siteConfig.name}
              </p>
              <p className="mt-1 text-[10px] uppercase tracking-[0.3em] text-stone-500 lg:text-[11px]">
                Cine Moda Literatura Variados
              </p>
            </Link>

            <button
              type="button"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-black/10 bg-white text-slate-900 lg:hidden"
              aria-label="Abrir menú"
              onClick={() => setMobileMenuOpen((current) => !current)}
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
              >
                <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
              </svg>
            </button>
          </div>

          <div className="hidden justify-end lg:flex">
            <Link
              href="/articulos"
              className="rounded-full border border-black/10 bg-slate-950 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-rose-900"
            >
              Ir al archivo
            </Link>
          </div>
        </div>

        <nav className="mt-3 hidden border-t border-black/8 pt-3 lg:block">
          <div className="flex items-center justify-center gap-6 xl:gap-8">
            {navigation.map((item) => {
              const isActive = isNavigationActive(item.href, pathname);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`border-b pb-1 text-sm font-semibold uppercase tracking-[0.16em] transition ${
                    isActive
                      ? "border-slate-950 text-slate-950"
                      : "border-transparent text-stone-500 hover:border-stone-400 hover:text-slate-950"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
        </nav>

        {mobileMenuOpen ? (
          <nav className="mt-4 space-y-2 border-t border-black/8 pt-4 lg:hidden">
            {navigation.map((item) => {
              const isActive = isNavigationActive(item.href, pathname);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`block rounded-2xl px-4 py-3 text-sm font-semibold uppercase tracking-[0.12em] ${
                    isActive ? "bg-slate-950 text-white" : "bg-white text-slate-700"
                  }`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.label}
                </Link>
              );
            })}

            <Link
              href="/politica-editorial"
              className="block rounded-2xl bg-stone-100 px-4 py-3 text-sm font-semibold uppercase tracking-[0.12em] text-stone-700"
              onClick={() => setMobileMenuOpen(false)}
            >
              Politica editorial
            </Link>
          </nav>
        ) : null}
      </div>
    </header>
  );
}
