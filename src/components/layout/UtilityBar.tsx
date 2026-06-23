import { useTranslation } from "react-i18next";
import { useEffect, useState } from "react";
import { Phone, Mail, Clock, Facebook, Youtube, Linkedin, Instagram, Type, Contrast } from "lucide-react";
import i18n, { applyLangSideEffects } from "@/lib/i18n";

const LANGS = [
  { code: "en", label: "EN" },
  { code: "bn", label: "বাংলা" },
  { code: "ar", label: "عربي" },
] as const;

export function UtilityBar() {
  const { t, i18n: i18nInst } = useTranslation();
  const [lang, setLang] = useState(i18nInst.language || "en");

  useEffect(() => {
    applyLangSideEffects(lang);
  }, [lang]);

  function changeLang(code: string) {
    i18n.changeLanguage(code);
    setLang(code);
  }

  function bumpFont() {
    const cur = Number(document.documentElement.dataset.fontScale || "1");
    const next = cur >= 3 ? 1 : cur + 1;
    document.documentElement.dataset.fontScale = String(next);
  }
  function toggleContrast() {
    document.documentElement.classList.toggle("contrast-high");
  }

  return (
    <div className="hidden md:block bg-foreground text-white/90 text-xs">
      <div className="mx-auto max-w-7xl px-4 h-9 flex items-center justify-between gap-4">
        <div className="flex items-center gap-5">
          <a href="tel:10678" className="flex items-center gap-1.5 hover:text-primary transition-colors">
            <span className="inline-flex size-1.5 rounded-full bg-emergency animate-emergency-blink" />
            <Phone className="size-3" /> {t("utility.hotline")}: <span className="font-semibold">10678</span>
          </a>
          <span className="flex items-center gap-1.5 opacity-70"><Mail className="size-3" /> {t("utility.email")}</span>
          <span className="hidden lg:flex items-center gap-1.5 opacity-70"><Clock className="size-3" /> {t("utility.hours")}</span>
        </div>
        <div className="flex items-center gap-4">
          <div className="hidden lg:flex items-center gap-3 opacity-60">
            <a aria-label="Facebook" href="#"><Facebook className="size-3.5 hover:text-primary" /></a>
            <a aria-label="YouTube" href="#"><Youtube className="size-3.5 hover:text-primary" /></a>
            <a aria-label="LinkedIn" href="#"><Linkedin className="size-3.5 hover:text-primary" /></a>
            <a aria-label="Instagram" href="#"><Instagram className="size-3.5 hover:text-primary" /></a>
          </div>
          <div className="flex items-center gap-1 opacity-70">
            <button onClick={bumpFont} aria-label="Increase font size" className="hover:text-primary"><Type className="size-3.5" /></button>
            <button onClick={toggleContrast} aria-label="Toggle high contrast" className="hover:text-primary"><Contrast className="size-3.5" /></button>
          </div>
          <div className="flex items-center gap-1 rounded-full bg-white/10 px-1 py-0.5">
            {LANGS.map((l) => (
              <button
                key={l.code}
                onClick={() => changeLang(l.code)}
                className={`px-2 py-0.5 text-[10px] font-bold rounded-full transition ${lang === l.code ? "bg-primary text-white" : "text-white/60 hover:text-white"}`}
              >
                {l.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
