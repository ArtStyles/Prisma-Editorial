import Link from "next/link";

import type { TaggedArticleMatch } from "@/types/article";
import { TagChipList } from "@/components/tag-chip-list";

type RelatedByTagsProps = {
  items: TaggedArticleMatch[];
};

export function RelatedByTags({ items }: RelatedByTagsProps) {
  if (items.length === 0) {
    return null;
  }

  return (
    <section className="border-t border-black/10 pt-5">
      <div className="space-y-3">
        <p className="eyebrow">Cruces por tema</p>
        <h2 className="font-display text-[2.1rem] text-slate-950">
          Otras piezas que dialogan por tag y no solo por seccion.
        </h2>
      </div>

      <div className="mt-6 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {items.map(({ article, sharedTags }) => (
          <article key={article.slug} className="border-t border-black/10 pt-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-rose-800">
              <Link
                href={`/categorias/${article.categorySlug}`}
                className="transition hover:text-slate-950"
              >
                {article.category}
              </Link>
            </p>
            <h3 className="font-display mt-2 text-[1.6rem] leading-tight text-slate-950">
              <Link
                href={`/articulos/${article.slug}`}
                className="transition hover:text-rose-900"
              >
                {article.title}
              </Link>
            </h3>
            <p className="mt-3 text-[0.98rem] leading-7 text-stone-700">
              {article.excerpt}
            </p>
            <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-stone-500">
              Tags compartidos
            </p>
            <TagChipList tags={sharedTags} className="mt-3" />
          </article>
        ))}
      </div>
    </section>
  );
}
