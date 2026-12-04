import { I18N, Lang } from '../data/books';

interface FooterProps {
  lang: Lang;
  onOpenAbout: () => void;
  onOpenPrivacy: () => void;
}

export function Footer({ lang, onOpenAbout, onOpenPrivacy }: FooterProps) {
  const t = I18N[lang];

  return (
    <footer className="glass-nav border-t border-white/80 mt-auto">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500">
        <div className="space-y-1 max-w-2xl">
          <p className="font-semibold text-slate-800">Folio Curated Press</p>
          <p className="leading-relaxed">{t.affiliateDisclosure}</p>
        </div>
        <div className="flex flex-wrap items-center gap-4 shrink-0">
          <button
            id="footerAboutBtn"
            type="button"
            onClick={onOpenAbout}
            className="hover:text-slate-900 underline underline-offset-4 transition cursor-pointer"
          >
            {t.footerAbout}
          </button>
          <button
            id="footerPrivacyBtn"
            type="button"
            onClick={onOpenPrivacy}
            className="hover:text-slate-900 underline underline-offset-4 transition cursor-pointer"
          >
            {t.footerPrivacy}
          </button>
          <span>© 2026 Folio</span>
        </div>
      </div>
    </footer>
  );
}
