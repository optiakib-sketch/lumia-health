import { Link } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";
import { Search, Menu, X, ChevronDown, Phone, UserCircle2 } from "lucide-react";
import { useState } from "react";
import { departments } from "@/lib/data/hospital";
import logo from "../../../images/lumia_logo.png";

export function Header() {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-background/85 backdrop-blur-md border-b border-border">
      <div className="mx-auto max-w-7xl px-4 h-16 flex items-center justify-between gap-3">
        <div className="flex items-center gap-8">
          <Link to="/" className="flex items-center gap-2">
            <img src={logo} alt="LuminaHealth logo" className="h-10 w-auto rounded-lg" />
          </Link>
          <nav className="hidden lg:flex items-center gap-5 text-sm font-medium text-foreground/80">
            <div className="relative" onMouseEnter={() => setMegaOpen(true)} onMouseLeave={() => setMegaOpen(false)}>
              <button className="flex items-center gap-1 hover:text-primary transition-colors">
                {t("nav.departments")} <ChevronDown className="size-3.5" />
              </button>
              {megaOpen && (
                <div className="absolute left-0 top-full pt-3 w-[640px]">
                  <div className="bg-background rounded-2xl border border-border shadow-xl p-4 grid grid-cols-3 gap-1">
                    {departments.slice(0, 18).map((d) => (
                      <Link key={d.slug} to="/departments/$slug" params={{ slug: d.slug }} className="flex items-center gap-2 px-2 py-1.5 rounded-lg hover:bg-accent text-xs">
                        <span>{d.icon}</span><span>{d.name}</span>
                      </Link>
                    ))}
                    <Link to="/departments" className="col-span-3 text-center text-xs font-semibold text-primary mt-2 py-2 border-t border-border">
                      View all 30+ departments →
                    </Link>
                  </div>
                </div>
              )}
            </div>
            <Link to="/doctors" className="hover:text-primary transition-colors">{t("nav.doctors")}</Link>
            <Link to="/health-packages" className="hover:text-primary transition-colors">{t("nav.packages")}</Link>
            <Link to="/telemedicine" className="hover:text-primary transition-colors">{t("nav.telemedicine")}</Link>
            <Link to="/blog" className="hover:text-primary transition-colors">{t("nav.blog")}</Link>
            <Link to="/contact" className="hover:text-primary transition-colors">{t("nav.contact")}</Link>
          </nav>
        </div>
        <div className="flex items-center gap-2">
          <button aria-label="Search" className="hidden md:grid size-9 place-items-center rounded-full hover:bg-accent text-foreground/70">
            <Search className="size-4" />
          </button>
          <Link to="/emergency" className="hidden md:inline-flex items-center gap-1.5 rounded-full bg-emergency text-white text-xs font-bold px-3 py-2 animate-emergency-blink">
            <Phone className="size-3" /> {t("nav.emergency")}
          </Link>
          <Link to="/appointment" className="hidden sm:inline-flex rounded-full bg-primary text-white text-sm font-semibold px-4 py-2 hover:bg-primary-dark transition-colors">
            {t("nav.appointment")}
          </Link>
          <Link to="/auth" aria-label="Patient login" className="grid size-9 place-items-center rounded-full hover:bg-accent text-foreground/70">
            <UserCircle2 className="size-5" />
          </Link>
          <button onClick={() => setOpen(true)} aria-label="Open menu" className="lg:hidden grid size-9 place-items-center rounded-full hover:bg-accent">
            <Menu className="size-5" />
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden fixed inset-0 z-50 bg-foreground/40 backdrop-blur-sm" onClick={() => setOpen(false)}>
          <div className="absolute right-0 top-0 h-full w-80 bg-background p-6 overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-center mb-6">
              <span className="font-display font-bold text-lg">Menu</span>
              <button onClick={() => setOpen(false)}><X className="size-5" /></button>
            </div>
            <nav className="space-y-1 text-sm font-medium">
              {[
                ["/", t("nav.home")],
                ["/about", t("nav.about")],
                ["/doctors", t("nav.doctors")],
                ["/departments", t("nav.departments")],
                ["/services", t("nav.services")],
                ["/health-packages", t("nav.packages")],
                ["/telemedicine", t("nav.telemedicine")],
                ["/pharmacy", t("nav.pharmacy")],
                ["/lab-reports", t("nav.lab")],
                ["/ambulance", t("nav.ambulance")],
                ["/blood-bank", t("nav.bloodBank")],
                ["/insurance", t("nav.insurance")],
                ["/blog", t("nav.blog")],
                ["/careers", t("nav.careers")],
                ["/contact", t("nav.contact")],
              ].map(([to, label]) => (
                <Link key={to} to={to as string} onClick={() => setOpen(false)} className="block px-3 py-2 rounded-lg hover:bg-accent">
                  {label}
                </Link>
              ))}
              <div className="pt-3 mt-3 border-t border-border space-y-2">
                <Link to="/appointment" onClick={() => setOpen(false)} className="block text-center rounded-full bg-primary text-white py-3 font-semibold">
                  {t("nav.appointment")}
                </Link>
                <Link to="/auth" onClick={() => setOpen(false)} className="block text-center rounded-full border border-border py-3 font-semibold">
                  {t("nav.login")}
                </Link>
              </div>
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}
