import type { SiteCategory } from "@/types/article";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/$/, "") ||
  "https://prismacultural.example";

const contactEmail =
  process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || "contacto@prismacultural.com";

export const siteConfig = {
  name: "Prisma Cultural",
  shortName: "PC",
  legalName: "Prisma Cultural",
  description:
    "Revista digital de cultura con artículos semanales sobre cine, moda, literatura y temas variados, pensada para crecer con una línea editorial clara y monetización responsable.",
  tagline: "Cine, moda, literatura y cultura para leer cada semana",
  subtitle:
    "Una revista digital para seguir estrenos, libros, estilo, tendencias y conversaciones culturales con una lectura clara, visual y bien organizada.",
  mission:
    "Publicar piezas semanales de cultura con contexto, varias firmas editoriales y una experiencia de lectura limpia, rápida y confiable.",
  url: siteUrl,
  locale: "es_ES",
  language: "es",
  contactEmail,
  contactSubjectPrefix: "Consulta editorial desde Prisma Cultural",
  foundedYear: "2026",
  publicationCadence: "Publicaciones semanales",
};

export const navigation = [
  { label: "Inicio", href: "/" },
  { label: "Cine", href: "/categorias/cine" },
  { label: "Moda", href: "/categorias/moda" },
  { label: "Literatura", href: "/categorias/literatura" },
  { label: "Variados", href: "/categorias/variados" },
];

export const footerNavigation = [
  { label: "Autores", href: "/autores" },
  { label: "Política editorial", href: "/politica-editorial" },
  { label: "Política de privacidad", href: "/politica-de-privacidad" },
  { label: "Términos y condiciones", href: "/terminos-y-condiciones" },
  { label: "Sobre nosotros", href: "/sobre-nosotros" },
  { label: "Contacto", href: "/contacto" },
];

export const siteCategories: SiteCategory[] = [
  {
    slug: "cine",
    name: "Cine",
    description:
      "Críticas, listas, festivales, estrenos y conversaciones sobre lenguaje audiovisual.",
    spotlight: "Del cine de autor a la cartelera: contexto para mirar mejor.",
    gradient:
      "linear-gradient(135deg, rgba(59,130,246,0.16), rgba(30,64,175,0.18))",
  },
  {
    slug: "moda",
    name: "Moda",
    description:
      "Tendencias, archivo, pasarela, estilo y cultura visual con una lectura editorial.",
    spotlight: "Moda entendida como lenguaje, época y expresión cultural.",
    gradient:
      "linear-gradient(135deg, rgba(244,114,182,0.18), rgba(251,207,232,0.26))",
  },
  {
    slug: "literatura",
    name: "Literatura",
    description:
      "Lecturas, autores, hábitos lectores y novedades editoriales explicadas sin ruido.",
    spotlight: "Libros para empezar, seguir y volver a recomendar.",
    gradient:
      "linear-gradient(135deg, rgba(250,204,21,0.18), rgba(180,83,9,0.14))",
  },
  {
    slug: "variados",
    name: "Variados",
    description:
      "Agenda cultural, recomendaciones y piezas híbridas sobre lo que vale la pena mirar, leer o escuchar.",
    spotlight: "Un espacio flexible para conversaciones culturales semanales.",
    gradient:
      "linear-gradient(135deg, rgba(34,197,94,0.16), rgba(14,165,233,0.18))",
  },
];

export const editorialHighlights = [
  {
    title: "Mirada editorial",
    description:
      "Los artículos se plantean con contexto, tono propio y un criterio más cercano a revista que a agregador.",
  },
  {
    title: "Ritmo semanal",
    description:
      "La estructura está pensada para publicar nuevas piezas cada semana sin complicar la gestión del contenido.",
  },
  {
    title: "Listo para monetización",
    description:
      "La web conserva sus espacios preparados para anuncios sin sacrificar lectura ni jerarquía visual.",
  },
];

export const editorialPrinciples = [
  {
    title: "Contexto antes que volumen",
    description:
      "Preferimos menos piezas, pero mejor enfocadas, con contexto suficiente para que cada artículo tenga valor por sí mismo.",
  },
  {
    title: "Firmas editoriales transparentes",
    description:
      "El sitio puede usar firmas o seudónimos editoriales por sección, pero la responsabilidad del contenido siempre recae en la revista.",
  },
  {
    title: "Publicidad separada del criterio",
    description:
      "La monetización futura no define la línea editorial. Los anuncios se integran de forma visible y sin disfrazarse de contenido.",
  },
];
