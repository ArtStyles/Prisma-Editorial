import Link from "next/link";

import { formatDate } from "@/lib/articles";
import type { SeriesSummary } from "@/types/article";

type SeriesCardProps = {
  series: SeriesSummary;
};

export function SeriesCard({ series }: SeriesCardProps) {
  return (
    <article className="border-t border-black/10 pt-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-stone-500">
            Serie editorial
          </p>
          <h3 className="font-display mt-2 text-[1.75rem] leading-tight text-slate-950">
            <Link
              href={`/series/${series.slug}`}
              className="transition hover:text-rose-900"
            >
              {series.name}
            </Link>
          </h3>
        </div>
        <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-stone-500">
          {series.articleCount} pieza{series.articleCount === 1 ? "" : "s"}
        </span>
      </div>

      <p className="mt-4 text-[0.98rem] leading-7 text-stone-700">
        {series.description}
      </p>

      {series.latestArticle ? (
        <div className="mt-5 border-t border-black/8 pt-4">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-stone-500">
            Ultima entrega
          </p>
          <h4 className="font-display mt-2 text-[1.45rem] leading-tight text-slate-950">
            <Link
              href={`/articulos/${series.latestArticle.slug}`}
              className="transition hover:text-rose-900"
            >
              {series.latestArticle.title}
            </Link>
          </h4>
          <p className="mt-2 text-sm leading-6 text-stone-600">
            {formatDate(series.latestArticle.publishedAt)}
          </p>
        </div>
      ) : null}
    </article>
  );
}
