import Link from "next/link";

import { AdPlaceholder } from "@/components/ad-placeholder";
import { getCategorySummaries, getPopularArticles } from "@/lib/articles";

type ArticlesSidebarProps = {
  currentQuery: string;
  currentCategory: string;
};

export function ArticlesSidebar({
  currentQuery,
  currentCategory,
}: ArticlesSidebarProps) {
  const categories = getCategorySummaries();
  const popularArticles = getPopularArticles();

  return (
    <aside className="space-y-8 lg:sticky lg:top-32">
      <section className="border-t border-black/10 pt-5">
        <h2 className="text-[11px] font-semibold uppercase tracking-[0.24em] text-stone-500">
          Buscar en la revista
        </h2>
        <form action="/articulos" className="mt-4 space-y-3">
          {currentCategory ? (
            <input type="hidden" name="categoria" value={currentCategory} />
          ) : null}
          <label htmlFor="article-search" className="sr-only">
            Buscar articulos
          </label>
          <input
            id="article-search"
            type="search"
            name="q"
            defaultValue={currentQuery}
            placeholder="Buscar cine, moda, libros, temas o series..."
            className="w-full border-b border-black/10 bg-transparent px-0 py-3 text-sm text-slate-900 outline-none transition focus:border-stone-400"
          />
          <button
            type="submit"
            className="text-sm font-semibold uppercase tracking-[0.14em] text-rose-800 transition hover:text-slate-950"
          >
            Buscar
          </button>
        </form>
      </section>

      <section className="border-t border-black/10 pt-5">
        <h2 className="text-[11px] font-semibold uppercase tracking-[0.24em] text-stone-500">
          Secciones
        </h2>
        <div className="mt-4 space-y-3">
          <Link
            href="/articulos"
            className={`flex items-center justify-between border-b border-black/8 pb-3 text-sm transition ${
              currentCategory.length === 0 ? "text-slate-950" : "text-stone-600 hover:text-slate-950"
            }`}
          >
            <span>Todas</span>
            <span>{categories.reduce((total, category) => total + category.articleCount, 0)}</span>
          </Link>
          {categories.map((category) => (
            <Link
              key={category.slug}
              href={`/articulos?categoria=${category.slug}`}
              className={`flex items-center justify-between border-b border-black/8 pb-3 text-sm transition ${
                currentCategory === category.slug
                  ? "text-slate-950"
                  : "text-stone-600 hover:text-slate-950"
              }`}
            >
              <span>{category.name}</span>
              <span>{category.articleCount}</span>
            </Link>
          ))}
        </div>
        <Link
          href="/categorias"
          className="mt-4 inline-block text-sm font-semibold uppercase tracking-[0.14em] text-rose-800 transition hover:text-slate-950"
        >
          Ver portadas de seccion
        </Link>
      </section>

      <section className="border-t border-black/10 pt-5">
        <h2 className="text-[11px] font-semibold uppercase tracking-[0.24em] text-stone-500">
          Lo mas leido
        </h2>
        <div className="mt-4 space-y-4">
          {popularArticles.map((article, index) => (
            <Link
              key={article.slug}
              href={`/articulos/${article.slug}`}
              className="block border-b border-black/8 pb-4 transition hover:opacity-80 last:border-b-0 last:pb-0"
            >
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-stone-400">
                {String(index + 1).padStart(2, "0")}
              </p>
              <h3 className="font-display mt-2 text-2xl leading-tight text-slate-950">
                {article.title}
              </h3>
            </Link>
          ))}
        </div>
      </section>

      <AdPlaceholder size="vertical" placement="sidebar" />
    </aside>
  );
}
