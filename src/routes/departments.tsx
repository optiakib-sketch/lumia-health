import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteShell } from "@/components/layout/SiteShell";
import { PageHero, PageBody } from "@/components/layout/PageShell";
import { departments } from "@/lib/data/hospital";

export const Route = createFileRoute("/departments")({
  head: () => ({
    meta: [
      { title: "Departments — LuminaHealth" },
      { name: "description", content: "30+ specialized medical departments. From cardiology to neonatology, find expert care for every condition." },
    ],
  }),
  component: Departments,
});

function Departments() {
  return (
    <SiteShell>
      <PageHero
        eyebrow="Centers of Excellence"
        title="30+ specialized departments"
        description="Multidisciplinary teams of consultants, surgeons, and care coordinators across every major specialty."
        breadcrumbs={[{ label: "Departments" }]}
      />
      <PageBody>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {departments.map((d) => (
            <Link key={d.slug} to="/departments/$slug" params={{ slug: d.slug }} className="bg-card border border-border rounded-2xl p-5 hover:border-primary/40 hover:-translate-y-0.5 transition-all">
              <div className="text-3xl mb-3">{d.icon}</div>
              <div className="font-bold leading-tight">{d.name}</div>
              <div className="text-xs opacity-50 mt-1">{d.description}</div>
            </Link>
          ))}
        </div>
      </PageBody>
    </SiteShell>
  );
}
