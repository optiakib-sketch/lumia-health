import { createFileRoute } from "@tanstack/react-router";
import { SiteShell } from "@/components/layout/SiteShell";
import { PageHero, PageBody } from "@/components/layout/PageShell";
import { faqs } from "@/lib/data/hospital";
import { useState } from "react";
import { ChevronDown } from "lucide-react";

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: "FAQ — LuminaHealth" },
      { name: "description", content: "Frequently asked questions about appointments, insurance, telemedicine and patient services." },
    ],
  }),
  component: FAQ,
});

function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <SiteShell>
      <PageHero eyebrow="Help center" title="Frequently asked questions" breadcrumbs={[{ label: "FAQ" }]} />
      <PageBody>
        <div className="max-w-3xl mx-auto space-y-3">
          {faqs.map((f, i) => (
            <div key={i} className="bg-card border border-border rounded-2xl overflow-hidden">
              <button onClick={() => setOpen(open === i ? null : i)} className="w-full p-5 flex items-center justify-between text-left">
                <span className="font-bold">{f.q}</span>
                <ChevronDown className={`size-5 transition-transform ${open === i ? "rotate-180" : ""}`} />
              </button>
              {open === i && <div className="px-5 pb-5 text-sm opacity-80 leading-relaxed">{f.a}</div>}
            </div>
          ))}
        </div>
      </PageBody>
    </SiteShell>
  );
}
