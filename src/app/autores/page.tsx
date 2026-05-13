import type { Metadata } from "next";
import Link from "next/link";

import { AdPlaceholder } from "@/components/ad-placeholder";
import { AuthorDirectoryCard } from "@/components/author-directory-card";
import { siteConfig } from "@/data/site";
import { getAuthorSummaries } from "@/lib/articles";

export const metadata: Metadata = {
  title: "Autores",
  description:
    "Consulta las firmas editoriales de Prisma Cultural y explora sus articulos, focos tematicos y archivo publicado.",
  alternates: {
    canonical: "/autores",
  },
};

export default function AuthorsPage() {
  const authors = getAuthorSummaries();
  const totalArticles = authors.reduce((total, author) => total + author.articleCount, 0);

  return (
    <div className="pb-24 pt-6 sm:pt-8">
      <section className="container-shell">
        <div className="border-y border-black/10 py-5 sm:py-6">
          <div className="grid gap-8 xl:grid-cols-[minmax(0,1fr)_320px] xl:items-end">
            <div className="space-y-4">
              <p className="eyebrow">Firmas editoriales</p>
              <h1 className="font-display max-w-4xl text-[2.9rem] leading-[1.02] text-slate-950 sm:text-[3.35rem] lg:text-[3.8rem]">
                Un archivo cultural firmado con ritmo semanal y perfiles claros.
              </h1>
              <p className="max-w-3xl text-[1.02rem] leading-7 text-stone-700 sm:text-[1.08rem] sm:leading-8">
                {siteConfig.name} organiza su archivo por firmas editoriales para que
                cada seccion tenga continuidad, tono y una voz reconocible dentro de
                la revista.
              </p>
            </div>

            <aside className="border-l-2 border-stone-200 pl-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-stone-500">
                Directorio
              </p>
              <dl className="mt-4 space-y-4">
                <div className="border-b border-black/8 pb-4">
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.22em] text-stone-500">
                    Firmas activas
                  </dt>
                  <dd className="mt-2 text-[0.98rem] font-medium text-slate-950">
                    {authors.length}
                  </dd>
                </div>
                <div className="border-b border-black/8 pb-4">
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.22em] text-stone-500">
                    Textos publicados
                  </dt>
                  <dd className="mt-2 text-[0.98rem] font-medium text-slate-950">
                    {totalArticles}
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.22em] text-stone-500">
                    Criterio
                  </dt>
                  <dd className="mt-2 text-sm leading-6 text-stone-700">
                    La revista puede trabajar con firmas editoriales o colectivas, con
                    transparencia sobre la responsabilidad final del contenido.
                  </dd>
                </div>
              </dl>

              <Link
                href="/politica-editorial"
                className="mt-5 inline-block text-sm font-semibold uppercase tracking-[0.14em] text-rose-800 transition hover:text-slate-950"
              >
                Leer politica editorial
              </Link>
            </aside>
          </div>
        </div>
      </section>

      <section className="container-shell mt-8">
        <AdPlaceholder size="horizontal" placement="authorTop" />
      </section>

      <section className="container-shell mt-16">
        <div className="grid gap-12 xl:grid-cols-[minmax(0,1fr)_320px]">
          <div className="grid gap-10 lg:grid-cols-2">
            {authors.map((author) => (
              <AuthorDirectoryCard key={author.slug} author={author} />
            ))}
          </div>

          <aside className="border-t border-black/10 pt-5 xl:border-l xl:border-t-0 xl:pl-8 xl:pt-0">
            <p className="eyebrow">Como leer el directorio</p>
            <div className="mt-4 space-y-5">
              <div className="border-b border-black/8 pb-5">
                <h2 className="font-display text-[1.85rem] leading-tight text-slate-950">
                  Perfiles pensados para crecer.
                </h2>
                <p className="mt-3 text-sm leading-7 text-stone-700">
                  Cada pagina de autor funciona como archivo vivo: sus piezas, sus
                  secciones y su foco editorial quedan reunidos para facilitar el
                  descubrimiento del lector.
                </p>
              </div>

              <div className="border-b border-black/8 pb-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-stone-500">
                  Secciones relacionadas
                </p>
                <div className="mt-3 space-y-3">
                  <Link
                    href="/categorias/cine"
                    className="block text-sm text-stone-700 transition hover:text-slate-950"
                  >
                    Cine
                  </Link>
                  <Link
                    href="/categorias/moda"
                    className="block text-sm text-stone-700 transition hover:text-slate-950"
                  >
                    Moda
                  </Link>
                  <Link
                    href="/categorias/literatura"
                    className="block text-sm text-stone-700 transition hover:text-slate-950"
                  >
                    Literatura
                  </Link>
                  <Link
                    href="/categorias/variados"
                    className="block text-sm text-stone-700 transition hover:text-slate-950"
                  >
                    Variados
                  </Link>
                </div>
              </div>

              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-stone-500">
                  Siguiente paso editorial
                </p>
                <p className="mt-3 text-sm leading-7 text-stone-700">
                  Cuando el archivo crezca, aqui conviene sumar paginas con notas
                  biograficas ampliadas, series de articulos y cronologias por firma.
                </p>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
