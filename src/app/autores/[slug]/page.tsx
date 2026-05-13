import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { AdPlaceholder } from "@/components/ad-placeholder";
import { ArticleCard } from "@/components/article-card";
import { AuthorTimeline } from "@/components/author-timeline";
import { RelatedByTags } from "@/components/related-by-tags";
import { SeriesCard } from "@/components/series-card";
import { TagChipList } from "@/components/tag-chip-list";
import { siteConfig } from "@/data/site";
import {
  formatDate,
  getAuthorBySlug,
  getAuthorRelatedByTags,
  getAuthorSummaries,
} from "@/lib/articles";

type AuthorPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateStaticParams() {
  return getAuthorSummaries().map((author) => ({
    slug: author.slug,
  }));
}

export async function generateMetadata({
  params,
}: AuthorPageProps): Promise<Metadata> {
  const { slug } = await params;
  const author = getAuthorBySlug(slug);

  if (!author) {
    return {
      title: "Autor no encontrado",
    };
  }

  const portraitUrl = `${siteConfig.url}${author.portraitImage}`;

  return {
    title: author.name,
    description: `${author.role}. ${author.bio}`,
    alternates: {
      canonical: `/autores/${author.slug}`,
    },
    openGraph: {
      title: `${author.name} | ${siteConfig.name}`,
      description: author.bio,
      type: "profile",
      url: `${siteConfig.url}/autores/${author.slug}`,
      images: [
        {
          url: portraitUrl,
          alt: author.portraitAlt,
        },
      ],
    },
  };
}

export default async function AuthorPage({ params }: AuthorPageProps) {
  const { slug } = await params;
  const author = getAuthorBySlug(slug);

  if (!author) {
    notFound();
  }

  const leadArticle = author.articles[0];
  const relatedByTags = getAuthorRelatedByTags(author.slug);

  const profileSchema = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: `${siteConfig.url}/autores/${author.slug}`,
    name: author.name,
    mainEntity: {
      "@type": author.schemaType,
      name: author.name,
      description: author.bio,
      image: `${siteConfig.url}${author.portraitImage}`,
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
        name: "Autores",
        item: `${siteConfig.url}/autores`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: author.name,
        item: `${siteConfig.url}/autores/${author.slug}`,
      },
    ],
  };

  return (
    <div className="pb-24 pt-6 sm:pt-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profileSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <section className="container-shell">
        <div className="border-y border-black/10 py-5 sm:py-6">
          <div className="grid gap-10 xl:grid-cols-[1.02fr_0.98fr] xl:items-start">
            <div>
              <Link
                href="/autores"
                className="text-sm font-semibold uppercase tracking-[0.14em] text-rose-800 transition hover:text-slate-950"
              >
                Volver a firmas
              </Link>

              <p className="eyebrow mt-5">Archivo de firma</p>
              <h1 className="font-display mt-3 max-w-4xl text-[2.9rem] leading-[1.02] text-slate-950 sm:text-[3.35rem] lg:text-[3.9rem]">
                {author.name}
              </h1>
              <p className="mt-3 text-base text-stone-500">{author.role}</p>
              <p className="mt-5 max-w-3xl text-[1.02rem] leading-7 text-stone-700 sm:text-[1.08rem] sm:leading-8">
                {author.bio}
              </p>

              <p className="mt-5 border-l-2 border-stone-200 pl-4 text-sm leading-7 text-stone-700">
                {author.voice}
              </p>

              <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm text-stone-500">
                <span>{author.focus}</span>
                <span>{author.activeSince}</span>
                <span>{author.base}</span>
              </div>

              <TagChipList
                tags={author.tags.slice(0, 6).map((tag) => ({
                  slug: tag.slug,
                  label: tag.label,
                }))}
                className="mt-6"
              />
            </div>

            <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_260px] xl:grid-cols-[minmax(0,1fr)_240px]">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] border border-black/8 bg-stone-100">
                <Image
                  src={author.portraitImage}
                  alt={author.portraitAlt}
                  fill
                  priority
                  sizes="(max-width: 1280px) 100vw, 420px"
                  className="object-cover"
                />
              </div>

              <aside className="border-l-2 border-stone-200 pl-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-stone-500">
                  Perfil editorial
                </p>
                <dl className="mt-4 space-y-4">
                  <div className="border-b border-black/8 pb-4">
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.22em] text-stone-500">
                      Foco
                    </dt>
                    <dd className="mt-2 text-[0.98rem] font-medium text-slate-950">
                      {author.focus}
                    </dd>
                  </div>
                  <div className="border-b border-black/8 pb-4">
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.22em] text-stone-500">
                      Textos publicados
                    </dt>
                    <dd className="mt-2 text-[0.98rem] font-medium text-slate-950">
                      {author.articleCount}
                    </dd>
                  </div>
                  <div className="border-b border-black/8 pb-4">
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.22em] text-stone-500">
                      Series activas
                    </dt>
                    <dd className="mt-2 text-[0.98rem] font-medium text-slate-950">
                      {author.seriesList.length}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.22em] text-stone-500">
                      Secciones
                    </dt>
                    <dd className="mt-2 flex flex-wrap gap-3 text-sm text-stone-700">
                      {author.categories.map((category) => (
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

                {author.disclosure ? (
                  <p className="mt-5 border-l-2 border-rose-200 pl-4 text-sm leading-6 text-stone-700">
                    {author.disclosure}
                  </p>
                ) : null}
              </aside>
            </div>
          </div>
        </div>
      </section>

      <section className="container-shell mt-8">
        <AdPlaceholder size="horizontal" placement="authorTop" />
      </section>

      <section className="container-shell mt-10">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-start">
          <div className="space-y-10">
            {leadArticle ? (
              <section className="space-y-4">
                <div className="flex items-end justify-between gap-4 border-t border-black/10 pt-5">
                  <div>
                    <p className="eyebrow">Historia principal</p>
                    <h2 className="font-display mt-2 text-[2.15rem] text-slate-950">
                      La firma en primer plano
                    </h2>
                  </div>
                  <Link
                    href={`/categorias/${leadArticle.categorySlug}`}
                    className="text-sm font-semibold uppercase tracking-[0.14em] text-rose-800 transition hover:text-slate-950"
                  >
                    Ver seccion
                  </Link>
                </div>

                <ArticleCard article={leadArticle} priority variant="feature" />
              </section>
            ) : null}

            {author.seriesList.length > 0 ? (
              <section className="border-t border-black/10 pt-5">
                <div className="space-y-3">
                  <p className="eyebrow">Series del autor</p>
                  <h2 className="font-display text-[2.1rem] text-slate-950">
                    Bloques editoriales que sostienen su archivo.
                  </h2>
                </div>

                <div className="mt-6 grid gap-8 md:grid-cols-2">
                  {author.seriesList.map((series) => (
                    <SeriesCard key={series.slug} series={series} />
                  ))}
                </div>
              </section>
            ) : null}

            <AuthorTimeline articles={author.articles} />
            <RelatedByTags items={relatedByTags} />
          </div>

          <aside className="space-y-8 lg:sticky lg:top-32">
            <section className="border-t border-black/10 pt-5">
              <p className="eyebrow">Brujula editorial</p>
              <div className="mt-4 space-y-5">
                <div className="border-b border-black/8 pb-5">
                  <h2 className="font-display text-[1.85rem] leading-tight text-slate-950">
                    Un perfil pensado para crecer con series, tags y ritmo semanal.
                  </h2>
                  <p className="mt-3 text-sm leading-7 text-stone-700">
                    El archivo de esta firma ya puede sostener nuevas entregas,
                    cruzarlas por temas y dejar visible su continuidad editorial.
                  </p>
                </div>

                {author.latestArticle ? (
                  <div className="border-b border-black/8 pb-5">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-stone-500">
                      Ultima publicacion
                    </p>
                    <p className="mt-3 text-sm leading-6 text-stone-700">
                      {formatDate(author.latestArticle.publishedAt)}
                    </p>
                    <p className="mt-2 text-sm leading-6 text-stone-700">
                      {author.latestArticle.title}
                    </p>
                  </div>
                ) : null}

                <div className="border-b border-black/8 pb-5">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-stone-500">
                    Temas dominantes
                  </p>
                  <TagChipList
                    tags={author.tags.slice(0, 8).map((tag) => ({
                      slug: tag.slug,
                      label: tag.label,
                    }))}
                    className="mt-4"
                  />
                </div>

                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-stone-500">
                    Explorar por seccion
                  </p>
                  <div className="mt-3 space-y-3">
                    {author.categories.map((category) => (
                      <Link
                        key={category.slug}
                        href={`/categorias/${category.slug}`}
                        className="block text-sm text-stone-700 transition hover:text-slate-950"
                      >
                        {category.name}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </section>
          </aside>
        </div>
      </section>
    </div>
  );
}
