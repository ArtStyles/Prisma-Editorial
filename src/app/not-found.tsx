import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-shell pb-24 pt-16">
      <section className="section-card px-6 py-12 text-center sm:px-8">
        <p className="eyebrow">404</p>
        <h1 className="font-display mt-4 text-4xl text-slate-950 sm:text-5xl">
          La página que buscas no está disponible
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg leading-8 text-slate-600">
          Puede que el enlace haya cambiado o que el contenido todavía no se haya
          publicado. Puedes volver al inicio o revisar el archivo de artículos.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/"
            className="rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-sky-700"
          >
            Ir al inicio
          </Link>
          <Link
            href="/articulos"
            className="rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-800 transition hover:border-sky-200 hover:text-sky-700"
          >
            Ver artículos
          </Link>
        </div>
      </section>
    </div>
  );
}
