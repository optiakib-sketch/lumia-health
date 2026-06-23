import { Link } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";
import { Facebook, Youtube, Linkedin, Instagram, Phone, Mail, MapPin } from "lucide-react";
import logo from "../../../images/footer_logo.png";

export function Footer() {
  const { t } = useTranslation();
  return (
    <footer className="mt-24 bg-foreground text-white/90">
      <div className="mx-auto max-w-7xl px-4 py-16 grid grid-cols-2 md:grid-cols-5 gap-10">
        <div className="col-span-2">
          <div className="flex items-center gap-2 mb-4">
            <img src={logo} alt="LuminaHealth logo" className="h-12 w-auto rounded-lg" />
          </div>
          <p className="text-sm opacity-60 max-w-sm leading-relaxed">{t("footer.tagline")}</p>
          <div className="mt-5 flex items-center gap-4 opacity-70">
            <a aria-label="Facebook" href="#"><Facebook className="size-4 hover:text-primary" /></a>
            <a aria-label="YouTube" href="#"><Youtube className="size-4 hover:text-primary" /></a>
            <a aria-label="LinkedIn" href="#"><Linkedin className="size-4 hover:text-primary" /></a>
            <a aria-label="Instagram" href="#"><Instagram className="size-4 hover:text-primary" /></a>
          </div>
        </div>

        <div>
          <h5 className="text-[10px] font-bold tracking-widest uppercase opacity-50 mb-4">{t("footer.quickLinks")}</h5>
          <ul className="space-y-2 text-sm">
            <li><Link to="/about" className="hover:text-primary">{t("nav.about")}</Link></li>
            <li><Link to="/doctors" className="hover:text-primary">{t("nav.doctors")}</Link></li>
            <li><Link to="/services" className="hover:text-primary">{t("nav.services")}</Link></li>
            <li><Link to="/careers" className="hover:text-primary">{t("nav.careers")}</Link></li>
            <li><Link to="/contact" className="hover:text-primary">{t("nav.contact")}</Link></li>
            <li><Link to="/sitemap" className="hover:text-primary">Sitemap</Link></li>
          </ul>
        </div>

        <div>
          <h5 className="text-[10px] font-bold tracking-widest uppercase opacity-50 mb-4">{t("footer.patients")}</h5>
          <ul className="space-y-2 text-sm">
            <li><Link to="/appointment" className="hover:text-primary">{t("nav.appointment")}</Link></li>
            <li><Link to="/telemedicine" className="hover:text-primary">{t("nav.telemedicine")}</Link></li>
            <li><Link to="/lab-reports" className="hover:text-primary">{t("nav.lab")}</Link></li>
            <li><Link to="/pharmacy" className="hover:text-primary">{t("nav.pharmacy")}</Link></li>
            <li><Link to="/insurance" className="hover:text-primary">{t("nav.insurance")}</Link></li>
            <li><Link to="/faq" className="hover:text-primary">FAQ</Link></li>
          </ul>
        </div>

        <div>
          <h5 className="text-[10px] font-bold tracking-widest uppercase opacity-50 mb-4">{t("footer.locations")}</h5>
          <ul className="space-y-2 text-sm opacity-80">
            <li className="flex gap-2"><MapPin className="size-4 mt-0.5 shrink-0 opacity-60" /> Banani, Road 11, Dhaka</li>
            <li className="flex gap-2"><MapPin className="size-4 mt-0.5 shrink-0 opacity-60" /> GEC Circle, Chittagong</li>
            <li className="flex gap-2"><Phone className="size-4 mt-0.5 shrink-0 opacity-60" /> 10678 (24/7)</li>
            <li className="flex gap-2"><Mail className="size-4 mt-0.5 shrink-0 opacity-60" /> care@luminahealth.com</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 py-5 flex flex-col md:flex-row gap-3 items-center justify-between text-[11px] opacity-50">
          <div>© 2026 {t("footer.rights")}</div>
          <div className="flex gap-5">
            <Link to="/privacy" className="hover:text-primary">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-primary">Terms &amp; Conditions</Link>
            <Link to="/sitemap" className="hover:text-primary">Sitemap</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
