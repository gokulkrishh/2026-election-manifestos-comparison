"use client";

import { useI18n, type Locale } from "@/lib/i18n";

export function Header() {
  const { locale, setLocale, t } = useI18n();

  return (
    <header className="border-b-2 border-stone-900 pb-6">
      <div className="flex items-center justify-between mb-4">
        <span className="text-xs font-mono uppercase tracking-widest text-stone-500">
          {t.header.label}
        </span>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1 rounded-full border border-stone-300 p-0.5">
            {(["en", "ta"] as Locale[]).map((lang) => (
              <button
                key={lang}
                onClick={() => setLocale(lang)}
                className={`px-2.5 py-1 text-xs font-medium rounded-full transition-colors ${
                  locale === lang
                    ? "bg-stone-900 text-white"
                    : "text-stone-500 hover:text-stone-700"
                }`}
              >
                {t.language[lang]}
              </button>
            ))}
          </div>
          <span className="text-xs font-mono text-stone-500">
            {t.header.date}
          </span>
        </div>
      </div>
      <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-none mb-3">
        {t.header.title}
      </h1>
      <p className="text-lg sm:text-xl text-stone-600 max-w-2xl leading-relaxed">
        {t.header.subtitle}
      </p>
      <div className="mt-4 p-3 bg-amber-50 border border-amber-200 rounded-md">
        <p className="text-xs text-amber-800">
          <span className="font-bold">{t.header.disclaimerLabel}</span>{" "}
          {t.header.disclaimer}
        </p>
      </div>
    </header>
  );
}
