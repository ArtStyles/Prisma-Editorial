import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { AdPlaceholder } from "@/components/ad-placeholder";
import { ArticleCard } from "@/components/article-card";
import { TagChipList } from "@/components/tag-chip-list";
import { siteConfig } from "@/data/site";
import { getTopicBySlug, getTopicSummaries } from "@/lib/articles";

type TopicPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateStaticParams() {
  return getTopicSummaries().map((topic) => ({
    slug: topic.slug,
  }));
}

export async function generateMetadata({
  params,
}: TopicPageProps): Promise<Metadata> {
  const { slug } = await params;
  const topic = getTopicBySlug(slug);

  if (!topic) {
    return {
      title: "Tema no encontrado",
    };
  }

  return {
    title: topic.label,
    description: `Archivo tematico de ${topic.label} con articulos, firmas y cruces editoriales en Prisma Cultural.`,
    alternates: {
      canonical: `/temas/${topic.slug}`,
    },
  };
}

export default async function TopicPage({ params }: TopicPageProps) {
  const { slug } = await params;
  const topic = getTopicBySlug(slug);

  if (!topic) {
    notFound();
  }

  const leadArticle = topic.articles[0];
  const remainingArticles = topic.articles.slice(1);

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
        name: "Tema",
        item: `${siteConfig.url}/temas/${topic.slug}`,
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

              <p className="eyebrow mt-5">Archivo tematico</p>
              <h1 className="font-display mt-3 max-w-4xl text-[2.9rem] leading-[1.02] text-slate-950 sm:text-[3.35rem] lg:text-[3.85rem]">
                {topic.label}
              </h1>
              <p className="mt-5 max-w-3xl text-[1.02rem] leading-7 text-stone-700 sm:text-[1.08rem] sm:leading-8">
                Este tema conecta articulos, firmas y secciones distintas para leer la
                revista por conversacion y no solo por categoria.
              </p>
            </div>

            <aside className="border-l-2 border-stone-200 pl-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-stone-500">
                Panorama
              </p>
              <dl className="mt-4 space-y-4">
                <div className="border-b border-black/8 pb-4">
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.22em] text-stone-500">
                    Articulos
                  </dt>
                  <dd className="mt-2 text-[0.98rem] font-medium text-slate-950">
                    {topic.articleCount}
                  </dd>
                </div>
                <div className="border-b border-black/8 pb-4">
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.22em] text-stone-500">
                    Firmas
                  </dt>
                  <dd className="mt-2 text-[0.98rem] font-medium text-slate-950">
                    {topic.contributors.length}
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.22em] text-stone-500">
                    Secciones
                  </dt>
                  <dd className="mt-2 flex flex-wrap gap-3 text-sm text-stone-700">
                    {topic.categories.map((category) => (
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
                  <p className="eyebrow">Mas en este tema</p>
                  <h2 className="font-display text-[2.1rem] text-slate-950">
                    Otras piezas que empujan la misma linea.
                  </h2>
                </div>

                <div className="mt-6 grid gap-8 md:grid-cols-2">
                  {remainingArticles.map((article) => (
                    <ArticleCard key={article.slug} article={article} />
                  ))}
                </div>
              </section>
            ) : null}
          </div>

          <aside className="border-t border-black/10 pt-5 lg:sticky lg:top-32">
            <div className="space-y-5">
              <div className="border-b border-black/8 pb-5">
                <p className="eyebrow">Firmas relacionadas</p>
                <div className="mt-4 space-y-4">
                  {topic.contributors.map((author) => (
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
                <p className="eyebrow">Temas cercanos</p>
                <TagChipList
                  tags={getTopicSummaries()
                    .filter((entry) => entry.slug !== topic.slug)
                    .slice(0, 6)
                    .map((entry) => ({ slug: entry.slug, label: entry.label }))}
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
