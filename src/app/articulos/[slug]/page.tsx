import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { AdPlaceholder } from "@/components/ad-placeholder";
import { ArticleAuthorCard } from "@/components/article-author-card";
import { RelatedArticles } from "@/components/related-articles";
import { TagChipList } from "@/components/tag-chip-list";
import { TableOfContents } from "@/components/table-of-contents";
import { siteConfig } from "@/data/site";
import {
  formatDate,
  getAllArticles,
  getArticleBySlug,
  getRelatedArticles,
} from "@/lib/articles";

type ArticlePageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateStaticParams() {
  return getAllArticles().map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({
  params,
}: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    return {
      title: "Articulo no encontrado",
    };
  }

  const imageUrl = article.coverImage.startsWith("http")
    ? article.coverImage
    : `${siteConfig.url}${article.coverImage}`;

  return {
    title: article.title,
    description: article.description,
    alternates: {
      canonical: `/articulos/${article.slug}`,
    },
    openGraph: {
      title: article.title,
      description: article.description,
      type: "article",
      url: `${siteConfig.url}/articulos/${article.slug}`,
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt,
      images: [
        {
          url: imageUrl,
          alt: article.imageAlt,
        },
      ],
    },
  };
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const relatedArticles = getRelatedArticles(article.slug, article.categorySlug);
  const imageUrl = article.coverImage.startsWith("http")
    ? article.coverImage
    : `${siteConfig.url}${article.coverImage}`;

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.description,
    image: imageUrl,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    articleSection: article.category,
    keywords: article.tags.map((tag) => tag.label),
    author: {
      "@type": article.author.schemaType,
      name: article.author.name,
      description: article.author.disclosure,
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
    },
    mainEntityOfPage: `${siteConfig.url}/articulos/${article.slug}`,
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
        name: "Articulos",
        item: `${siteConfig.url}/articulos`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: article.category,
        item: `${siteConfig.url}/categorias/${article.categorySlug}`,
      },
      {
        "@type": "ListItem",
        position: 4,
        name: article.title,
        item: `${siteConfig.url}/articulos/${article.slug}`,
      },
    ],
  };

  return (
    <div className="pb-24 pt-6 sm:pt-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <section className="container-shell">
        <div className="border-y border-black/10 py-5 sm:py-6">
          <div className="grid gap-8 xl:grid-cols-[minmax(0,1fr)_320px] xl:items-start">
            <div>
              <Link
                href="/articulos"
                className="text-sm font-semibold uppercase tracking-[0.14em] text-rose-800 transition hover:text-slate-950"
              >
                Volver al archivo
              </Link>

              <div className="mt-5 flex flex-wrap items-center gap-3 text-sm text-stone-500">
                <Link
                  href={`/categorias/${article.categorySlug}`}
                  className="text-[11px] font-semibold uppercase tracking-[0.24em] text-rose-800 transition hover:text-slate-950"
                >
                  {article.category}
                </Link>
                <span>{formatDate(article.publishedAt)}</span>
                <span>{article.readTime}</span>
                <span>
                  Por{" "}
                  <Link
                    href={`/autores/${article.authorSlug}`}
                    className="transition hover:text-slate-950"
                  >
                    {article.author.name}
                  </Link>
                </span>
              </div>

              <h1 className="font-display mt-4 max-w-4xl text-[2.7rem] leading-[1.02] text-slate-950 sm:text-[3.2rem] lg:text-[3.55rem]">
                {article.title}
              </h1>
              <p className="mt-4 max-w-3xl text-[1.02rem] leading-7 text-stone-700 sm:text-[1.08rem] sm:leading-8">
                {article.description}
              </p>

              {article.series || article.tags.length > 0 ? (
                <div className="mt-6 space-y-3">
                  {article.series ? (
                    <Link
                      href={`/series/${article.series.slug}`}
                      className="inline-flex rounded-full border border-black/10 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-stone-600 transition hover:border-stone-400 hover:text-slate-950"
                    >
                      Serie: {article.series.name}
                    </Link>
                  ) : null}
                  <TagChipList tags={article.tags} />
                </div>
              ) : null}
            </div>

            <aside className="border-l-2 border-stone-200 pl-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-stone-500">
                Ficha editorial
              </p>
              <dl className="mt-4 space-y-4">
                <div className="border-b border-black/8 pb-4">
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.22em] text-stone-500">
                    Firma
                  </dt>
                  <dd className="mt-2 text-[0.98rem] font-medium text-slate-950">
                    <Link
                      href={`/autores/${article.authorSlug}`}
                      className="transition hover:text-rose-900"
                    >
                      {article.author.name}
                    </Link>
                  </dd>
                </div>
                <div className="border-b border-black/8 pb-4">
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.22em] text-stone-500">
                    Seccion
                  </dt>
                  <dd className="mt-2 text-[0.98rem] font-medium text-slate-950">
                    <Link
                      href={`/categorias/${article.categorySlug}`}
                      className="transition hover:text-rose-900"
                    >
                      {article.category}
                    </Link>
                  </dd>
                </div>
                {article.series ? (
                  <div className="border-b border-black/8 pb-4">
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.22em] text-stone-500">
                      Serie
                    </dt>
                    <dd className="mt-2 text-[0.98rem] font-medium text-slate-950">
                      <Link
                        href={`/series/${article.series.slug}`}
                        className="transition hover:text-rose-900"
                      >
                        {article.series.name}
                      </Link>
                    </dd>
                  </div>
                ) : null}
                <div className="border-b border-black/8 pb-4">
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.22em] text-stone-500">
                    Actualizado
                  </dt>
                  <dd className="mt-2 text-[0.98rem] font-medium text-slate-950">
                    {formatDate(article.updatedAt)}
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.22em] text-stone-500">
                    Extension
                  </dt>
                  <dd className="mt-2 text-[0.98rem] font-medium text-slate-950">
                    {article.wordCount} palabras aprox.
                  </dd>
                </div>
              </dl>

              <p className="mt-5 text-sm leading-6 text-stone-700">
                Lectura preparada para una experiencia limpia, con tabla de contenido,
                bloques publicitarios visibles y firma editorial clara.
              </p>
            </aside>
          </div>

          <div className="mt-8">
            <AdPlaceholder size="horizontal" placement="articleTop" />
          </div>

          <div className="relative mt-8 aspect-[16/9] overflow-hidden bg-stone-100">
            <Image
              src={article.coverImage}
              alt={article.imageAlt}
              fill
              priority
              sizes="(max-width: 1200px) 100vw, 1200px"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section className="container-shell mt-10">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-start">
          <article className="border-t border-black/10 pt-5">
            <div className="border-b border-black/8 pb-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-stone-500">
                Texto principal
              </p>
            </div>

            <div className="article-content mt-7">
              <div
                dangerouslySetInnerHTML={{ __html: article.contentBeforeInlineAdHtml }}
              />

              <div className="mt-10">
                <AdPlaceholder size="rectangle" placement="articleInline" />
              </div>

              <div
                className="mt-10"
                dangerouslySetInnerHTML={{ __html: article.contentAfterInlineAdHtml }}
              />

              <div className="mt-10">
                <AdPlaceholder size="horizontal" placement="articleBottom" />
              </div>
            </div>

            <ArticleAuthorCard article={article} />
            <RelatedArticles articles={relatedArticles} />
          </article>

          <div>
            <TableOfContents sections={article.tableOfContents} />
          </div>
        </div>
      </section>
    </div>
  );
}
