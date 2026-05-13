import Link from "next/link";

import { formatDate } from "@/lib/articles";
import type { ArticleSummary } from "@/types/article";
import { TagChipList } from "@/components/tag-chip-list";

type AuthorTimelineProps = {
  articles: ArticleSummary[];
};

export function AuthorTimeline({ articles }: AuthorTimelineProps) {
  if (articles.length === 0) {
    return null;
  }

  return (
    <section className="border-t border-black/10 pt-5">
      <div className="space-y-3">
        <p className="eyebrow">Cronologia editorial</p>
        <h2 className="font-display text-[2.1rem] text-slate-950">
          Una secuencia de publicaciones con fecha, tema y serie.
        </h2>
      </div>

      <div className="mt-8 space-y-8 border-l border-black/10 pl-5 sm:pl-8">
        {articles.map((article) => (
          <article key={article.slug} className="relative">
            <span className="absolute -left-[1.68rem] top-2 h-3 w-3 rounded-full border border-white bg-slate-950 sm:-left-[2.18rem]" />
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-stone-500">
              {formatDate(article.publishedAt)}
            </p>
            <h3 className="font-display mt-2 text-[1.75rem] leading-tight text-slate-950">
              <Link
                href={`/articulos/${article.slug}`}
                className="transition hover:text-rose-900"
              >
                {article.title}
              </Link>
            </h3>
            <div className="mt-3 flex flex-wrap items-center gap-3 text-sm text-stone-600">
              <Link
                href={`/categorias/${article.categorySlug}`}
                className="transition hover:text-slate-950"
              >
                {article.category}
              </Link>
              {article.series ? (
                <Link
                  href={`/series/${article.series.slug}`}
                  className="transition hover:text-slate-950"
                >
                  {article.series.name}
                </Link>
              ) : null}
              <span>{article.readTime}</span>
            </div>
            <p className="mt-4 max-w-3xl text-[0.98rem] leading-7 text-stone-700">
              {article.excerpt}
            </p>
            <TagChipList tags={article.tags.slice(0, 4)} className="mt-4" />
          </article>
        ))}
      </div>
    </section>
  );
}
