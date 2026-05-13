"use client";

import { FormEvent, useState } from "react";

import { siteConfig } from "@/data/site";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const subject = String(formData.get("subject") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();

    const mailSubject = `${siteConfig.contactSubjectPrefix}: ${subject || "Consulta general"}`;
    const mailBody = [
      `Nombre: ${name}`,
      `Correo: ${email}`,
      "",
      "Mensaje:",
      message,
    ].join("\n");

    window.location.href = `mailto:${siteConfig.contactEmail}?subject=${encodeURIComponent(mailSubject)}&body=${encodeURIComponent(mailBody)}`;
    setSubmitted(true);
  }

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(siteConfig.contactEmail);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  }

  return (
    <section className="section-card p-6 sm:p-8">
      <div className="space-y-3">
        <p className="eyebrow">Contacto</p>
        <h2 className="font-display text-3xl text-slate-950">
          Envíanos tu consulta
        </h2>
        <p className="text-base leading-7 text-slate-600">
          Este formulario abre tu cliente de correo con el mensaje ya preparado.
          Así queda operativo incluso antes de integrar un proveedor externo.
        </p>
      </div>

      <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
        <div className="grid gap-5 sm:grid-cols-2">
          <label className="space-y-2">
            <span className="text-sm font-medium text-slate-700">Nombre</span>
            <input
              name="name"
              type="text"
              required
              className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-sky-300 focus:ring-4 focus:ring-sky-100"
              placeholder="Tu nombre"
            />
          </label>
          <label className="space-y-2">
            <span className="text-sm font-medium text-slate-700">Correo electrónico</span>
            <input
              name="email"
              type="email"
              required
              className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-sky-300 focus:ring-4 focus:ring-sky-100"
              placeholder="tu@correo.com"
            />
          </label>
        </div>

        <label className="space-y-2">
          <span className="text-sm font-medium text-slate-700">Asunto</span>
          <input
            name="subject"
            type="text"
            required
            className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-sky-300 focus:ring-4 focus:ring-sky-100"
            placeholder="Tema de tu mensaje"
          />
        </label>

        <label className="space-y-2">
          <span className="text-sm font-medium text-slate-700">Mensaje</span>
          <textarea
            name="message"
            required
            rows={6}
            className="w-full rounded-3xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-sky-300 focus:ring-4 focus:ring-sky-100"
            placeholder="Cuéntanos qué necesitas o qué tema te gustaría ver publicado."
          />
        </label>

        <div className="flex flex-col gap-3 sm:flex-row">
          <button
            type="submit"
            className="rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-sky-700"
          >
            Enviar mensaje
          </button>
          <button
            type="button"
            onClick={handleCopyEmail}
            className="rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-800 transition hover:border-sky-200 hover:text-sky-700"
          >
            Copiar correo
          </button>
        </div>

        {copied ? (
          <p className="rounded-2xl border border-sky-100 bg-sky-50 px-4 py-3 text-sm text-sky-700">
            Correo copiado: {siteConfig.contactEmail}
          </p>
        ) : null}

        {submitted ? (
          <p className="rounded-2xl border border-emerald-100 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
            Se abrió tu cliente de correo con el mensaje preparado. Si no se abrió,
            escríbenos directamente a {siteConfig.contactEmail}.
          </p>
        ) : null}
      </form>
    </section>
  );
}
