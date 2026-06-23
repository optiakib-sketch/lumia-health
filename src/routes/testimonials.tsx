import { createFileRoute } from "@tanstack/react-router";
import { SiteShell } from "@/components/layout/SiteShell";
import { PageHero, PageBody } from "@/components/layout/PageShell";
import { testimonials } from "@/lib/data/hospital";
import { Star } from "lucide-react";

export const Route = createFileRoute("/testimonials")({
  head: () => ({
    meta: [
      { title: "Patient Stories — LuminaHealth" },
      { name: "description", content: "Real stories from patients who trusted us with their care." },
    ],
  }),
  component: Testimonials,
});

function Testimonials() {
  const all = [...testimonials, ...testimonials];
  return (
    <SiteShell>
      <PageHero
        eyebrow="Patient Stories"
        title="Trusted by thousands"
        description="Average rating 4.9/5 across 12,000+ verified patient reviews."
        breadcrumbs={[{ label: "Testimonials" }]}
      />
      <PageBody>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {all.map((tm, i) => (
            <div key={i} className="bg-card border border-border rounded-2xl p-6">
              <div className="flex gap-0.5 mb-3">
                {Array.from({ length: tm.rating }).map((_, j) => <Star key={j} className="size-4 fill-warning text-warning" />)}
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
      </PageBody>
    </SiteShell>
  );
}
