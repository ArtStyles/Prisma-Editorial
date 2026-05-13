import type { TableOfContentsItem } from "@/types/article";

type TableOfContentsProps = {
  sections: TableOfContentsItem[];
};

export function TableOfContents({ sections }: TableOfContentsProps) {
  return (
    <aside className="border-t border-black/10 pt-5 lg:sticky lg:top-32">
      <h2 className="text-[11px] font-semibold uppercase tracking-[0.24em] text-stone-500">
        Tabla de contenido
      </h2>
      <nav className="mt-5">
        <ol className="space-y-3">
          {sections.map((section, index) => (
            <li key={section.id}>
              <a
                href={`#${section.id}`}
                className={`flex gap-3 py-1 text-sm text-stone-700 transition hover:text-slate-950 ${
                  section.depth === 3 ? "ml-5" : ""
                }`}
              >
                <span className="font-semibold text-stone-400">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span>{section.title}</span>
              </a>
            </li>
          ))}
        </ol>
      </nav>
    </aside>
  );
}
