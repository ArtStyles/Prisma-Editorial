import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Términos y condiciones",
  description:
    "Términos y condiciones base para el uso del sitio Prisma Cultural.",
};

export default function TermsPage() {
  return (
    <div className="pb-24 pt-8 sm:pt-10">
      <section className="container-shell">
        <article className="section-card article-content p-6 sm:p-8 lg:p-10">
          <p className="eyebrow">Documento legal</p>
          <h1 className="font-display mt-4 text-4xl text-slate-950 sm:text-5xl">
            Términos y condiciones
          </h1>
          <p className="text-sm text-slate-500">Última actualización: 11 de mayo de 2026</p>

          <p>
            El uso de Prisma Cultural implica la aceptación de estos términos. El
            contenido del sitio se ofrece con fines informativos, culturales y
            editoriales, con el objetivo de orientar al lector mediante artículos,
            recomendaciones y contexto.
          </p>

          <h2>Uso del contenido</h2>
          <p>
            Los artículos pueden leerse, compartirse y citarse de forma razonable,
            siempre que no se altere su sentido ni se presenten como asesoría
            profesional personalizada. El usuario es responsable de cómo interpreta y
            utiliza la información publicada.
          </p>

          <h2>Exactitud de la información</h2>
          <p>
            Aunque se procura mantener los contenidos claros, actualizados y bien
            editados, no se garantiza que toda la información sea perfecta para todos
            los contextos. Algunas referencias culturales, fechas, programaciones o
            enlaces externos pueden cambiar con el tiempo.
          </p>

          <h2>Firmas editoriales y autoría</h2>
          <p>
            El sitio puede publicar bajo firmas individuales, firmas editoriales o
            firmas colectivas de sección. Cuando una firma funcione como seudónimo
            editorial, se indicará como tal en su presentación. La responsabilidad del
            contenido sigue recayendo en la revista.
          </p>

          <h2>Responsabilidad del lector</h2>
          <p>
            Cada lector debe verificar por su cuenta los detalles relevantes antes de
            tomar decisiones económicas, legales, académicas o profesionales basadas
            en el contenido. Prisma Cultural no se hace responsable por pérdidas o
            inconvenientes derivados del uso del material publicado.
          </p>

          <h2>Publicidad y monetización</h2>
          <p>
            El sitio está preparado para incorporar publicidad, incluido Google
            AdSense, y posibles enlaces de afiliación en el futuro. Cuando esos
            elementos se activen, deberán identificarse de forma clara y coherente con
            las políticas aplicables y sin confundirse con el contenido editorial.
          </p>

          <h2>Propiedad intelectual</h2>
          <p>
            El diseño, los textos originales, las imágenes propias y la estructura del
            sitio forman parte del proyecto editorial. No está permitido copiar el
            contenido completo ni reutilizarlo comercialmente sin autorización.
          </p>

          <h2>Modificaciones</h2>
          <p>
            Estos términos pueden actualizarse para reflejar cambios en el sitio,
            nuevas funcionalidades, ajustes editoriales o requisitos legales. Antes
            del lanzamiento público, conviene revisarlos con la información final del
            proyecto.
          </p>
        </article>
      </section>
    </div>
  );
}
