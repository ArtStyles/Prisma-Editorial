import type { Metadata } from "next";

import { ContactForm } from "@/components/contact-form";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Contacto",
  description:
    "Página de contacto de Prisma Cultural para propuestas editoriales, correcciones, colaboraciones y publicidad futura.",
};

export default function ContactPage() {
  return (
    <div className="pb-24 pt-8 sm:pt-10">
      <section className="container-shell">
        <div className="section-card px-6 py-10 sm:px-8">
          <p className="eyebrow">Hablemos</p>
          <h1 className="font-display mt-4 text-4xl text-slate-950 sm:text-5xl">
            Contacto editorial y colaboraciones
          </h1>
          <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-600">
            Si quieres sugerir un tema cultural, reportar una corrección o plantear
            una colaboración, aquí tienes una vía clara de contacto antes incluso de
            conectar herramientas externas.
          </p>
        </div>
      </section>

      <section className="container-shell mt-10">
        <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="space-y-6">
            <article className="section-card p-6">
              <h2 className="font-display text-2xl text-slate-950">
                Correo editorial
              </h2>
              <p className="mt-4 text-base leading-7 text-slate-600">
                Para propuestas, correcciones o nuevas ideas:
                <br />
                <span className="font-semibold text-slate-900">
                  {siteConfig.contactEmail}
                </span>
              </p>
            </article>

            <article className="section-card p-6">
              <h2 className="font-display text-2xl text-slate-950">
                Colaboraciones y publicidad
              </h2>
              <p className="mt-4 text-base leading-7 text-slate-600">
                La revista mantiene separadas las decisiones editoriales de la
                monetización. Si escribes por una propuesta comercial, conviene
                indicarlo claramente en el asunto del mensaje.
              </p>
            </article>

            <article className="section-card p-6">
              <h2 className="font-display text-2xl text-slate-950">
                Qué ayuda a responder mejor
              </h2>
              <p className="mt-4 text-base leading-7 text-slate-600">
                Si compartes una corrección, menciona el artículo exacto. Si propones
                una colaboración, resume el enfoque y la sección a la que encajaría:
                cine, moda, literatura o variados.
              </p>
            </article>
          </div>

          <ContactForm />
        </div>
      </section>
    </div>
  );
}
