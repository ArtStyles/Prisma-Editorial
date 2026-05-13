import type { Metadata } from "next";
import Link from "next/link";

import { authors } from "@/data/authors";
import { editorialHighlights, editorialPrinciples, siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Sobre nosotros",
  description:
    "Conoce el enfoque editorial de Prisma Cultural, su ritmo de publicación y cómo organiza sus firmas y secciones.",
};

export default function AboutPage() {
  return (
    <div className="pb-24 pt-8 sm:pt-10">
      <section className="container-shell">
        <div className="section-card px-6 py-10 sm:px-8">
          <p className="eyebrow">Sobre {siteConfig.name}</p>
          <h1 className="font-display mt-4 text-4xl text-slate-950 sm:text-5xl">
            Una revista digital para leer cultura con más contexto
          </h1>
          <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-600">
            {siteConfig.name} reúne piezas semanales sobre cine, moda, literatura y
            conversaciones culturales variadas. La idea no es perseguir volumen, sino
            publicar con un ritmo sostenible y una voz editorial reconocible.
          </p>
        </div>
      </section>

      <section className="container-shell mt-10">
        <div className="grid gap-6 lg:grid-cols-3">
          {editorialHighlights.map((highlight) => (
            <article key={highlight.title} className="section-card p-6">
              <h2 className="font-display text-2xl text-slate-950">
                {highlight.title}
              </h2>
              <p className="mt-4 text-base leading-7 text-slate-600">
                {highlight.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="container-shell mt-10">
        <article className="section-card p-6 sm:p-8">
          <div className="grid gap-10 lg:grid-cols-2">
            <div>
              <h2 className="font-display text-3xl text-slate-950">
                Qué puedes esperar del archivo
              </h2>
              <p className="mt-4 text-base leading-7 text-slate-600">
                El proyecto está pensado como un sitio de artículos culturales con
                publicaciones semanales. Habrá piezas de observación, listas,
                recomendaciones, contexto y lecturas breves con una edición visual
                limpia y apta para monetización futura.
              </p>
            </div>

            <div>
              <h2 className="font-display text-3xl text-slate-950">
                Cómo organizamos las firmas
              </h2>
              <p className="mt-4 text-base leading-7 text-slate-600">
                Algunas secciones se apoyan en firmas editoriales o seudónimos
                temáticos, indicados como tales en la presentación de autores. La
                responsabilidad del contenido sigue siendo de la revista y de su mesa
                editorial.
              </p>
            </div>
          </div>
        </article>
      </section>

      <section className="container-shell mt-10">
        <article className="section-card p-6 sm:p-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="font-display text-3xl text-slate-950">
                Principios editoriales
              </h2>
              <p className="mt-3 max-w-3xl text-base leading-7 text-slate-600">
                Publicar menos pero mejor, dejar clara la autoría y separar criterio
                editorial de monetización.
              </p>
            </div>
            <Link
              href="/politica-editorial"
              className="text-sm font-semibold text-sky-700 transition hover:text-sky-800"
            >
              Ver política editorial →
            </Link>
          </div>

          <div className="mt-6 grid gap-6 lg:grid-cols-3">
            {editorialPrinciples.map((principle) => (
              <article key={principle.title} className="rounded-[24px] bg-slate-50 p-5">
                <h3 className="font-display text-2xl text-slate-950">
                  {principle.title}
                </h3>
                <p className="mt-4 text-base leading-7 text-slate-600">
                  {principle.description}
                </p>
              </article>
            ))}
          </div>
        </article>
      </section>

      <section className="container-shell mt-10">
        <article className="section-card p-6 sm:p-8">
          <h2 className="font-display text-3xl text-slate-950">
            Voces y firmas de la revista
          </h2>
          <div className="mt-6 grid gap-6 lg:grid-cols-4">
            {authors.map((author) => (
              <article key={author.slug} className="rounded-[24px] bg-slate-50 p-5">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,_#dbeafe,_#7dd3fc)] text-sm font-bold text-slate-950">
                  {author.initials}
                </div>
                <h3 className="font-display mt-4 text-2xl text-slate-950">
                  {author.name}
                </h3>
                <p className="mt-2 text-sm text-slate-500">{author.role}</p>
                <p className="mt-4 text-base leading-7 text-slate-600">{author.bio}</p>
                {author.disclosure ? (
                  <p className="mt-4 rounded-[20px] border border-slate-200 bg-white px-4 py-3 text-sm leading-6 text-slate-600">
                    {author.disclosure}
                  </p>
                ) : null}
              </article>
            ))}
          </div>
        </article>
      </section>
    </div>
  );
}
