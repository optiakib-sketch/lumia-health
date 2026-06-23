import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteShell } from "@/components/layout/SiteShell";
import { PageHero, PageBody } from "@/components/layout/PageShell";
import { packages } from "@/lib/data/hospital";
import { CheckCircle2 } from "lucide-react";

export const Route = createFileRoute("/health-packages")({
  head: () => ({
    meta: [
      { title: "Health Packages — LuminaHealth" },
      { name: "description", content: "Preventive health checkup packages for executives, families, women, children and seniors." },
    ],
  }),
  component: Packages,
});

function Packages() {
  return (
    <SiteShell>
      <PageHero
        eyebrow="Preventive Care"
        title="Health checkup packages"
        description="Curated test bundles designed for every life stage. Save up to 30% versus individual booking."
        breadcrumbs={[{ label: "Health Packages" }]}
      />
      <PageBody>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {packages.map((p) => (
            <div key={p.slug} className={`relative rounded-2xl p-6 border ${p.highlighted ? "border-primary bg-card shadow-xl shadow-primary/10" : "border-border bg-card"}`}>
              {p.highlighted && (
                <div className="absolute -top-3 left-6 bg-primary text-white text-[9px] px-3 py-1 rounded-full font-bold uppercase tracking-widest">Best Value</div>
              )}
              <div className="text-primary text-xs font-bold uppercase mb-3">{p.category}</div>
              <div className="font-display text-xl font-bold mb-2">{p.name}</div>
              <div className="flex items-baseline gap-2 mb-4">
                <span className="text-3xl font-display font-bold">৳ {p.priceBdt.toLocaleString()}</span>
                <span className="text-sm line-through opacity-40">৳ {p.originalBdt.toLocaleString()}</span>
              </div>
              <ul className="space-y-2 text-sm opacity-80 mb-6">
                {p.tests.map((t) => (
                  <li key={t} className="flex items-center gap-2"><CheckCircle2 className="size-4 text-primary" /> {t}</li>
                ))}
              </ul>
              <Link to="/appointment" className={`block text-center py-3 rounded-xl text-sm font-bold transition-colors ${p.highlighted ? "bg-primary text-white hover:bg-primary-dark" : "bg-accent text-primary-dark hover:bg-primary hover:text-white"}`}>
                Book Package
              </Link>
            </div>
          ))}
        </div>
      </PageBody>
    </SiteShell>
  );
}
