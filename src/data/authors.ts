import type { Author } from "@/types/article";

// Anade aqui nuevas firmas y enlazalas desde el frontmatter de cada articulo.
export const authors: Author[] = [
  {
    slug: "mara-vela",
    name: "Mara Vela",
    role: "Firma editorial de cine",
    schemaType: "Person",
    bio: "Seudonimo editorial usado para piezas de cine, festivales y cultura audiovisual dentro de Prisma Cultural.",
    focus: "Critica, festivales y conversacion audiovisual",
    initials: "MV",
    portraitImage: "/images/authors/mara-vela.svg",
    portraitAlt: "Retrato editorial ilustrado de Mara Vela",
    voice: "Lee el cine desde la puesta en escena, los festivales y la temperatura cultural de cada estreno.",
    activeSince: "Abril de 2026",
    base: "Mesa editorial de Prisma Cultural",
    disclosure:
      "Firma editorial usada para la cobertura de cine. La responsabilidad final del contenido es de Prisma Cultural.",
  },
  {
    slug: "clara-duval",
    name: "Clara Duval",
    role: "Firma editorial de moda",
    schemaType: "Person",
    bio: "Seudonimo editorial para articulos sobre pasarela, archivo, tendencias y estilo como lenguaje cultural.",
    focus: "Moda, pasarela y cultura visual",
    initials: "CD",
    portraitImage: "/images/authors/clara-duval.svg",
    portraitAlt: "Retrato editorial ilustrado de Clara Duval",
    voice: "Observa la moda como archivo vivo: siluetas, decadas y referencias que regresan con otra lectura.",
    activeSince: "Abril de 2026",
    base: "Archivo visual de la revista",
    disclosure:
      "Firma editorial usada para piezas de moda y cultura visual con supervision de la revista.",
  },
  {
    slug: "leo-naranjo",
    name: "Leo Naranjo",
    role: "Firma editorial de literatura",
    schemaType: "Person",
    bio: "Seudonimo editorial para resenas, habitos de lectura y articulos sobre autores contemporaneos.",
    focus: "Literatura contemporanea y habitos lectores",
    initials: "LN",
    portraitImage: "/images/authors/leo-naranjo.svg",
    portraitAlt: "Retrato editorial ilustrado de Leo Naranjo",
    voice: "Ordena rutas de lectura con una mirada practica, cercana y atenta al catalogo contemporaneo.",
    activeSince: "Abril de 2026",
    base: "Cuaderno de lectura semanal",
    disclosure:
      "Firma editorial usada para recomendaciones, lecturas guiadas y articulos de literatura.",
  },
  {
    slug: "redaccion-prisma",
    name: "Redaccion Prisma",
    role: "Mesa editorial",
    schemaType: "Organization",
    bio: "Firma colectiva para recomendaciones, agenda cultural y piezas semanales que cruzan varias secciones.",
    focus: "Agenda semanal y edicion general",
    initials: "RP",
    portraitImage: "/images/authors/redaccion-prisma.svg",
    portraitAlt: "Retrato editorial ilustrado de la mesa de Redaccion Prisma",
    voice: "Funciona como mesa de cierre: selecciona recomendaciones, agenda y cruces entre cine, libros, moda y escucha.",
    activeSince: "Mayo de 2026",
    base: "Edicion central de Prisma Cultural",
    disclosure:
      "Firma colectiva de la mesa editorial para piezas transversales y selecciones semanales.",
  },
];
