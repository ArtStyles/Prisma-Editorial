import type { Metadata } from "next";
import Link from "next/link";

import { CategoryCard } from "@/components/category-card";
import { getCategorySummaries } from "@/lib/articles";

export const metadata: Metadata = {
  title: "Categorias",
  description:
    "Navega por las secciones principales de Prisma Cultural y entra a portadas editoriales mas completas.",
};

export default function CategoriesPage() {
  const categories = getCategorySummaries();
  const totalArticles = categories.reduce((total, category) => total + category.articleCount, 0);

  return (
    <div className="pb-24 pt-6 sm:pt-8">
      <section className="container-shell">
        <div className="border-y border-black/10 py-5 sm:py-6">
          <div className="grid gap-8 xl:grid-cols-[minmax(0,1fr)_320px] xl:items-end">
            <div>
              <p className="eyebrow">Mapa editorial</p>
              <h1 className="font-display mt-3 max-w-4xl text-[2.9rem] leading-[1.02] text-slate-950 sm:text-[3.35rem] lg:text-[3.85rem]">
                Secciones pensadas como portadas, no solo como filtros.
              </h1>
              <p className="mt-5 max-w-3xl text-[1.02rem] leading-7 text-stone-700 sm:text-[1.08rem] sm:leading-8">
                Organizamos el archivo por secciones para que cada lector encuentre
                rapido el tono, el tema y la conversacion cultural que busca.
              </p>
            </div>

            <aside className="border-l-2 border-stone-200 pl-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-stone-500">
                Panorama
              </p>
              <dl className="mt-4 space-y-4">
                <div className="border-b border-black/8 pb-4">
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.22em] text-stone-500">
                    Secciones activas
                  </dt>
                  <dd className="mt-2 text-[0.98rem] font-medium text-slate-950">
                    {categories.length}
                  </dd>
                </div>
                <div className="border-b border-black/8 pb-4">
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.22em] text-stone-500">
                    Textos publicados
                  </dt>
                  <dd className="mt-2 text-[0.98rem] font-medium text-slate-950">
                    {totalArticles}
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.22em] text-stone-500">
                    Firmas
                  </dt>
                  <dd className="mt-2 text-sm leading-6 text-stone-700">
                    El archivo tambien puede recorrerse por autores y firmas
                    editoriales.
                  </dd>
                </div>
              </dl>

              <Link
                href="/autores"
                className="mt-5 inline-block text-sm font-semibold uppercase tracking-[0.14em] text-rose-800 transition hover:text-slate-950"
              >
                Ver autores
              </Link>
            </aside>
          </div>
        </div>
      </section>

      <section className="container-shell mt-10">
        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-4">
          {categories.map((category) => (
            <CategoryCard key={category.slug} category={category} />
          ))}
        </div>
      </section>
    </div>
  );
}
