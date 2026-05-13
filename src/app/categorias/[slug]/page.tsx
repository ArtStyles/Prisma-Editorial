import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { AdPlaceholder } from "@/components/ad-placeholder";
import { ArticleCard } from "@/components/article-card";
import { SeriesCard } from "@/components/series-card";
import { TagChipList } from "@/components/tag-chip-list";
import { siteConfig } from "@/data/site";
import { formatDate, getCategoryBySlug, getCategorySummaries } from "@/lib/articles";

type CategoryPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateStaticParams() {
  return getCategorySummaries().map((category) => ({
    slug: category.slug,
  }));
}

export async function generateMetadata({
  params,
}: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);

  if (!category) {
    return {
      title: "Seccion no encontrada",
    };
  }

  return {
    title: category.name,
    description: `${category.description} ${category.spotlight}`,
    alternates: {
      canonical: `/categorias/${category.slug}`,
    },
    openGraph: {
      title: `${category.name} | ${siteConfig.name}`,
      description: category.description,
      type: "website",
      url: `${siteConfig.url}/categorias/${category.slug}`,
    },
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);

  if (!category) {
    notFound();
  }

  const leadArticle = category.featuredArticles[0] ?? category.latestArticle;
  const supportingArticles = category.articles.filter(
    (article) => article.slug !== leadArticle?.slug,
  );
  const weeklyPopular = category.weeklyPopularArticles.filter(
    (article) => article.slug !== leadArticle?.slug,
  );
  const themeHighlights = category.topics.slice(0, 6);

  const categorySchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `${category.name} | ${siteConfig.name}`,
    description: category.description,
    url: `${siteConfig.url}/categorias/${category.slug}`,
    isPartOf: {
      "@type": "WebSite",
      name: siteConfig.name,
      url: siteConfig.url,
    },
  };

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
        name: "Categorias",
        item: `${siteConfig.url}/categorias`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: category.name,
        item: `${siteConfig.url}/categorias/${category.slug}`,
      },
    ],
  };

  return (
    <div className="pb-24 pt-6 sm:pt-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(categorySchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <section className="container-shell">
        <div className="border-y border-black/10 py-5 sm:py-6">
          <div className="grid gap-8 xl:grid-cols-[minmax(0,1fr)_320px] xl:items-end">
            <div>
              <Link
                href="/categorias"
                className="text-sm font-semibold uppercase tracking-[0.14em] text-rose-800 transition hover:text-slate-950"
              >
                Volver a secciones
              </Link>

              <p className="eyebrow mt-5">Seccion editorial</p>
              <h1 className="font-display mt-3 max-w-4xl text-[3rem] leading-[1.02] text-slate-950 sm:text-[3.45rem] lg:text-[3.95rem]">
                {category.name}
              </h1>
              <p className="mt-5 max-w-3xl text-[1.02rem] leading-7 text-stone-700 sm:text-[1.08rem] sm:leading-8">
                {category.description}
              </p>
              <p className="mt-4 max-w-3xl text-base leading-7 text-stone-600">
                {category.spotlight}
              </p>

              <TagChipList
                tags={themeHighlights.map((topic) => ({
                  slug: topic.slug,
                  label: topic.label,
                }))}
                className="mt-6"
              />
            </div>

            <aside className="border-l-2 border-stone-200 pl-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-stone-500">
                Brujula de seccion
              </p>
              <dl className="mt-4 space-y-4">
                <div className="border-b border-black/8 pb-4">
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.22em] text-stone-500">
                    Textos disponibles
                  </dt>
                  <dd className="mt-2 text-[0.98rem] font-medium text-slate-950">
                    {category.articleCount}
                  </dd>
                </div>
                <div className="border-b border-black/8 pb-4">
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.22em] text-stone-500">
                    Series activas
                  </dt>
                  <dd className="mt-2 text-[0.98rem] font-medium text-slate-950">
                    {category.seriesList.length}
                  </dd>
                </div>
                <div className="border-b border-black/8 pb-4">
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.22em] text-stone-500">
                    Temas vivos
                  </dt>
                  <dd className="mt-2 text-[0.98rem] font-medium text-slate-950">
                    {category.topics.length}
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.22em] text-stone-500">
                    Ultima publicacion
                  </dt>
                  <dd className="mt-2 text-sm leading-6 text-stone-700">
                    {category.latestArticle
                      ? formatDate(category.latestArticle.publishedAt)
                      : "Sin textos todavia"}
                  </dd>
                </div>
              </dl>

              <Link
                href={`/articulos?categoria=${category.slug}`}
                className="mt-5 inline-block text-sm font-semibold uppercase tracking-[0.14em] text-rose-800 transition hover:text-slate-950"
              >
                Ver archivo filtrado
              </Link>
            </aside>
          </div>
        </div>
      </section>

      <section className="container-shell mt-8">
        <AdPlaceholder size="horizontal" placement="sectionTop" />
      </section>

      <section className="container-shell mt-10">
        <div className="grid gap-12 xl:grid-cols-[1.04fr_0.96fr]">
          <div className="space-y-4">
            <div className="flex items-end justify-between gap-4 border-t border-black/10 pt-5">
              <div>
                <p className="eyebrow">Portada de seccion</p>
                <h2 className="font-display mt-2 text-[2.15rem] text-slate-950">
                  La historia que ordena la conversacion
                </h2>
              </div>
              <Link
                href="/articulos"
                className="text-sm font-semibold uppercase tracking-[0.14em] text-rose-800 transition hover:text-slate-950"
              >
                Archivo general
              </Link>
            </div>

            {leadArticle ? (
              <ArticleCard article={leadArticle} priority variant="feature" />
            ) : (
              <p className="max-w-2xl text-[0.98rem] leading-7 text-stone-700">
                Esta seccion ya esta preparada, pero todavia no tiene publicaciones.
              </p>
            )}
          </div>

          <aside className="border-t border-black/10 pt-5 xl:border-l xl:border-t-0 xl:pl-8 xl:pt-0">
            <p className="eyebrow">En esta seccion</p>
            {supportingArticles.length > 0 ? (
              <div className="mt-4 space-y-5">
                {supportingArticles.map((article) => (
                  <article
                    key={article.slug}
                    className="border-b border-black/8 pb-5 last:border-b-0 last:pb-0"
                  >
                    <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-rose-800">
                      <Link
                        href={`/autores/${article.authorSlug}`}
                        className="transition hover:text-slate-950"
                      >
                        {article.author.name}
                      </Link>
                    </p>
                    <h3 className="font-display mt-2 text-[1.9rem] leading-tight text-slate-950">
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
                  </article>
                ))}
              </div>
            ) : (
              <p className="mt-4 text-[0.98rem] leading-7 text-stone-700">
                La portada principal ya esta publicada. Las siguientes piezas de la
                seccion pueden entrar aqui sin cambiar la estructura.
              </p>
            )}
          </aside>
        </div>
      </section>

      <section className="container-shell mt-16">
        <div className="grid gap-10 xl:grid-cols-3">
          <section className="border-t border-black/10 pt-5">
            <div className="space-y-3">
              <p className="eyebrow">Lo mas leido esta semana</p>
              <h2 className="font-display text-[2rem] text-slate-950">
                Piezas que empujan la conversacion.
              </h2>
            </div>

            <div className="mt-6 space-y-5">
              {(weeklyPopular.length > 0 ? weeklyPopular : category.articles.slice(0, 3)).map(
                (article, index) => (
                  <article
                    key={article.slug}
                    className="border-b border-black/8 pb-5 last:border-b-0 last:pb-0"
                  >
                    <div className="flex items-start gap-4">
                      <span className="pt-1 text-[11px] font-semibold uppercase tracking-[0.24em] text-stone-400">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <div>
                        <h3 className="font-display text-[1.55rem] leading-tight text-slate-950">
                          <Link
                            href={`/articulos/${article.slug}`}
                            className="transition hover:text-rose-900"
                          >
                            {article.title}
                          </Link>
                        </h3>
                        <p className="mt-2 text-sm leading-6 text-stone-600">
                          {article.author.name}
                        </p>
                      </div>
                    </div>
                  </article>
                ),
              )}
            </div>
          </section>

          <section className="border-t border-black/10 pt-5">
            <div className="space-y-3">
              <p className="eyebrow">Series activas</p>
              <h2 className="font-display text-[2rem] text-slate-950">
                Lineas de lectura que pueden seguir creciendo.
              </h2>
            </div>

            <div className="mt-6 space-y-6">
              {category.seriesList.length > 0 ? (
                category.seriesList.map((series) => (
                  <SeriesCard key={series.slug} series={series} />
                ))
              ) : (
                <p className="text-[0.98rem] leading-7 text-stone-700">
                  La seccion todavia no tiene series formales, pero la estructura ya
                  esta preparada para abrirlas.
                </p>
              )}
            </div>
          </section>

          <section className="border-t border-black/10 pt-5">
            <div className="space-y-3">
              <p className="eyebrow">Archivo por temas</p>
              <h2 className="font-display text-[2rem] text-slate-950">
                Tags para entrar por conversacion y no solo por categoria.
              </h2>
            </div>

            <div className="mt-6 space-y-5">
              {themeHighlights.map((topic) => (
                <article
                  key={topic.slug}
                  className="border-b border-black/8 pb-5 last:border-b-0 last:pb-0"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-display text-[1.55rem] leading-tight text-slate-950">
                        <Link
                          href={`/temas/${topic.slug}`}
                          className="transition hover:text-rose-900"
                        >
                          {topic.label}
                        </Link>
                      </h3>
                      <p className="mt-2 text-sm leading-6 text-stone-600">
                        {topic.articleCount} pieza{topic.articleCount === 1 ? "" : "s"} en
                        esta linea.
                      </p>
                    </div>
                    <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-stone-500">
                      Tema
                    </span>
                  </div>

                  {topic.latestArticle ? (
                    <p className="mt-3 text-sm leading-6 text-stone-700">
                      Ultima entrada:{" "}
                      <Link
                        href={`/articulos/${topic.latestArticle.slug}`}
                        className="transition hover:text-slate-950"
                      >
                        {topic.latestArticle.title}
                      </Link>
                    </p>
                  ) : null}
                </article>
              ))}
            </div>
          </section>
        </div>
      </section>

      <section className="container-shell mt-16">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-start">
          <div className="border-t border-black/10 pt-5">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="eyebrow">Archivo por seccion</p>
                <h2 className="font-display mt-2 text-[2.1rem] text-slate-950">
                  Todas las piezas reunidas en un mismo frente
                </h2>
              </div>
              <Link
                href={`/articulos?categoria=${category.slug}`}
                className="text-sm font-semibold uppercase tracking-[0.14em] text-rose-800 transition hover:text-slate-950"
              >
                Filtrar en archivo
              </Link>
            </div>

            <div className="mt-6 space-y-5">
              {category.articles.map((article, index) => (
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
                      <h3 className="font-display mt-2 text-[1.8rem] leading-tight text-slate-950">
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
          </div>

          <aside className="border-t border-black/10 pt-5 lg:sticky lg:top-32">
            <div className="space-y-5">
              <div className="border-b border-black/8 pb-5">
                <p className="eyebrow">Firmas en esta seccion</p>
                <div className="mt-4 space-y-4">
                  {category.contributors.map((author) => (
                    <div
                      key={author.slug}
                      className="border-b border-black/8 pb-4 last:border-b-0 last:pb-0"
                    >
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
                <p className="eyebrow">Temas de esta seccion</p>
                <TagChipList
                  tags={themeHighlights.map((topic) => ({
                    slug: topic.slug,
                    label: topic.label,
                  }))}
                  className="mt-4"
                />
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
