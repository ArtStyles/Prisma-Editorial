import Image from "next/image";
import Link from "next/link";

import { formatDate } from "@/lib/articles";
import type { Article } from "@/types/article";

type ArticleAuthorCardProps = {
  article: Article;
};

export function ArticleAuthorCard({ article }: ArticleAuthorCardProps) {
  return (
    <section className="mt-10 border-t border-black/10 pt-6">
      <div className="grid gap-6 sm:grid-cols-[112px_minmax(0,1fr)]">
        <div className="relative aspect-[4/5] overflow-hidden rounded-[24px] border border-black/8 bg-stone-100">
          <Image
            src={article.author.portraitImage}
            alt={article.author.portraitAlt}
            fill
            sizes="112px"
            className="object-cover"
          />
        </div>

        <div className="space-y-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-stone-500">
              Firma y revision editorial
            </p>
            <h2 className="font-display mt-2 text-[1.9rem] text-slate-950">
              <Link
                href={`/autores/${article.authorSlug}`}
                className="transition hover:text-rose-900"
              >
                {article.author.name}
              </Link>
            </h2>
            <p className="text-sm text-stone-500">{article.author.role}</p>
          </div>

          <p className="text-[0.98rem] leading-7 text-stone-700">{article.author.bio}</p>
          <p className="border-l-2 border-stone-200 pl-4 text-sm leading-6 text-stone-700">
            {article.author.voice}
          </p>

          {article.author.disclosure ? (
            <p className="border-l-2 border-rose-200 pl-4 text-sm leading-6 text-stone-700">
              {article.author.disclosure}
            </p>
          ) : null}

          <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-stone-500">
            <span>Publicado: {formatDate(article.publishedAt)}</span>
            <span>Actualizado: {formatDate(article.updatedAt)}</span>
            <span>{article.author.focus}</span>
            <span>{article.author.activeSince}</span>
            <span>{article.author.base}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
