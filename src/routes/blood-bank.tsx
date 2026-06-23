import { createFileRoute } from "@tanstack/react-router";
import { SiteShell } from "@/components/layout/SiteShell";
import { PageHero, PageBody } from "@/components/layout/PageShell";
import { bloodInventory } from "@/lib/data/hospital";
import { Droplets, HeartHandshake, Calendar } from "lucide-react";

export const Route = createFileRoute("/blood-bank")({
  head: () => ({
    meta: [
      { title: "Blood Bank — LuminaHealth" },
      { name: "description", content: "Live blood stock, donor registration, and emergency requests." },
    ],
  }),
  component: BloodBank,
});

function BloodBank() {
  return (
    <SiteShell>
      <PageHero
        eyebrow="Save a life"
        title="Blood Bank"
        description="Live inventory updated every hour. Register as a donor or request urgent blood units."
        breadcrumbs={[{ label: "Blood Bank" }]}
      />
      <PageBody>
        <div className="bg-card border border-border rounded-3xl p-6 mb-10">
          <h2 className="font-display text-xl font-bold mb-5 flex items-center gap-2"><Droplets className="size-5 text-emergency" /> Current stock</h2>
          <div className="grid grid-cols-4 lg:grid-cols-8 gap-3">
            {bloodInventory.map((b) => (
              <div key={b.group} className={`rounded-2xl p-4 text-center ${b.status === "critical" ? "bg-emergency text-white" : b.status === "low" ? "bg-warning/20 text-warning" : "bg-success/15 text-success"}`}>
                <div className="text-2xl font-display font-bold">{b.group}</div>
                <div className="text-xs font-bold mt-1">{b.units} units</div>
                <div className="text-[10px] uppercase opacity-80 mt-0.5">{b.status}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          <div className="bg-card border border-border rounded-2xl p-6">
            <HeartHandshake className="size-6 text-primary mb-3" />
            <h3 className="font-display text-xl font-bold">Become a donor</h3>
            <p className="text-sm opacity-70 mt-2">Healthy adults 18–60 can donate every 3 months. Sign up to be notified during emergencies.</p>
            <form className="mt-4 space-y-3">
              <input placeholder="Full name" className="w-full px-4 py-2.5 rounded-lg bg-background border border-border focus:outline-none focus:border-primary text-sm" />
              <input placeholder="Phone number" className="w-full px-4 py-2.5 rounded-lg bg-background border border-border focus:outline-none focus:border-primary text-sm" />
              <select className="w-full px-4 py-2.5 rounded-lg bg-background border border-border focus:outline-none focus:border-primary text-sm">
                <option>Select blood group</option>
                {bloodInventory.map((b) => <option key={b.group}>{b.group}</option>)}
              </select>
              <button type="button" className="w-full bg-primary text-white py-2.5 rounded-lg font-bold hover:bg-primary-dark transition-colors text-sm">Register as donor</button>
            </form>
          </div>
          <div className="bg-emergency/10 border border-emergency/30 rounded-2xl p-6">
            <Calendar className="size-6 text-emergency mb-3" />
            <h3 className="font-display text-xl font-bold">Urgent blood request</h3>
            <p className="text-sm opacity-70 mt-2">For emergency requests, call our blood bank desk directly. We'll match donors within 30 minutes.</p>
            <a href="tel:10678" className="mt-4 inline-block bg-emergency text-white px-5 py-2.5 rounded-lg font-bold text-sm">Call Blood Bank: 10678</a>
            <div className="mt-5 text-xs opacity-70">Next donation camp: <strong>July 12, 2026</strong> — register at front desk.</div>
          </div>
        </div>
      </PageBody>
    </SiteShell>
  );
}
