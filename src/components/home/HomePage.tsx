import { Link } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";
import {
  Video, FlaskConical, Ambulance, Pill, Droplets, ShieldCheck,
  Search, Stethoscope, Heart, Award, ShieldHalf, Sparkles, Phone,
  Calculator, Activity, Star, Clock, ArrowRight, CheckCircle2, Brain,
  Users, Bot, Newspaper, MapPin
} from "lucide-react";
import {
  departments, doctors, packages, testimonials, blogPosts, bloodInventory, insurers, announcements,
} from "@/lib/data/hospital";

export function HomePage() {
  const { t } = useTranslation();

  return (
    <div>
      {/* Announcement ticker */}
      <div className="bg-primary text-white overflow-hidden border-b border-primary-dark/30">
        <div className="flex animate-ticker whitespace-nowrap py-2 text-xs font-medium">
          {[...announcements, ...announcements].map((a, i) => (
            <span key={i} className="mx-8 flex items-center gap-2 opacity-90">
              <Sparkles className="size-3" /> {a}
            </span>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-6 space-y-12">
        {/* === BENTO HERO === */}
        <section className="grid grid-cols-1 md:grid-cols-6 gap-3 animate-fade-in-up">
          {/* Headline tile */}
          <div className="md:col-span-4 bg-card rounded-3xl p-8 lg:p-10 border border-border shadow-sm flex flex-col justify-between min-h-[420px]">
            <div className="space-y-5">
              <span className="inline-flex items-center gap-2 bg-accent text-primary-dark px-3 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase">
                <span className="relative flex size-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                  <span className="relative inline-flex rounded-full size-2 bg-primary" />
                </span>
                {t("hero.badge")}
              </span>
              <h1 className="font-display text-4xl lg:text-6xl font-bold leading-[1.05] tracking-tight text-balance">
                {t("hero.title")}{" "}
                <span className="text-primary">{t("hero.titleAccent")}</span>
              </h1>
              <p className="text-foreground/60 max-w-xl text-pretty leading-relaxed">
                {t("hero.subtitle")}
              </p>
            </div>
            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <Link to="/appointment" className="flex-1 group bg-primary hover:bg-primary-dark transition-colors text-white rounded-2xl p-5 flex items-center justify-between">
                <div>
                  <div className="text-[10px] font-mono uppercase opacity-80">Quick Action</div>
                  <div className="font-bold mt-1">{t("hero.bookCta")}</div>
                </div>
                <ArrowRight className="size-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link to="/doctors" className="flex-1 group bg-accent/50 border border-primary/10 rounded-2xl p-5 flex items-center justify-between hover:bg-accent transition-colors">
                <div>
                  <div className="text-[10px] font-mono uppercase opacity-50">Search</div>
                  <div className="font-semibold mt-1">{t("hero.searchDoctor")}</div>
                </div>
                <Search className="size-5 text-primary" />
              </Link>
            </div>
          </div>

          {/* Live stats tile */}
          <div className="md:col-span-2 bg-foreground text-white rounded-3xl p-6 flex flex-col justify-between min-h-[420px] relative overflow-hidden">
            <div className="absolute -top-12 -right-12 size-40 rounded-full bg-primary/30 blur-3xl" />
            <div className="relative">
              <div className="font-mono text-[10px] tracking-[0.2em] opacity-50 mb-3">{t("stats.title")}</div>
              <div className="text-5xl font-display font-bold text-primary">2,400+</div>
              <div className="text-sm opacity-70 mt-1">{t("stats.todayLabel")}</div>
            </div>
            <div className="relative grid grid-cols-2 gap-4 pt-5 border-t border-white/10">
              <div>
                <div className="text-2xl font-display font-bold">150+</div>
                <div className="text-[10px] uppercase opacity-50">{t("stats.doctors")}</div>
              </div>
              <div>
                <div className="text-2xl font-display font-bold text-success">04m</div>
                <div className="text-[10px] uppercase opacity-50">{t("stats.waitTime")}</div>
              </div>
              <div>
                <div className="text-2xl font-display font-bold">30+</div>
                <div className="text-[10px] uppercase opacity-50">{t("stats.departments")}</div>
              </div>
              <div>
                <div className="text-2xl font-display font-bold">25+</div>
                <div className="text-[10px] uppercase opacity-50">{t("stats.experience")}</div>
              </div>
            </div>
          </div>

          {/* Quick action tiles */}
          {[
            { to: "/telemedicine", icon: Video, t: t("quickActions.telemedicine"), s: t("quickActions.telemedicineSub") },
            { to: "/lab-reports", icon: FlaskConical, t: t("quickActions.labReports"), s: t("quickActions.labReportsSub") },
            { to: "/ambulance", icon: Ambulance, t: t("quickActions.ambulance"), s: t("quickActions.ambulanceSub") },
            { to: "/pharmacy", icon: Pill, t: t("quickActions.pharmacy"), s: t("quickActions.pharmacySub") },
          ].map((q) => (
            <Link key={q.to} to={q.to} className="bg-card rounded-2xl p-5 border border-border hover:border-primary/40 hover:-translate-y-0.5 transition-all group">
              <div className="grid size-10 place-items-center rounded-xl bg-accent mb-3 group-hover:bg-primary group-hover:text-white transition-colors text-primary-dark">
                <q.icon className="size-5" />
              </div>
              <div className="text-sm font-bold">{q.t}</div>
              <div className="text-[10px] opacity-50">{q.s}</div>
            </Link>
          ))}

          {/* Blood bank widget */}
          <Link to="/blood-bank" className="md:col-span-2 bg-card rounded-2xl p-5 border border-border flex items-center justify-between hover:border-primary/40 transition-colors">
            <div>
              <div className="text-xs font-mono text-emergency uppercase font-bold mb-1 flex items-center gap-1.5">
                <Droplets className="size-3.5" /> {t("quickActions.bloodBank")}
              </div>
              <div className="flex gap-3 text-sm">
                <span className="font-bold">O+ {bloodInventory.find(b => b.group === "O+")?.units}u</span>
                <span className="text-emergency font-bold">AB- {bloodInventory.find(b => b.group === "AB-")?.units}u</span>
              </div>
            </div>
            <div className="grid size-10 place-items-center rounded-full bg-accent text-primary-dark font-bold text-xs">82%</div>
          </Link>
        </section>

        {/* === ABOUT / WHY CHOOSE US === */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div>
            <div className="text-[10px] font-bold uppercase tracking-widest text-primary mb-2">{t("sections.aboutEyebrow")}</div>
            <h2 className="text-3xl font-bold tracking-tight">{t("sections.aboutTitle")}</h2>
            <p className="mt-4 text-foreground/60 leading-relaxed">
              Lumina was founded with one mission: bring world-class healthcare to every community. Today we serve 50,000+ patients a year across 30+ specialties, backed by JCIA accreditation and the most modern diagnostic equipment in the region.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {["JCIA Accredited", "ISO 9001:2015", "NABH Certified"].map((b) => (
                <span key={b} className="inline-flex items-center gap-1 text-xs bg-accent text-primary-dark px-3 py-1 rounded-full font-semibold">
                  <ShieldCheck className="size-3" /> {b}
                </span>
              ))}
            </div>
          </div>
          <div className="lg:col-span-2 grid grid-cols-2 sm:grid-cols-3 gap-3">
            {[
              { i: Clock, t: "24/7 Emergency", s: "Round-the-clock care" },
              { i: Stethoscope, t: "Expert Doctors", s: "150+ specialists" },
              { i: Activity, t: "Modern Equipment", s: "Latest diagnostics" },
              { i: Heart, t: "Affordable Care", s: "Transparent pricing" },
              { i: Video, t: "Online Services", s: "Anywhere, anytime" },
              { i: Award, t: "Patient-First", s: "Compassionate care" },
            ].map((w) => (
              <div key={w.t} className="bg-card rounded-2xl p-5 border border-border">
                <w.i className="size-5 text-primary mb-3" />
                <div className="text-sm font-bold">{w.t}</div>
                <div className="text-xs opacity-50 mt-0.5">{w.s}</div>
              </div>
            ))}
          </div>
        </section>

        {/* === DEPARTMENTS === */}
        <section>
          <div className="flex flex-wrap items-end justify-between gap-3 mb-6">
            <div>
              <div className="text-[10px] font-bold uppercase tracking-widest text-primary mb-1">{t("sections.departmentsEyebrow")}</div>
              <h2 className="text-3xl font-bold tracking-tight">{t("sections.departmentsTitle")}</h2>
            </div>
            <Link to="/departments" className="text-sm font-bold text-primary underline underline-offset-4">
              {t("common.viewAll")} →
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {departments.slice(0, 12).map((d) => (
              <Link key={d.slug} to="/departments/$slug" params={{ slug: d.slug }} className="bg-card border border-border rounded-2xl p-4 hover:border-primary/40 hover:-translate-y-0.5 transition-all">
                <div className="text-2xl mb-2">{d.icon}</div>
                <div className="text-sm font-bold leading-tight">{d.name}</div>
                <div className="text-[10px] opacity-50 mt-1">{d.description}</div>
              </Link>
            ))}
          </div>
        </section>

        {/* === DOCTORS === */}
        <section>
          <div className="flex flex-wrap items-end justify-between gap-3 mb-6">
            <div>
              <div className="text-[10px] font-bold uppercase tracking-widest text-primary mb-1">{t("sections.doctorsEyebrow")}</div>
              <h2 className="text-3xl font-bold tracking-tight">{t("sections.doctorsTitle")}</h2>
            </div>
            <Link to="/doctors" className="text-sm font-bold text-primary underline underline-offset-4">{t("common.viewAll")} →</Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {doctors.slice(0, 4).map((doc) => (
              <div key={doc.slug} className="bg-card rounded-2xl p-4 border border-border">
                <div className="aspect-[4/5] rounded-xl bg-gradient-to-br from-accent to-primary/20 mb-3 overflow-hidden">
                  {doc.image ? (
                    <img src={doc.image} alt={doc.name} className="h-full w-full object-cover" />
                  ) : (
                    <div className="size-20 rounded-full bg-primary text-white grid place-items-center font-display font-bold text-2xl">
                      {doc.initials}
                    </div>
                  )}
                </div>
                <div className="flex items-center gap-1.5 mb-1">
                  {doc.availableToday ? (
                    <>
                      <span className="size-1.5 rounded-full bg-success animate-pulse" />
                      <span className="text-[10px] font-bold text-success uppercase">{t("common.available")}</span>
                    </>
                  ) : (
                    <>
                      <span className="size-1.5 rounded-full bg-muted-foreground/40" />
                      <span className="text-[10px] font-bold uppercase opacity-50">{t("common.busy")}</span>
                    </>
                  )}
                </div>
                <h3 className="font-bold">{doc.name}</h3>
                <div className="text-xs opacity-60">{doc.specialization}</div>
                <div className="flex items-center gap-1 mt-2 text-xs">
                  <Star className="size-3 fill-warning text-warning" />
                  <span className="font-semibold">{doc.rating}</span>
                  <span className="opacity-50">· {doc.experience}y exp</span>
                </div>
                <Link to="/appointment" className="mt-3 block text-center py-2 bg-accent text-primary-dark rounded-lg text-xs font-bold hover:bg-primary hover:text-white transition-colors">
                  {t("common.bookNow")}
                </Link>
              </div>
            ))}
          </div>
        </section>

        {/* === TELEMEDICINE PROMO === */}
        <section className="bg-gradient-to-br from-primary to-primary-dark rounded-3xl p-8 lg:p-12 text-white grid lg:grid-cols-2 gap-8 items-center overflow-hidden relative">
          <div className="absolute -right-20 -bottom-20 size-80 rounded-full bg-white/10 blur-3xl" />
          <div className="relative">
            <div className="text-[10px] font-bold uppercase tracking-widest opacity-80 mb-2">Telemedicine</div>
            <h2 className="text-3xl lg:text-4xl font-bold leading-tight">Consult specialists from anywhere</h2>
            <p className="mt-3 opacity-90 max-w-md">Secure video consultations, digital prescriptions delivered to your inbox, and 24/7 chat with on-call doctors.</p>
            <ul className="mt-5 space-y-2 text-sm">
              {["End-to-end encrypted video", "Digital prescription as PDF", "Multi-timezone support for overseas patients", "Virtual follow-ups included"].map((f) => (
                <li key={f} className="flex items-center gap-2"><CheckCircle2 className="size-4" /> {f}</li>
              ))}
            </ul>
            <Link to="/telemedicine" className="mt-6 inline-flex items-center gap-2 bg-white text-primary-dark px-5 py-3 rounded-full font-bold text-sm hover:bg-accent transition-colors">
              Start Video Consultation <ArrowRight className="size-4" />
            </Link>
          </div>
          <div className="relative grid grid-cols-2 gap-3">
            {[
              { i: Video, t: "Video Call", c: "bg-white/15" },
              { i: Bot, t: "AI Triage", c: "bg-white/10" },
              { i: Pill, t: "E-prescription", c: "bg-white/10" },
              { i: Users, t: "Group Family", c: "bg-white/15" },
            ].map((b) => (
              <div key={b.t} className={`${b.c} backdrop-blur rounded-2xl p-5 border border-white/20`}>
                <b.i className="size-6 mb-3" />
                <div className="font-bold text-sm">{b.t}</div>
              </div>
            ))}
          </div>
        </section>

        {/* === HEALTH PACKAGES === */}
        <section>
          <div className="flex flex-wrap items-end justify-between gap-3 mb-6">
            <div>
              <div className="text-[10px] font-bold uppercase tracking-widest text-primary mb-1">{t("sections.packagesEyebrow")}</div>
              <h2 className="text-3xl font-bold tracking-tight">{t("sections.packagesTitle")}</h2>
            </div>
            <Link to="/health-packages" className="text-sm font-bold text-primary underline underline-offset-4">{t("common.viewAll")} →</Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {packages.slice(0, 3).map((p) => (
              <div key={p.slug} className={`rounded-2xl p-6 border ${p.highlighted ? "border-primary bg-card shadow-xl shadow-primary/10 scale-[1.02]" : "border-border bg-card"} relative`}>
                {p.highlighted && (
                  <div className="absolute -top-3 left-6 bg-primary text-white text-[9px] px-3 py-1 rounded-full font-bold uppercase tracking-widest">Best Value</div>
                )}
                <div className="text-primary text-xs font-bold uppercase mb-3">{p.category}</div>
                <div className="font-display text-xl font-bold mb-2">{p.name}</div>
                <div className="flex items-baseline gap-2 mb-4">
                  <span className="text-3xl font-display font-bold">৳ {p.priceBdt.toLocaleString()}</span>
                  <span className="text-sm line-through opacity-40">৳ {p.originalBdt.toLocaleString()}</span>
                </div>
                <ul className="space-y-2 text-xs opacity-80 mb-6">
                  {p.tests.map((tt) => (
                    <li key={tt} className="flex items-center gap-2"><CheckCircle2 className="size-3.5 text-primary" /> {tt}</li>
                  ))}
                </ul>
                <Link to="/health-packages" className={`block text-center py-2.5 rounded-xl text-xs font-bold transition-colors ${p.highlighted ? "bg-primary text-white hover:bg-primary-dark" : "bg-accent text-primary-dark hover:bg-primary hover:text-white"}`}>
                  {t("common.bookNow")}
                </Link>
              </div>
            ))}
          </div>
        </section>

        {/* === SECONDARY GRID: ambulance + blood bank + vaccine + AI === */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Link to="/ambulance" className="bg-emergency text-white rounded-3xl p-6 relative overflow-hidden group">
            <div className="absolute -right-10 -top-10 size-32 bg-white/10 rounded-full blur-2xl" />
            <Ambulance className="size-7 mb-3" />
            <h3 className="font-display text-xl font-bold">One-tap Ambulance</h3>
            <p className="text-sm opacity-90 mt-1">GPS-based dispatch. Live driver location and ETA.</p>
            <div className="mt-5 inline-flex items-center gap-2 bg-white text-emergency px-3 py-1.5 rounded-full text-sm font-bold">
              <Phone className="size-3.5" /> Call 10678
            </div>
          </Link>
          <Link to="/blood-bank" className="bg-card border border-border rounded-3xl p-6">
            <Droplets className="size-7 text-emergency mb-3" />
            <h3 className="font-display text-xl font-bold">Blood Bank</h3>
            <p className="text-sm opacity-60 mt-1">Live stock and donor registry.</p>
            <div className="mt-5 grid grid-cols-4 gap-1.5 text-[10px] font-bold">
              {bloodInventory.map((b) => (
                <div key={b.group} className={`text-center py-1.5 rounded ${b.status === "critical" ? "bg-emergency text-white" : b.status === "low" ? "bg-warning/20 text-warning" : "bg-success/20 text-success"}`}>
                  {b.group}
                </div>
              ))}
            </div>
          </Link>
          <Link to="/vaccine-schedule" className="bg-card border border-border rounded-3xl p-6">
            <ShieldHalf className="size-7 text-primary mb-3" />
            <h3 className="font-display text-xl font-bold">Vaccine Schedule</h3>
            <p className="text-sm opacity-60 mt-1">Personalized reminders for every age group. COVID, flu, travel vaccines.</p>
            <div className="mt-5 text-xs font-semibold text-primary">View immunization chart →</div>
          </Link>
        </section>

        {/* === HEALTH TOOLS === */}
        <section>
          <div className="flex flex-wrap items-end justify-between gap-3 mb-6">
            <div>
              <div className="text-[10px] font-bold uppercase tracking-widest text-primary mb-1">{t("sections.toolsEyebrow")}</div>
              <h2 className="text-3xl font-bold tracking-tight">{t("sections.toolsTitle")}</h2>
            </div>
            <Link to="/health-tools" className="text-sm font-bold text-primary underline underline-offset-4">{t("common.viewAll")} →</Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
            {[
              { to: "/health-tools/bmi", i: Calculator, t: "BMI Calculator" },
              { to: "/health-tools", i: Heart, t: "Heart Rate" },
              { to: "/health-tools", i: Activity, t: "Calorie Calc" },
              { to: "/health-tools", i: Droplets, t: "Water Intake" },
              { to: "/symptom-checker", i: Brain, t: "Symptom Checker" },
              { to: "/health-tools", i: Sparkles, t: "Diet Plan AI" },
            ].map((tool) => (
              <Link key={tool.t} to={tool.to} className="bg-card border border-border rounded-2xl p-4 text-center hover:border-primary/40 transition-all">
                <tool.i className="size-5 text-primary mx-auto mb-2" />
                <div className="text-xs font-bold">{tool.t}</div>
              </Link>
            ))}
          </div>
        </section>

        {/* === INSURANCE PARTNERS === */}
        <section className="bg-accent/40 rounded-3xl p-8">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
            <div>
              <div className="text-[10px] font-bold uppercase tracking-widest text-primary mb-1">Insurance Partners</div>
              <h2 className="text-xl font-bold">Cashless treatment with 25+ insurers</h2>
            </div>
            <Link to="/insurance" className="text-sm font-bold text-primary underline underline-offset-4">Verify policy →</Link>
          </div>
          <div className="flex flex-wrap gap-2">
            {insurers.map((ins) => (
              <span key={ins} className="bg-card border border-border rounded-full px-4 py-2 text-xs font-semibold">{ins}</span>
            ))}
          </div>
        </section>

        {/* === TESTIMONIALS === */}
        <section>
          <div className="text-[10px] font-bold uppercase tracking-widest text-primary mb-1">{t("sections.testimonialsEyebrow")}</div>
          <h2 className="text-3xl font-bold tracking-tight mb-6">{t("sections.testimonialsTitle")}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {testimonials.map((tm) => (
              <div key={tm.name} className="bg-card border border-border rounded-2xl p-6">
                <div className="flex gap-0.5 mb-3">
                  {Array.from({ length: tm.rating }).map((_, i) => (
                    <Star key={i} className="size-4 fill-warning text-warning" />
                  ))}
                </div>
                <p className="text-sm opacity-80 leading-relaxed">"{tm.body}"</p>
                <div className="mt-5 pt-4 border-t border-border flex items-center gap-3">
                  <div className="size-10 rounded-full bg-primary/15 grid place-items-center font-bold text-primary text-sm">
                    {tm.name.split(" ").map(n => n[0]).join("")}
                  </div>
                  <div>
                    <div className="font-bold text-sm">{tm.name}</div>
                    <div className="text-[10px] opacity-50 uppercase tracking-wider">{tm.treatment}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* === BLOG === */}
        <section>
          <div className="flex flex-wrap items-end justify-between gap-3 mb-6">
            <div>
              <div className="text-[10px] font-bold uppercase tracking-widest text-primary mb-1">{t("sections.blogEyebrow")}</div>
              <h2 className="text-3xl font-bold tracking-tight">{t("sections.blogTitle")}</h2>
            </div>
            <Link to="/blog" className="text-sm font-bold text-primary underline underline-offset-4">{t("common.viewAll")} →</Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {blogPosts.map((p) => (
              <Link key={p.slug} to="/blog/$slug" params={{ slug: p.slug }} className="bg-card border border-border rounded-2xl overflow-hidden hover:border-primary/40 transition-all group">
                <div className="aspect-[16/10] bg-gradient-to-br from-primary/30 to-accent grid place-items-center">
                  <Newspaper className="size-12 text-primary/40" />
                </div>
                <div className="p-5">
                  <div className="text-[10px] font-bold uppercase tracking-widest text-primary mb-2">{p.category} · {p.readTime} min</div>
                  <h3 className="font-display font-bold leading-tight group-hover:text-primary transition-colors">{p.title}</h3>
                  <p className="text-xs opacity-60 mt-2 leading-relaxed">{p.excerpt}</p>
                  <div className="mt-4 pt-4 border-t border-border text-[11px] opacity-60">{p.author} · {p.date}</div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* === FINAL CTA === */}
        <section className="bg-foreground text-white rounded-3xl p-10 lg:p-14 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-primary/30 via-transparent to-primary/30 opacity-50" />
          <div className="relative">
            <h2 className="text-3xl lg:text-4xl font-bold">Your health is our priority — every single day.</h2>
            <p className="mt-3 opacity-70 max-w-xl mx-auto">Book an appointment in 60 seconds. Get a doctor's consultation today.</p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <Link to="/appointment" className="bg-primary hover:bg-primary-dark text-white px-7 py-3 rounded-full font-bold transition-colors inline-flex items-center gap-2">
                Book Appointment <ArrowRight className="size-4" />
              </Link>
              <Link to="/contact" className="bg-white/10 hover:bg-white/20 text-white px-7 py-3 rounded-full font-bold transition-colors inline-flex items-center gap-2">
                <MapPin className="size-4" /> Visit Us
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
