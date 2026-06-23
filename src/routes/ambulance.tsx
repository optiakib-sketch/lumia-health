import { createFileRoute } from "@tanstack/react-router";
import { SiteShell } from "@/components/layout/SiteShell";
import { PageHero, PageBody } from "@/components/layout/PageShell";
import { Ambulance as AmbIcon, MapPin, Phone, Clock } from "lucide-react";

export const Route = createFileRoute("/ambulance")({
  head: () => ({
    meta: [
      { title: "Ambulance — LuminaHealth" },
      { name: "description", content: "One-tap ambulance dispatch with GPS-based nearest unit detection. Basic, ICU and neonatal options." },
    ],
  }),
  component: Amb,
});

function Amb() {
  return (
    <SiteShell>
      <PageHero
        eyebrow="24/7 Service"
        title="Request an ambulance in one tap"
        description="GPS-based dispatch finds the nearest unit. Live driver location and ETA on your phone."
        breadcrumbs={[{ label: "Ambulance" }]}
      />
      <PageBody>
        <div className="grid lg:grid-cols-2 gap-8">
          <div className="bg-emergency text-white rounded-3xl p-8 lg:p-10">
            <AmbIcon className="size-12 mb-4" />
            <h2 className="text-3xl font-display font-bold">Request now</h2>
            <p className="opacity-90 mt-2">Tap the button or call 10678. A unit will be dispatched immediately.</p>
            <a href="tel:10678" className="mt-6 inline-flex items-center gap-2 bg-white text-emergency px-6 py-3 rounded-full font-bold">
              <Phone className="size-5" /> Call 10678
            </a>
            <div className="mt-6 pt-6 border-t border-white/20 grid grid-cols-3 gap-3 text-sm">
              <div><div className="font-bold">8 min</div><div className="opacity-70 text-xs">Avg ETA Dhaka</div></div>
              <div><div className="font-bold">32</div><div className="opacity-70 text-xs">Active units</div></div>
              <div><div className="font-bold">3</div><div className="opacity-70 text-xs">Ambulance types</div></div>
            </div>
          </div>
          <div className="space-y-4">
            <h3 className="font-display text-xl font-bold">Ambulance types</h3>
            {[
              { t: "Basic", d: "Trained EMT, oxygen, first aid kit. For non-critical transport." },
              { t: "ICU", d: "Critical care nurse, ventilator, cardiac monitor, defibrillator." },
              { t: "Neonatal", d: "Specialized for newborn transport — incubator, oxygen, NICU nurse." },
            ].map((a) => (
              <div key={a.t} className="bg-card border border-border rounded-2xl p-5">
                <div className="font-bold">{a.t}</div>
                <div className="text-sm opacity-70 mt-1">{a.d}</div>
              </div>
            ))}
            <div className="bg-accent/40 rounded-2xl p-5 flex items-center gap-3">
              <MapPin className="size-5 text-primary shrink-0" />
              <div className="text-sm">Live GPS tracking once dispatched. ETA updated every 30 seconds.</div>
            </div>
            <div className="bg-accent/40 rounded-2xl p-5 flex items-center gap-3">
              <Clock className="size-5 text-primary shrink-0" />
              <div className="text-sm">Round-the-clock availability across Dhaka, Chittagong, and Sylhet.</div>
            </div>
          </div>
        </div>
      </PageBody>
    </SiteShell>
  );
}
