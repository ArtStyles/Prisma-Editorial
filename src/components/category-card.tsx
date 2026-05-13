import Link from "next/link";

type CategoryCardProps = {
  category: {
    slug: string;
    name: string;
    description: string;
    spotlight: string;
    gradient: string;
    articleCount: number;
    comingSoon?: boolean;
  };
};

export function CategoryCard({ category }: CategoryCardProps) {
  const href = category.articleCount > 0 ? `/categorias/${category.slug}` : "/categorias";

  return (
    <Link
      href={href}
      className="block border-t border-black/10 pt-4 transition duration-300 hover:opacity-85"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-stone-500">
            Seccion
          </p>
          <h3 className="font-display mt-2 text-3xl text-slate-950">
            {category.name}
          </h3>
        </div>
        <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-stone-500">
          {category.articleCount > 0 ? `${category.articleCount} textos` : "Proximamente"}
        </span>
      </div>

      <div className="mt-4 h-1.5 w-20 rounded-full" style={{ backgroundImage: category.gradient }} />

      <div className="mt-4 space-y-3">
        <p className="text-base leading-7 text-stone-700">{category.description}</p>
        <p className="text-sm leading-6 text-stone-600">{category.spotlight}</p>
        <p className="text-sm font-semibold uppercase tracking-[0.14em] text-rose-800">
          Explorar seccion
        </p>
      </div>
    </Link>
  );
}
