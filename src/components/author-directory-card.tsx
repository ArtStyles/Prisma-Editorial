import Image from "next/image";
import Link from "next/link";

import type { AuthorSummary } from "@/types/article";

type AuthorDirectoryCardProps = {
  author: AuthorSummary;
};

export function AuthorDirectoryCard({ author }: AuthorDirectoryCardProps) {
  return (
    <article className="border-t border-black/10 pt-5">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-start gap-4">
          <div className="relative h-16 w-14 overflow-hidden rounded-[18px] border border-black/8 bg-stone-100">
            <Image
              src={author.portraitImage}
              alt={author.portraitAlt}
              fill
              sizes="56px"
              className="object-cover"
            />
          </div>

          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-stone-500">
              Firma editorial
            </p>
            <h3 className="font-display mt-2 text-[1.9rem] leading-tight text-slate-950">
              <Link
                href={`/autores/${author.slug}`}
                className="transition hover:text-rose-900"
              >
                {author.name}
              </Link>
            </h3>
            <p className="mt-1 text-sm text-stone-500">{author.role}</p>
          </div>
        </div>

        <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-stone-500">
          {author.articleCount} texto{author.articleCount === 1 ? "" : "s"}
        </span>
      </div>

      <p className="mt-4 max-w-3xl text-[0.98rem] leading-7 text-stone-700">
        {author.bio}
      </p>

      <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2 text-sm text-stone-500">
        <span>{author.focus}</span>
        <span>{author.activeSince}</span>
        {author.categories.map((category) => (
          <Link
            key={category.slug}
            href={`/categorias/${category.slug}`}
            className="transition hover:text-slate-950"
          >
            {category.name}
          </Link>
        ))}
      </div>

      {author.latestArticle ? (
        <div className="mt-5 border-t border-black/8 pt-4">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-stone-500">
            Ultimo texto
          </p>
          <h4 className="font-display mt-2 text-[1.55rem] leading-tight text-slate-950">
            <Link
              href={`/articulos/${author.latestArticle.slug}`}
              className="transition hover:text-rose-900"
            >
              {author.latestArticle.title}
            </Link>
          </h4>
          <p className="mt-2 text-sm leading-6 text-stone-600">{author.voice}</p>
        </div>
      ) : null}
    </article>
  );
}
