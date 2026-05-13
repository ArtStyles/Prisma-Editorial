import Link from "next/link";

import type { ArticleTag } from "@/types/article";

type TagChipListProps = {
  tags: ArticleTag[];
  className?: string;
};

export function TagChipList({ tags, className = "" }: TagChipListProps) {
  if (tags.length === 0) {
    return null;
  }

  return (
    <div className={`flex flex-wrap gap-2 ${className}`.trim()}>
      {tags.map((tag) => (
        <Link
          key={tag.slug}
          href={`/temas/${tag.slug}`}
          className="rounded-full border border-black/10 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-stone-600 transition hover:border-stone-400 hover:text-slate-950"
        >
          {tag.label}
        </Link>
      ))}
    </div>
  );
}
