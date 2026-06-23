import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteShell } from "@/components/layout/SiteShell";
import { PageHero, PageBody } from "@/components/layout/PageShell";
import { jobOpenings } from "@/lib/data/hospital";
import { MapPin, Briefcase } from "lucide-react";

export const Route = createFileRoute("/careers")({
  head: () => ({
    meta: [
      { title: "Careers — LuminaHealth" },
      { name: "description", content: "Join our team of doctors, nurses, technicians and support staff." },
    ],
  }),
  component: Careers,
});

function Careers() {
  return (
    <SiteShell>
      <PageHero
        eyebrow="Join the team"
        title="Build your career with us"
        description="We're hiring clinicians, technicians, and operations staff who share our values."
        breadcrumbs={[{ label: "Careers" }]}
      />
      <PageBody>
        <div className="space-y-3">
          {jobOpenings.map((j) => (
            <Link key={j.slug} to="/careers/$slug" params={{ slug: j.slug }} className="bg-card border border-border rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:border-primary/40 transition-all">
              <div>
                <div className="font-bold">{j.title}</div>
                <div className="text-xs opacity-60 mt-1 flex flex-wrap gap-3">
                  <span className="flex items-center gap-1"><Briefcase className="size-3" /> {j.department}</span>
                  <span className="flex items-center gap-1"><MapPin className="size-3" /> {j.location}</span>
                  <span>{j.type}</span>
                </div>
              </div>
              <span className="text-xs font-bold text-primary self-start sm:self-auto">Apply →</span>
            </Link>
          ))}
        </div>
      </PageBody>
    </SiteShell>
  );
}
