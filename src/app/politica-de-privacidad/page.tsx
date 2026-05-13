import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Política de privacidad",
  description:
    "Política de privacidad base para Prisma Cultural, preparada para adaptarse antes del lanzamiento público.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="pb-24 pt-8 sm:pt-10">
      <section className="container-shell">
        <article className="section-card article-content p-6 sm:p-8 lg:p-10">
          <p className="eyebrow">Documento legal</p>
          <h1 className="font-display mt-4 text-4xl text-slate-950 sm:text-5xl">
            Política de privacidad
          </h1>
          <p className="text-sm text-slate-500">Última actualización: 11 de mayo de 2026</p>

          <p>
            En Prisma Cultural valoramos la privacidad de los lectores, colaboradores
            y personas que se ponen en contacto con la revista. Esta política resume,
            de forma general, qué datos podrían recopilarse, para qué se usarían y
            cómo se protegerían antes del lanzamiento público del sitio.
          </p>

          <h2>Información que se puede recopilar</h2>
          <p>
            El sitio puede recopilar datos enviados voluntariamente por el usuario,
            como nombre, correo electrónico y contenido del mensaje en el formulario
            de contacto o por correo directo. También podrían recogerse datos
            técnicos básicos sobre navegación, dispositivo, ubicación aproximada y
            páginas visitadas mediante herramientas de analítica.
          </p>

          <h2>Uso de la información</h2>
          <p>
            La información se utilizaría para responder consultas, gestionar
            colaboraciones, mejorar la experiencia del sitio, analizar el rendimiento
            editorial y detectar incidencias técnicas. Prisma Cultural no plantea
            vender datos personales a terceros.
          </p>

          <h2>Cookies y publicidad</h2>
          <p>
            El sitio está preparado para integrar publicidad con Google AdSense en el
            futuro. Cuando se active, terceros podrían usar cookies o tecnologías
            similares para mostrar anuncios, medir rendimiento o limitar fraude. Antes
            de monetizar en producción, esta política debe completarse con el detalle
            exacto de proveedores, consentimiento y preferencias de privacidad.
          </p>

          <h2>Analítica y medición</h2>
          <p>
            Prisma Cultural puede incorporar herramientas de analítica para entender
            qué secciones interesan más, qué artículos retienen mejor la lectura y
            desde qué dispositivos llegan los usuarios. Esos datos se usarían para
            mejorar el archivo editorial y la experiencia general del sitio.
          </p>

          <h2>Enlaces externos</h2>
          <p>
            Algunos artículos pueden incluir enlaces a plataformas, editoriales,
            festivales, tiendas o sitios externos. Prisma Cultural no controla las
            políticas de privacidad de esos terceros, por lo que conviene revisarlas
            por separado antes de interactuar con ellos.
          </p>

          <h2>Derechos del usuario</h2>
          <p>
            El usuario puede solicitar información sobre los datos enviados mediante
            formularios o correo y pedir su modificación o eliminación, siempre que
            sea aplicable según la normativa correspondiente al país o región que
            corresponda.
          </p>

          <h2>Actualizaciones de esta política</h2>
          <p>
            Este documento puede modificarse para reflejar cambios técnicos, legales,
            editoriales o publicitarios. Antes de publicar el sitio en producción,
            conviene revisarlo con los datos reales del responsable del proyecto y la
            configuración final de consentimiento, analítica y anuncios.
          </p>
        </article>
      </section>
    </div>
  );
}
