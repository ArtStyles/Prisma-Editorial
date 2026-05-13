import type { Metadata } from "next";
import Link from "next/link";

import { ArticleCard } from "@/components/article-card";
import { ArticlesSidebar } from "@/components/articles-sidebar";
import { siteConfig } from "@/data/site";
import { getCategoryBySlug, filterArticles } from "@/lib/articles";

export const metadata: Metadata = {
  title: "Articulos",
  description:
    "Explora articulos de cultura sobre cine, moda, literatura y recomendaciones variadas.",
};

type ArticlesPageProps = {
  searchParams: Promise<{
    q?: string;
    categoria?: string;
  }>;
};

export default async function ArticlesPage({ searchParams }: ArticlesPageProps) {
  const { q = "", categoria = "" } = await searchParams;
  const articles = filterArticles(q, categoria);
  const selectedCategory = categoria ? getCategoryBySlug(categoria) : undefined;
  const leadArticle = articles[0];
  const remainingArticles = articles.slice(1);

  return (
    <div className="pb-24 pt-6 sm:pt-8">
      <section className="container-shell">
        <div className="border-y border-black/10 py-5 sm:py-6">
          <div className="grid gap-8 lg:grid-cols-[1.18fr_0.82fr] lg:items-end">
            <div className="space-y-4">
              <p className="eyebrow">Archivo editorial</p>
              <h1 className="font-display text-4xl text-slate-950 sm:text-5xl lg:text-[3.9rem]">
                Articulos y conversaciones culturales
              </h1>
              <p className="max-w-4xl text-lg leading-8 text-stone-700">
                Encuentra piezas sobre cine, moda, literatura y temas variados con un
                enfoque mas cercano a revista que a simple agregacion.
              </p>
            </div>

            <div className="border-l-2 border-stone-200 pl-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-stone-500">
                Lectura de archivo
              </p>
              <p className="mt-3 text-3xl font-semibold text-slate-950">
                {articles.length}
              </p>
              <p className="mt-2 text-sm leading-6 text-stone-700">
                resultado{articles.length === 1 ? "" : "s"} para tu busqueda
                editorial.
              </p>
              <p className="mt-4 text-sm leading-6 text-stone-600">
                {selectedCategory?.spotlight ?? siteConfig.mission}
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-3">
                {selectedCategory ? (
                  <span className="text-xs font-semibold uppercase tracking-[0.18em] text-stone-600">
                    Seccion activa: {selectedCategory.name}
                  </span>
                ) : null}
                {q ? (
                  <span className="text-xs font-semibold uppercase tracking-[0.18em] text-stone-600">
                    Busqueda: {q}
                  </span>
                ) : null}
                {(q || categoria) ? (
                  <Link
                    href="/articulos"
                    className="text-sm font-semibold uppercase tracking-[0.14em] text-rose-800 transition hover:text-slate-950"
                  >
                    Limpiar filtros
                  </Link>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container-shell mt-10">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-start">
          <div className="order-2 space-y-8 lg:order-1">
            {articles.length > 0 && leadArticle ? (
              <>
                <ArticleCard article={leadArticle} variant="feature" priority />
                {remainingArticles.length > 0 ? (
                  <div className="grid gap-8 md:grid-cols-2">
                    {remainingArticles.map((article) => (
                      <ArticleCard key={article.slug} article={article} />
                    ))}
                  </div>
                ) : null}
              </>
            ) : (
              <div className="border-t border-black/10 pt-5">
                <h2 className="font-display text-3xl text-slate-950">
                  No encontramos articulos con ese filtro
                </h2>
                <p className="mt-4 max-w-2xl text-base leading-7 text-stone-700">
                  Prueba con otra palabra clave, cambia de seccion o vuelve al
                  archivo completo para seguir explorando la revista.
                </p>
                <Link
                  href="/articulos"
                  className="mt-6 inline-flex rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-rose-900"
                >
                  Ver todos los articulos
                </Link>
              </div>
            )}
          </div>

          <div className="order-1 lg:order-2">
            <ArticlesSidebar currentQuery={q} currentCategory={categoria} />
          </div>
        </div>
      </section>
    </div>
  );
}
