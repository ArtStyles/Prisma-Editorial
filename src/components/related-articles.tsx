import { ArticleCard } from "@/components/article-card";
import type { ArticleSummary } from "@/types/article";

type RelatedArticlesProps = {
  articles: ArticleSummary[];
};

export function RelatedArticles({ articles }: RelatedArticlesProps) {
  if (articles.length === 0) {
    return null;
  }

  return (
    <section className="mt-14 space-y-8">
      <div className="space-y-3">
        <p className="eyebrow">Sigue leyendo</p>
        <h2 className="font-display text-[2.15rem] text-slate-950">
          Articulos relacionados
        </h2>
        <p className="max-w-2xl text-[0.98rem] leading-7 text-stone-700">
          Mas cine, literatura, moda o conversaciones culturales para seguir el hilo
          editorial sin salir del archivo.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        {articles.map((article) => (
          <ArticleCard key={article.slug} article={article} />
        ))}
      </div>
    </section>
  );
}
