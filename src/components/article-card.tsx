import Image from "next/image";
import Link from "next/link";

import { formatDate } from "@/lib/articles";
import type { ArticleSummary } from "@/types/article";

type ArticleCardProps = {
  article: ArticleSummary;
  priority?: boolean;
  variant?: "default" | "feature";
};

export function ArticleCard({
  article,
  priority = false,
  variant = "default",
}: ArticleCardProps) {
  const isFeature = variant === "feature";

  return (
    <article className={`group ${isFeature ? "border-t border-black/10 pt-5" : "border-t border-black/10 pt-5"}`}>
      <div className="relative overflow-hidden bg-stone-100">
        <div className={`relative overflow-hidden ${isFeature ? "aspect-[16/10]" : "aspect-[16/10]"}`}>
          <Image
            src={article.coverImage}
            alt={article.imageAlt}
            fill
            priority={priority}
            sizes={
              isFeature
                ? "(max-width: 1280px) 100vw, 900px"
                : "(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
            }
            className="object-cover transition duration-500 group-hover:scale-[1.03]"
          />
        </div>
      </div>

      <div className={`pb-1 ${isFeature ? "mt-5" : "mt-4"}`}>
        <div className="flex flex-wrap items-center gap-3 text-sm text-stone-500">
          <Link
            href={`/categorias/${article.categorySlug}`}
            className="text-[11px] font-semibold uppercase tracking-[0.24em] text-rose-800 transition hover:text-slate-950"
          >
            {article.category}
          </Link>
          <span>{formatDate(article.publishedAt)}</span>
          <span className="hidden sm:inline">{article.readTime}</span>
        </div>

        <div className={`space-y-4 ${isFeature ? "mt-5" : "mt-4"}`}>
          <h3
            className={`font-display leading-tight text-slate-950 ${
              isFeature ? "max-w-3xl text-[2.2rem] sm:text-[2.55rem] xl:text-[2.7rem]" : "text-[1.65rem] sm:text-[1.8rem]"
            }`}
          >
            <Link
              href={`/articulos/${article.slug}`}
              className="transition group-hover:text-rose-900"
            >
              {article.title}
            </Link>
          </h3>
          <p
            className={`text-stone-700 ${isFeature ? "max-w-3xl text-[1.02rem] leading-7 sm:text-[1.08rem] sm:leading-8" : "text-[0.98rem] leading-7"}`}
          >
            {article.excerpt}
          </p>
        </div>

        <div className="mt-5 flex items-end justify-between gap-4 border-t border-black/8 pt-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-stone-500">
              Firma
            </p>
            <p className="mt-2 text-sm font-medium text-slate-900">
              <Link
                href={`/autores/${article.authorSlug}`}
                className="transition hover:text-rose-900"
              >
                {article.author.name}
              </Link>
            </p>
          </div>

          <Link
            href={`/articulos/${article.slug}`}
            className="text-sm font-semibold uppercase tracking-[0.16em] text-rose-800 transition hover:text-slate-950"
          >
            Leer historia
          </Link>
        </div>
      </div>
    </article>
  );
}
