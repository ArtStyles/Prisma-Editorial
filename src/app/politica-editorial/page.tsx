import type { Metadata } from "next";
import Link from "next/link";

import { authors } from "@/data/authors";
import { editorialPrinciples, siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Política editorial",
  description:
    "Conoce cómo Prisma Cultural selecciona temas, usa firmas editoriales y mantiene una separación clara entre criterio y publicidad.",
};

export default function EditorialPolicyPage() {
  return (
    <div className="pb-24 pt-8 sm:pt-10">
      <section className="container-shell">
        <div className="section-card px-6 py-10 sm:px-8">
          <p className="eyebrow">Confianza editorial</p>
          <h1 className="font-display mt-4 text-4xl text-slate-950 sm:text-5xl">
            Política editorial de {siteConfig.name}
          </h1>
          <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-600">
            Esta página explica cómo se piensa la revista, qué ritmo de publicación
            sigue y cómo se presentan las firmas, los seudónimos editoriales y la
            monetización futura.
          </p>
        </div>
      </section>

      <section className="container-shell mt-10">
        <div className="grid gap-6 lg:grid-cols-3">
          {editorialPrinciples.map((principle) => (
            <article key={principle.title} className="section-card p-6">
              <h2 className="font-display text-2xl text-slate-950">
                {principle.title}
              </h2>
              <p className="mt-4 text-base leading-7 text-slate-600">
                {principle.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="container-shell mt-10">
        <article className="section-card p-6 sm:p-8">
          <div className="grid gap-10 lg:grid-cols-2">
            <div className="space-y-4">
              <h2 className="font-display text-3xl text-slate-950">
                Selección de temas
              </h2>
              <p className="text-base leading-7 text-slate-600">
                Los temas se eligen por relevancia cultural, conversación pública,
                interés visual o potencial de recomendación semanal. El criterio no es
                solo actualidad: también importan el contexto, el archivo y la
                posibilidad de construir una línea editorial reconocible.
              </p>
              <p className="text-base leading-7 text-slate-600">
                El objetivo es que cada artículo pueda sostenerse por sí mismo, sin
                depender de publicar en exceso ni de perseguir titulares vacíos.
              </p>
            </div>

            <div className="space-y-4">
              <h2 className="font-display text-3xl text-slate-950">
                Firmas y seudónimos editoriales
              </h2>
              <p className="text-base leading-7 text-slate-600">
                Prisma Cultural puede trabajar con firmas editoriales por sección o
                seudónimos temáticos. Cuando esto ocurre, la presentación del perfil
                deja claro que se trata de una voz editorial de la revista y no de una
                identidad independiente separada del proyecto.
              </p>
              <p className="text-base leading-7 text-slate-600">
                La intención es conservar coherencia de tono por sección sin ocultar
                que la responsabilidad final del contenido recae en la revista.
              </p>
            </div>
          </div>
        </article>
      </section>

      <section className="container-shell mt-10">
        <article className="section-card p-6 sm:p-8">
          <div className="grid gap-10 lg:grid-cols-2">
            <div className="space-y-4">
              <h2 className="font-display text-3xl text-slate-950">
                Ritmo de publicación
              </h2>
              <p className="text-base leading-7 text-slate-600">
                El planteamiento actual es publicar de forma semanal. Ese ritmo
                permite trabajar mejores piezas, mantener una portada cuidada y no
                convertir la web en un flujo desordenado de contenido.
              </p>
            </div>

            <div className="space-y-4">
              <h2 className="font-display text-3xl text-slate-950">
                Publicidad y criterio
              </h2>
              <p className="text-base leading-7 text-slate-600">
                La futura integración con Google AdSense no debe alterar el criterio
                editorial. Los anuncios se mantienen separados del contenido y no se
                presentan como recomendaciones redactadas por la revista.
              </p>
            </div>
          </div>
        </article>
      </section>

      <section className="container-shell mt-10">
        <article className="section-card p-6 sm:p-8">
          <h2 className="font-display text-3xl text-slate-950">
            Firmas actuales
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
              </article>
            ))}
          </div>

          <div className="mt-8 rounded-[24px] border border-sky-100 bg-sky-50/70 p-5">
            <p className="text-base leading-7 text-slate-700">
              Si quieres corregir un dato o proponer un tema, puedes escribirnos
              desde{" "}
              <Link href="/contacto" className="font-semibold text-sky-700">
                contacto
              </Link>
              .
            </p>
          </div>
        </article>
      </section>
    </div>
  );
}
