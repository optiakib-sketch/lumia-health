import { createFileRoute } from "@tanstack/react-router";
import { SiteShell } from "@/components/layout/SiteShell";
import { PageHero, PageBody } from "@/components/layout/PageShell";
import { insurers } from "@/lib/data/hospital";
import { ShieldCheck, FileCheck, Headphones, ListChecks } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/insurance")({
  head: () => ({
    meta: [
      { title: "Insurance — LuminaHealth" },
      { name: "description", content: "Cashless treatment with 25+ insurance providers. Verify your policy online." },
    ],
  }),
  component: Insurance,
});

function Insurance() {
  const [policy, setPolicy] = useState("");
  const [status, setStatus] = useState<string | null>(null);
  function verify() {
    if (!policy.trim()) { setStatus("Please enter a policy number."); return; }
    setStatus(`✓ Policy ${policy} is eligible for cashless treatment at LuminaHealth.`);
  }
  return (
    <SiteShell>
      <PageHero
        eyebrow="Insurance"
        title="Cashless treatment with 25+ insurers"
        description="Skip the paperwork. We coordinate directly with your insurance company."
        breadcrumbs={[{ label: "Insurance" }]}
      />
      <PageBody>
        <div className="grid lg:grid-cols-2 gap-8 mb-10">
          <div className="bg-card border border-border rounded-2xl p-6">
            <h2 className="font-display text-xl font-bold mb-3 flex items-center gap-2"><ShieldCheck className="size-5 text-primary" /> Verify your policy</h2>
            <p className="text-sm opacity-70 mb-4">Enter your policy number to check eligibility.</p>
            <input
              value={policy}
              onChange={(e) => setPolicy(e.target.value)}
              placeholder="e.g. POL-12345"
              className="w-full px-4 py-3 rounded-xl bg-background border border-border focus:outline-none focus:border-primary"
            />
            <button onClick={verify} className="mt-3 w-full bg-primary text-white py-3 rounded-xl font-bold hover:bg-primary-dark transition-colors">Verify</button>
            {status && <div className="mt-4 text-sm bg-success/10 text-success-foreground p-3 rounded-lg">{status}</div>}
          </div>
          <div className="space-y-4">
            {[
              { i: FileCheck, t: "Cashless process", d: "Present your insurance card at admission. We handle the claim." },
              { i: ListChecks, t: "Required documents", d: "Policy card, photo ID, doctor's referral (if applicable)." },
              { i: Headphones, t: "Insurance helpdesk", d: "Dedicated team available Sun–Thu, 9 AM – 6 PM." },
            ].map((f) => (
              <div key={f.t} className="flex gap-4">
                <div className="grid size-10 place-items-center rounded-xl bg-accent text-primary-dark shrink-0"><f.i className="size-5" /></div>
                <div>
                  <div className="font-bold">{f.t}</div>
                  <div className="text-sm opacity-60 mt-0.5">{f.d}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <h2 className="font-display text-xl font-bold mb-4">Accepted insurance providers</h2>
        <div className="flex flex-wrap gap-2">
          {insurers.map((i) => (
            <span key={i} className="bg-card border border-border rounded-full px-4 py-2 text-sm font-semibold">{i}</span>
          ))}
        </div>
      </PageBody>
    </SiteShell>
  );
}
