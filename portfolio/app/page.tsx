"use client";

import { useEffect, useState } from "react";
import { Lang, person, projects, skills, ui } from "@/lib/content";

export default function Page() {
  const [lang, setLang] = useState<Lang>("en");
  const t = (k: keyof typeof ui) => ui[k][lang];
  useEffect(() => { document.documentElement.lang = lang; }, [lang]);

  const h2 = "font-display text-2xl font-semibold mb-5";
  const link = "underline decoration-line underline-offset-4 hover:decoration-accent hover:text-accent";

  return (
    <div className="mx-auto max-w-6xl px-6 lg:grid lg:grid-cols-[22rem_1fr] lg:gap-16">
      <header className="py-12 lg:sticky lg:top-0 lg:h-screen lg:py-20 flex flex-col">
        <div role="group" aria-label="Language" className="mb-12 inline-flex self-start rounded-full border border-line p-1 text-sm">
          {(["en", "vi"] as Lang[]).map((l) => (
            <button key={l} onClick={() => setLang(l)} aria-pressed={lang === l}
              className={`rounded-full px-4 py-1 font-medium ${lang === l ? "bg-ink text-paper" : "text-muted hover:text-ink"}`}>
              {l === "en" ? "English" : "Tiếng Việt"}
            </button>
          ))}
        </div>
        <h1 className="font-display text-5xl font-bold leading-[1.02] tracking-tight">{person.name}</h1>
        <p className="mt-3 text-lg font-medium text-accent">{t("role")}</p>
        <p className="mt-6 max-w-sm text-muted">{t("tagline")}</p>
        <p className="mt-2 text-sm text-muted">{t("location")}</p>
        <nav aria-label="Contact" className="mt-auto pt-10 flex flex-col gap-1 text-sm">
          <a className={link + " self-start"} href={`mailto:${person.email}`}>{t("email")}</a>
          <a className={link + " self-start"} href={person.github}>GitHub</a>
          <a className={link + " self-start"} href={person.linkedin}>LinkedIn</a>
        </nav>
      </header>

      <main className="pb-24 lg:py-20 space-y-16">
        <section>
          <h2 className={h2}>{t("about")}</h2>
          <p className="max-w-prose">{t("aboutText")}</p>
        </section>

        <section>
          <h2 className={h2}>{t("projects")}</h2>
          <div className="border-t border-line">
            {projects.map((p) => (
              <article key={p.name} className="border-b border-line py-8">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                  <h3 className="font-display text-xl font-semibold">{p.name}</h3>
                  {p.period && <span className="text-sm text-muted">{p.period[lang]}</span>}
                </div>
                {(p.role || p.stack) && (
                  <p className="mt-1 text-sm text-muted">
                    {[p.role, p.stack && `${t("stack")}: ${p.stack}`].filter(Boolean).join(". ")}
                  </p>
                )}
                {p.summary && <p className="mt-3 max-w-prose">{p.summary[lang]}</p>}
                {p.points && (
                  <ul className="mt-4 max-w-prose list-disc space-y-2 pl-5 marker:text-accent">
                    {p.points[lang].map((x) => <li key={x}>{x}</li>)}
                  </ul>
                )}
                {p.links.length > 0 && (
                  <p className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-sm">
                    <span className="text-muted">{t("liveSites")}:</span>
                    {p.links.map((l) => (
                      <a key={l.url} className={link} href={l.url} target="_blank" rel="noopener noreferrer">{l.label}</a>
                    ))}
                  </p>
                )}
              </article>
            ))}
          </div>
        </section>

        <section>
          <h2 className={h2}>{t("skills")}</h2>
          <dl className="grid gap-x-8 gap-y-3 sm:grid-cols-[10rem_1fr]">
            {skills.map((s) => (
              <div key={s.label.en} className="contents">
                <dt className="font-medium">{s.label[lang]}</dt>
                <dd className="text-muted">{s.items}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section>
          <h2 className={h2}>{t("experience")}</h2>
          <div className="flex flex-wrap items-baseline justify-between gap-x-4">
            <h3 className="font-medium">{t("company")}</h3>
            <span className="text-sm text-muted">09/2021 – {t("present")}</span>
          </div>
          <p className="mt-1 max-w-prose text-muted">{t("companyNote")}</p>
        </section>

        <section>
          <h2 className={h2}>{t("education")}</h2>
          <div className="flex flex-wrap items-baseline justify-between gap-x-4">
            <p className="max-w-prose">{t("school")}</p>
            <span className="text-sm text-muted">2017 – 2021</span>
          </div>
          <p className="mt-2 text-muted">{t("english")}</p>
        </section>

        <section>
          <h2 className={h2}>{t("contact")}</h2>
          <a className={link} href={`mailto:${person.email}`}>{person.email}</a>
        </section>
      </main>
    </div>
  );
}
