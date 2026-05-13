import type { Metadata } from "next";
import Link from "next/link";

import { AdPlaceholder } from "@/components/ad-placeholder";
import { ArticleCard } from "@/components/article-card";
import { CategoryCard } from "@/components/category-card";
import { editorialHighlights, siteConfig } from "@/data/site";
import {
  formatDate,
  getAllArticles,
  getCategorySummaries,
  getFeaturedArticles,
} from "@/lib/articles";

export const metadata: Metadata = {
  title: "Inicio",
  description:
    "Revista cultural con articulos semanales sobre cine, moda, literatura y temas variados.",
};

export default function Home() {
  const allArticles = getAllArticles();
  const featuredArticles = getFeaturedArticles();
  const leadArticle = featuredArticles[0] ?? allArticles[0];
  const secondaryFeatured = allArticles
    .filter((article) => article.slug !== leadArticle.slug)
    .slice(0, 3);
  const remainingArticles = allArticles.filter(
    (article) =>
      article.slug !== leadArticle.slug &&
      !secondaryFeatured.some((secondary) => secondary.slug === article.slug),
  );
  const highlightGrid = remainingArticles.slice(0, 2);
  const briefingArticles = remainingArticles.slice(2, 5);
  const categories = getCategorySummaries();

  return (
    <div className="pb-24 pt-6 sm:pt-8">
      <section className="container-shell">
        <div className="border-y border-black/10 py-5 sm:py-6">
          <div className="flex flex-wrap items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-stone-500">
            <span>Edicion semanal</span>
            <span className="hidden sm:inline">Portada cultural</span>
            <span className="hidden lg:inline">{siteConfig.publicationCadence}</span>
            <span className="ml-auto border border-black/8 px-3 py-1 text-[10px] text-stone-600">
              Preparada para Google AdSense
            </span>
          </div>

          <div className="mt-6 grid gap-8 xl:grid-cols-[0.92fr_1.08fr_0.8fr]">
            <div className="space-y-6 xl:pr-6">
              <div className="space-y-4">
                <p className="eyebrow">Prisma Cultural</p>
                <h1 className="font-display max-w-[10ch] text-[3.05rem] leading-[0.98] text-slate-950 sm:text-[3.7rem] lg:text-[4.1rem] xl:text-[4.45rem]">
                  {siteConfig.tagline}
                </h1>
                <p className="max-w-xl text-[1.02rem] leading-7 text-stone-700 sm:text-[1.08rem] sm:leading-8">
                  {siteConfig.subtitle}
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row xl:flex-col xl:items-start">
                <Link
                  href="/articulos"
                  className="rounded-full bg-slate-950 px-6 py-3 text-center text-sm font-semibold text-white transition hover:bg-rose-900"
                >
                  Leer articulos
                </Link>
                <Link
                  href="/categorias"
                  className="rounded-full border border-black/10 bg-white px-6 py-3 text-center text-sm font-semibold text-slate-800 transition hover:border-stone-400"
                >
                  Ver secciones
                </Link>
              </div>

              <div className="grid gap-4 border-t border-black/10 pt-5 sm:grid-cols-3 xl:grid-cols-1">
                {editorialHighlights.map((highlight) => (
                  <div key={highlight.title} className="border-b border-black/8 pb-4 last:border-b-0 last:pb-0">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-stone-500">
                      {highlight.title}
                    </p>
                    <p className="mt-2 text-sm leading-6 text-stone-700">
                      {highlight.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-4 xl:px-4">
              <p className="eyebrow">Historia de portada</p>
              <ArticleCard article={leadArticle} priority variant="feature" />
            </div>

            <div className="space-y-6 border-t border-black/10 pt-5 xl:border-l xl:border-t-0 xl:pl-8 xl:pt-0">
              <section>
                <p className="eyebrow">En esta edicion</p>
                <div className="mt-4 space-y-4">
                  {secondaryFeatured.map((article) => (
                    <article
                      key={article.slug}
                      className="border-t border-black/8 pt-4 first:border-t-0 first:pt-0"
                    >
                      <Link href={`/articulos/${article.slug}`} className="block transition hover:opacity-85">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-rose-800">
                          {article.category}
                        </p>
                        <h2 className="font-display mt-2 text-[1.9rem] leading-tight text-slate-950 xl:text-[2.15rem]">
                          {article.title}
                        </h2>
                        <p className="mt-2 text-sm leading-6 text-stone-600">
                          {article.author.name} | {formatDate(article.publishedAt)}
                        </p>
                      </Link>
                    </article>
                  ))}
                </div>
              </section>

              <section className="border-l-2 border-rose-200 pl-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-stone-500">
                  Criterio editorial
                </p>
                <h2 className="font-display mt-3 text-[1.85rem] leading-tight text-slate-950">
                  Firmas, contexto y ritmo semanal.
                </h2>
                <p className="mt-3 text-sm leading-7 text-stone-700">{siteConfig.mission}</p>
                <Link
                  href="/politica-editorial"
                  className="mt-4 inline-block text-sm font-semibold uppercase tracking-[0.14em] text-rose-800 transition hover:text-slate-950"
                >
                  Ver politica editorial
                </Link>
              </section>
            </div>
          </div>
        </div>
      </section>

      <section className="container-shell mt-8">
        <AdPlaceholder size="horizontal" placement="homeHero" />
      </section>

      <section className="container-shell mt-20 space-y-8">
        <div className="flex flex-col gap-4 border-t border-black/10 pt-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="space-y-3">
            <p className="eyebrow">Radar editorial</p>
            <h2 className="font-display max-w-4xl text-[2.2rem] text-slate-950 sm:text-[2.7rem]">
              Secciones para crecer como una revista, no como un agregador
            </h2>
            <p className="max-w-4xl text-base leading-7 text-stone-700">
              Cine, moda, literatura y variados funcionan como columnas vivas del
              archivo. Cada seccion puede crecer con nuevas firmas, listas y piezas
              de contexto sin perder identidad.
            </p>
          </div>
          <Link
            href="/categorias"
            className="text-sm font-semibold uppercase tracking-[0.14em] text-rose-800 transition hover:text-slate-950"
          >
            Ver mapa editorial
          </Link>
        </div>

        <div className="grid gap-x-8 gap-y-10 md:grid-cols-2 xl:grid-cols-4">
          {categories.map((category) => (
            <CategoryCard key={category.slug} category={category} />
          ))}
        </div>
      </section>

      <section className="container-shell mt-20">
        <div className="grid gap-10 border-t border-black/10 pt-5 xl:grid-cols-[1.16fr_0.84fr]">
          <div className="space-y-8">
            <div className="space-y-3">
              <p className="eyebrow">Seleccion de la semana</p>
              <h2 className="font-display text-[2.15rem] text-slate-950 sm:text-[2.6rem]">
                Historias que sostienen la portada
              </h2>
            </div>

            <div className="grid gap-8 lg:grid-cols-2">
              {highlightGrid.map((article) => (
                <ArticleCard key={article.slug} article={article} />
              ))}
            </div>
          </div>

          <aside className="border-t border-black/10 pt-5 xl:border-l xl:border-t-0 xl:pl-8 xl:pt-0">
            <div className="flex items-end justify-between gap-4 border-b border-black/8 pb-4">
              <div>
                <p className="eyebrow">Archivo reciente</p>
                <h2 className="font-display mt-2 text-[2.15rem] text-slate-950">
                  Lo ultimo en la revista
                </h2>
              </div>
              <Link
                href="/articulos"
                className="text-sm font-semibold uppercase tracking-[0.14em] text-rose-800 transition hover:text-slate-950"
              >
                Archivo completo
              </Link>
            </div>

            <div className="mt-6 space-y-5">
              {briefingArticles.map((article, index) => (
                <article
                  key={article.slug}
                  className="border-b border-black/8 pb-5 last:border-b-0 last:pb-0"
                >
                  <div className="flex items-start gap-4">
                    <span className="pt-1 text-[11px] font-semibold uppercase tracking-[0.24em] text-stone-400">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-rose-800">
                        {article.category}
                      </p>
                      <h3 className="font-display mt-2 text-2xl leading-tight text-slate-950">
                        <Link href={`/articulos/${article.slug}`} className="transition hover:text-rose-900">
                          {article.title}
                        </Link>
                      </h3>
                      <p className="mt-2 text-sm leading-6 text-stone-600">
                        {article.author.name} | {formatDate(article.publishedAt)}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </aside>
        </div>
      </section>

      <section className="container-shell mt-16">
        <AdPlaceholder size="horizontal" placement="homeInline" />
      </section>
    </div>
  );
}
