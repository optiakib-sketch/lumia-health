import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteShell } from "@/components/layout/SiteShell";
import { PageBody } from "@/components/layout/PageShell";
import { Phone, Ambulance, MapPin, AlertTriangle, HeartPulse, Brain, Flame, Baby, FlaskConical } from "lucide-react";

export const Route = createFileRoute("/emergency")({
  head: () => ({
    meta: [
      { title: "Emergency — LuminaHealth" },
      { name: "description", content: "24/7 emergency department. Trauma, cardiac, stroke, pediatric, burn and poison units." },
    ],
  }),
  component: Emergency,
});

function Emergency() {
  return (
    <SiteShell>
      <section className="bg-emergency text-white">
        <div className="mx-auto max-w-7xl px-4 py-12 lg:py-16">
          <div className="flex items-center gap-3 mb-4">
            <span className="grid size-10 place-items-center rounded-full bg-white text-emergency animate-emergency-blink">
              <AlertTriangle className="size-5" />
            </span>
            <span className="text-xs font-bold uppercase tracking-widest opacity-90">24/7 Emergency Care</span>
          </div>
          <h1 className="font-display text-4xl lg:text-6xl font-bold leading-tight">In an emergency, call us first.</h1>
          <p className="mt-4 max-w-xl opacity-90">Our ER is open 24/7 with trauma surgeons, cardiologists, and neurologists on standby. Don't wait.</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href="tel:10678" className="bg-white text-emergency px-6 py-4 rounded-full font-bold text-lg inline-flex items-center gap-2">
              <Phone className="size-5" /> 10678
            </a>
            <a href="tel:999" className="bg-white/10 hover:bg-white/20 text-white px-6 py-4 rounded-full font-bold inline-flex items-center gap-2">
              <Phone className="size-5" /> 999 (National)
            </a>
            <Link to="/ambulance" className="bg-white/10 hover:bg-white/20 text-white px-6 py-4 rounded-full font-bold inline-flex items-center gap-2">
              <Ambulance className="size-5" /> Request Ambulance
            </Link>
          </div>
        </div>
      </section>
      <PageBody>
        <h2 className="font-display text-2xl font-bold mb-6">Emergency departments</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            { i: AlertTriangle, t: "Trauma & Accident", d: "24/7 trauma surgeons on standby" },
            { i: HeartPulse, t: "Cardiac Emergency", d: "Cath lab activated in under 30 min" },
            { i: Brain, t: "Stroke Unit", d: "Time-critical thrombolysis available" },
            { i: Baby, t: "Pediatric Emergency", d: "Dedicated children's ER" },
            { i: Flame, t: "Burn Unit", d: "Specialized burn ICU" },
            { i: FlaskConical, t: "Poison Control", d: "Toxicology consult 24/7" },
          ].map((d) => (
            <div key={d.t} className="bg-card border border-border rounded-2xl p-5">
              <d.i className="size-6 text-emergency mb-3" />
              <div className="font-bold">{d.t}</div>
              <div className="text-sm opacity-60 mt-1">{d.d}</div>
            </div>
          ))}
        </div>
        <div className="mt-10 bg-card border border-border rounded-2xl p-6">
          <h3 className="font-display text-xl font-bold mb-3 flex items-center gap-2"><MapPin className="size-5 text-primary" /> Find the nearest hospital</h3>
          <p className="text-sm opacity-70">Main ER: Banani, Road 11, Dhaka. Open 24/7. Free valet parking for emergency arrivals.</p>
        </div>
      </PageBody>
    </SiteShell>
  );
}
