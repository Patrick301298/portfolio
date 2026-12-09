"use client";

import { useEffect, useState } from "react";
import { Lang, person, projects, skills, ui } from "@/lib/content";

const nav = [
  ["about", "about"], ["projects", "projects"], ["skills", "skills"],
  ["experience", "experience"], ["education", "education"], ["contact", "contact"],
] as const;

export default function Page() {
  const [lang, setLang] = useState<Lang>("en");
  const t = (k: keyof typeof ui) => ui[k][lang];
  useEffect(() => { document.documentElement.lang = lang; }, [lang]);

  const h2 = "font-display text-3xl font-semibold tracking-tight mb-6";
  const link = "underline decoration-line underline-offset-4 hover:decoration-accent hover:text-accent";

  return (
    <div className="lg:flex">
      <header className="bg-ink text-paper px-8 py-12 lg:sticky lg:top-0 lg:h-screen lg:w-[24rem] lg:shrink-0 lg:px-10 lg:py-14 flex flex-col">
        <div role="group" aria-label="Language" className="mb-10 inline-flex self-start rounded-full border border-paper/30 p-1 text-sm">
          {(["en", "vi"] as Lang[]).map((l) => (
            <button key={l} onClick={() => setLang(l)} aria-pressed={lang === l}
              className={`rounded-full px-4 py-1 font-medium ${lang === l ? "bg-paper text-ink" : "text-paper/70 hover:text-paper"}`}>
              {l === "en" ? "English" : "Tiếng Việt"}
            </button>
          ))}
        </div>
        <h1 className="font-display text-5xl font-bold leading-[1.02] tracking-tight">{person.name}</h1>
        <p className="mt-3 text-lg font-medium text-soft">{t("role")}</p>
        <p className="mt-6 max-w-sm text-paper/75">{t("tagline")}</p>
        <p className="mt-2 text-sm text-paper/55">{t("location")}</p>

        <a href={`/LeXuanTruong_Frontend_Developer_CV_${lang.toUpperCase()}.pdf`} download
          className="mt-8 inline-flex self-start rounded-lg bg-soft px-5 py-3 font-semibold text-ink hover:bg-paper">
          {t("downloadCv")}
        </a>

        <nav aria-label="Sections" className="mt-10 hidden flex-col gap-2 border-l border-paper/20 pl-5 text-sm text-paper/70 lg:flex">
          {nav.map(([id, key]) => (
            <a key={id} href={`#${id}`} className="hover:text-paper">{t(key)}</a>
          ))}
        </nav>

        <div className="mt-auto flex gap-5 pt-10 text-sm">
          <a className="underline underline-offset-4 decoration-paper/30 hover:decoration-soft" href={`mailto:${person.email}`}>Email</a>
          <a className="underline underline-offset-4 decoration-paper/30 hover:decoration-soft" href={person.github}>GitHub</a>
          <a className="underline underline-offset-4 decoration-paper/30 hover:decoration-soft" href={person.linkedin}>LinkedIn</a>
        </div>
      </header>

      <main className="w-full max-w-3xl space-y-20 px-6 py-16 lg:px-16 lg:py-20">
        <section id="about" className="scroll-mt-10">
          <h2 className={h2}>{t("about")}</h2>
          <p className="max-w-prose text-lg">{t("aboutText")}</p>
        </section>

        <section id="projects" className="scroll-mt-10">
          <h2 className={h2}>{t("projects")}</h2>
          <div className="space-y-14">
            {projects.map((p) => (
              <article key={p.name}>
                {p.image && (
                  <a href={p.links[0]?.url} target="_blank" rel="noopener noreferrer" className="mb-5 block overflow-hidden rounded-xl border border-line shadow-sm">
                    <img src={p.image} alt={`${p.name} screenshot`} width={1280} height={720} className="aspect-video w-full object-cover object-top" loading="lazy" />
                  </a>
                )}
                <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                  <h3 className="font-display text-2xl font-semibold">{p.name}</h3>
                  {p.period && <span className="text-sm text-muted">{p.period[lang]}</span>}
                </div>
                {p.role && <p className="mt-1 text-sm text-muted">{p.role}</p>}
                {p.stack && (
                  <ul className="mt-3 flex flex-wrap gap-2" aria-label={t("stack")}>
                    {p.stack.split(", ").map((x) => (
                      <li key={x} className="rounded-md bg-wash px-2.5 py-1 text-xs font-medium">{x}</li>
                    ))}
                  </ul>
                )}
                {p.summary && <p className="mt-4 max-w-prose">{p.summary[lang]}</p>}
                {p.points && (
                  <ul className="mt-4 max-w-prose list-disc space-y-2 pl-5 marker:text-accent">
                    {p.points[lang].map((x) => <li key={x}>{x}</li>)}
                  </ul>
                )}
                {p.links.length > 0 && (
                  <p className="mt-5 flex flex-wrap gap-x-4 gap-y-1 text-sm">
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

        <section id="skills" className="scroll-mt-10">
          <h2 className={h2}>{t("skills")}</h2>
          <dl className="grid gap-x-8 gap-y-4 sm:grid-cols-[10rem_1fr]">
            {skills.map((s) => (
              <div key={s.label.en} className="contents">
                <dt className="font-medium">{s.label[lang]}</dt>
                <dd className="text-muted">{s.items}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="experience" className="scroll-mt-10">
          <h2 className={h2}>{t("experience")}</h2>
          <div className="flex flex-wrap items-baseline justify-between gap-x-4">
            <h3 className="font-medium">{t("company")}</h3>
            <span className="text-sm text-muted">09/2021 – {t("present")}</span>
          </div>
          <p className="mt-1 max-w-prose text-muted">{t("companyNote")}</p>
        </section>

        <section id="education" className="scroll-mt-10">
          <h2 className={h2}>{t("education")}</h2>
          <div className="flex flex-wrap items-baseline justify-between gap-x-4">
            <p className="max-w-prose">{t("school")}</p>
            <span className="text-sm text-muted">2017 – 2021</span>
          </div>
          <p className="mt-2 text-muted">{t("english")}</p>
        </section>

        <section id="contact" className="scroll-mt-10">
          <h2 className={h2}>{t("contact")}</h2>
          <a className={link} href={`mailto:${person.email}`}>{person.email}</a>
        </section>
      </main>
    </div>
  );
}
