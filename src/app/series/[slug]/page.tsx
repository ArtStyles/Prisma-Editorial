import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { AdPlaceholder } from "@/components/ad-placeholder";
import { ArticleCard } from "@/components/article-card";
import { TagChipList } from "@/components/tag-chip-list";
import { siteConfig } from "@/data/site";
import { formatDate, getSeriesBySlug, getSeriesSummaries } from "@/lib/articles";

type SeriesPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateStaticParams() {
  return getSeriesSummaries().map((series) => ({
    slug: series.slug,
  }));
}

export async function generateMetadata({
  params,
}: SeriesPageProps): Promise<Metadata> {
  const { slug } = await params;
  const series = getSeriesBySlug(slug);

  if (!series) {
    return {
      title: "Serie no encontrada",
    };
  }

  return {
    title: series.name,
    description: series.description,
    alternates: {
      canonical: `/series/${series.slug}`,
    },
  };
}

export default async function SeriesPage({ params }: SeriesPageProps) {
  const { slug } = await params;
  const series = getSeriesBySlug(slug);

  if (!series) {
    notFound();
  }

  const leadArticle = series.articles[0];
  const remainingArticles = series.articles.slice(1);

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Inicio",
        item: siteConfig.url,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Serie",
        item: `${siteConfig.url}/series/${series.slug}`,
      },
    ],
  };

  return (
    <div className="pb-24 pt-6 sm:pt-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <section className="container-shell">
        <div className="border-y border-black/10 py-5 sm:py-6">
          <div className="grid gap-8 xl:grid-cols-[minmax(0,1fr)_320px] xl:items-end">
            <div>
              <Link
                href="/articulos"
                className="text-sm font-semibold uppercase tracking-[0.14em] text-rose-800 transition hover:text-slate-950"
              >
                Volver al archivo
              </Link>

              <p className="eyebrow mt-5">Serie editorial</p>
              <h1 className="font-display mt-3 max-w-4xl text-[2.9rem] leading-[1.02] text-slate-950 sm:text-[3.35rem] lg:text-[3.85rem]">
                {series.name}
              </h1>
              <p className="mt-5 max-w-3xl text-[1.02rem] leading-7 text-stone-700 sm:text-[1.08rem] sm:leading-8">
                {series.description}
              </p>
            </div>

            <aside className="border-l-2 border-stone-200 pl-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-stone-500">
                Mapa de serie
              </p>
              <dl className="mt-4 space-y-4">
                <div className="border-b border-black/8 pb-4">
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.22em] text-stone-500">
                    Entregas
                  </dt>
                  <dd className="mt-2 text-[0.98rem] font-medium text-slate-950">
                    {series.articleCount}
                  </dd>
                </div>
                <div className="border-b border-black/8 pb-4">
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.22em] text-stone-500">
                    Firmas
                  </dt>
                  <dd className="mt-2 text-[0.98rem] font-medium text-slate-950">
                    {series.contributors.length}
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.22em] text-stone-500">
                    Secciones
                  </dt>
                  <dd className="mt-2 flex flex-wrap gap-3 text-sm text-stone-700">
                    {series.categories.map((category) => (
                      <Link
                        key={category.slug}
                        href={`/categorias/${category.slug}`}
                        className="transition hover:text-slate-950"
                      >
                        {category.name}
                      </Link>
                    ))}
                  </dd>
                </div>
              </dl>
            </aside>
          </div>
        </div>
      </section>

      <section className="container-shell mt-8">
        <AdPlaceholder size="horizontal" placement="sectionTop" />
      </section>

      <section className="container-shell mt-10">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-start">
          <div className="space-y-10">
            {leadArticle ? <ArticleCard article={leadArticle} priority variant="feature" /> : null}

            {remainingArticles.length > 0 ? (
              <section className="border-t border-black/10 pt-5">
                <div className="space-y-3">
                  <p className="eyebrow">Archivo de serie</p>
                  <h2 className="font-display text-[2.1rem] text-slate-950">
                    Entregas ordenadas para seguir el hilo completo.
                  </h2>
                </div>

                <div className="mt-6 space-y-5">
                  {series.articles.map((article, index) => (
                    <article
                      key={article.slug}
                      className="border-b border-black/8 pb-5 last:border-b-0 last:pb-0"
                    >
                      <div className="flex items-start gap-4">
                        <span className="pt-1 text-[11px] font-semibold uppercase tracking-[0.24em] text-stone-400">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <div>
                          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-stone-500">
                            <Link
                              href={`/autores/${article.authorSlug}`}
                              className="transition hover:text-slate-950"
                            >
                              {article.author.name}
                            </Link>
                          </p>
                          <h3 className="font-display mt-2 text-[1.75rem] leading-tight text-slate-950">
                            <Link
                              href={`/articulos/${article.slug}`}
                              className="transition hover:text-rose-900"
                            >
                              {article.title}
                            </Link>
                          </h3>
                          <p className="mt-2 text-sm leading-6 text-stone-600">
                            {formatDate(article.publishedAt)} | {article.readTime}
                          </p>
                          <p className="mt-3 text-[0.98rem] leading-7 text-stone-700">
                            {article.excerpt}
                          </p>
                          <TagChipList tags={article.tags.slice(0, 3)} className="mt-4" />
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            ) : null}
          </div>

          <aside className="border-t border-black/10 pt-5 lg:sticky lg:top-32">
            <div className="space-y-5">
              <div className="border-b border-black/8 pb-5">
                <p className="eyebrow">Firmas de la serie</p>
                <div className="mt-4 space-y-4">
                  {series.contributors.map((author) => (
                    <div key={author.slug} className="border-b border-black/8 pb-4 last:border-b-0 last:pb-0">
                      <h3 className="font-display text-[1.55rem] leading-tight text-slate-950">
                        <Link
                          href={`/autores/${author.slug}`}
                          className="transition hover:text-rose-900"
                        >
                          {author.name}
                        </Link>
                      </h3>
                      <p className="mt-2 text-sm leading-6 text-stone-600">
                        {author.role}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <p className="eyebrow">Series cercanas</p>
                <div className="mt-4 space-y-3">
                  {getSeriesSummaries()
                    .filter((entry) => entry.slug !== series.slug)
                    .slice(0, 4)
                    .map((entry) => (
                      <Link
                        key={entry.slug}
                        href={`/series/${entry.slug}`}
                        className="block text-sm text-stone-700 transition hover:text-slate-950"
                      >
                        {entry.name}
                      </Link>
                    ))}
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
