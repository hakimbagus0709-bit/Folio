import { ArrowDown } from 'lucide-react';
import { I18N, Lang } from '../data/books';

interface HeroSectionProps {
  lang: Lang;
  bookCount: number;
}

export function HeroSection({ lang, bookCount }: HeroSectionProps) {
  const t = I18N[lang];
  const countLabel =
    bookCount === 1
      ? `1 ${t.heroImageTitlesSingular}`
      : `${bookCount} ${t.heroImageTitlesPlural}`;

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-8 sm:pt-12 pb-8">
      <div className="glass-panel rounded-3xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 space-y-5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900/5 border border-slate-900/10 text-xs font-medium text-slate-700">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-600"></span>
            <span>{t.heroBadge}</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-slate-900 leading-[1.12]">
            {t.heroTitle}
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-xl">
            {t.heroSubtitle}
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href="#catalog"
              className="inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white text-sm font-medium px-5 py-2.5 rounded-xl transition-colors shadow-sm"
            >
              <span>{t.heroCtaPrimary}</span>
              <ArrowDown className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="relative rounded-2xl overflow-hidden shadow-lg border border-white/80 aspect-video lg:aspect-[16/11]">
            <img
              src="/images/hero-desk.jpg"
              alt="Minimalist architectural library desk with frosted glass panels"
              className="w-full h-full object-cover max-w-full"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-transparent"></div>
            <div className="absolute bottom-3 left-3 right-3 glass-panel rounded-xl px-3.5 py-2.5 flex items-center justify-between text-xs">
              <span className="font-medium text-slate-800">
                {t.heroImageCaption}
              </span>
              <span className="text-[11px] font-medium text-slate-600">
                {countLabel}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
