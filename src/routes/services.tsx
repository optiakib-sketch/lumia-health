import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteShell } from "@/components/layout/SiteShell";
import { PageHero, PageBody } from "@/components/layout/PageShell";
import { departments } from "@/lib/data/hospital";
import { Video, Pill, FlaskConical, Ambulance, Droplets, ShieldHalf, Brain, Heart } from "lucide-react";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — LuminaHealth" },
      { name: "description", content: "OPD, inpatient care, surgery, diagnostics, pharmacy, telemedicine, ambulance and more." },
    ],
  }),
  component: Services,
});

function Services() {
  const core = [
    { i: Heart, t: "Outpatient (OPD)", d: "Specialist consultations across 30+ departments." },
    { i: Brain, t: "Inpatient Care", d: "600+ beds with private, deluxe, and shared options." },
    { i: ShieldHalf, t: "Surgery", d: "12 modular operating theaters with green-OT certification." },
    { i: FlaskConical, t: "Diagnostics & Lab", d: "Full pathology, imaging, MRI, CT and PET-CT." },
    { i: Video, t: "Telemedicine", d: "Secure video consultation with on-call specialists." },
    { i: Pill, t: "Pharmacy", d: "24/7 in-house pharmacy and home delivery." },
    { i: Ambulance, t: "Ambulance", d: "GPS-dispatched basic, ICU and neonatal units." },
    { i: Droplets, t: "Blood Bank", d: "All blood groups, donor registry and emergency requests." },
  ];
  return (
    <SiteShell>
      <PageHero
        eyebrow="What we offer"
        title="Comprehensive services under one roof"
        description="From routine checkups to complex surgery, every service is delivered by trained clinicians using modern technology."
        breadcrumbs={[{ label: "Services" }]}
      />
      <PageBody>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {core.map((s) => (
            <div key={s.t} className="bg-card border border-border rounded-2xl p-6 hover:border-primary/40 transition-colors">
              <s.i className="size-7 text-primary mb-3" />
              <h3 className="font-bold">{s.t}</h3>
              <p className="text-sm opacity-60 mt-1.5 leading-relaxed">{s.d}</p>
            </div>
          ))}
        </div>
        <h2 className="text-2xl font-display font-bold mb-4">All specialties</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {departments.map((d) => (
            <Link key={d.slug} to="/departments/$slug" params={{ slug: d.slug }} className="bg-card border border-border rounded-xl p-3 text-sm hover:border-primary/40">
              <span className="mr-2">{d.icon}</span> {d.name}
            </Link>
          ))}
        </div>
      </PageBody>
    </SiteShell>
  );
}
