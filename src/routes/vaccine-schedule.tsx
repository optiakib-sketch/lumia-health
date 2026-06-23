import { createFileRoute } from "@tanstack/react-router";
import { SiteShell } from "@/components/layout/SiteShell";
import { PageHero, PageBody } from "@/components/layout/PageShell";
import { ShieldHalf, Bell, Download } from "lucide-react";

export const Route = createFileRoute("/vaccine-schedule")({
  head: () => ({
    meta: [
      { title: "Vaccine Schedule — LuminaHealth" },
      { name: "description", content: "Complete immunization schedule for children and adults. COVID, flu, and travel vaccines." },
    ],
  }),
  component: Vaccines,
});

function Vaccines() {
  const child = [
    { age: "At birth", vaccines: ["BCG", "OPV-0", "Hep-B"] },
    { age: "6 weeks", vaccines: ["DPT-1", "OPV-1", "Hep-B 2", "Hib 1", "PCV 1", "Rotavirus 1"] },
    { age: "10 weeks", vaccines: ["DPT-2", "OPV-2", "Hib 2", "PCV 2", "Rotavirus 2"] },
    { age: "14 weeks", vaccines: ["DPT-3", "OPV-3", "Hib 3", "PCV 3", "Rotavirus 3", "IPV"] },
    { age: "9 months", vaccines: ["MR-1 (Measles & Rubella)"] },
    { age: "15 months", vaccines: ["MR-2", "Varicella"] },
    { age: "18 months", vaccines: ["DPT booster", "OPV booster"] },
    { age: "5 years", vaccines: ["DPT booster", "OPV booster"] },
  ];
  return (
    <SiteShell>
      <PageHero
        eyebrow="Immunization"
        title="Vaccine schedule"
        description="Age-appropriate immunization for every life stage. Get reminders via SMS and email."
        breadcrumbs={[{ label: "Vaccine Schedule" }]}
      />
      <PageBody>
        <div className="grid lg:grid-cols-3 gap-4 mb-10">
          {[
            { i: ShieldHalf, t: "Childhood EPI", d: "Full government EPI schedule + additional vaccines." },
            { i: Bell, t: "Reminders", d: "Free SMS & email alerts before each dose is due." },
            { i: Download, t: "Vaccine certificate", d: "Download official certificate for school / travel." },
          ].map((f) => (
            <div key={f.t} className="bg-card border border-border rounded-2xl p-5">
              <f.i className="size-5 text-primary mb-2" />
              <div className="font-bold text-sm">{f.t}</div>
              <div className="text-xs opacity-60 mt-1">{f.d}</div>
            </div>
          ))}
        </div>

        <h2 className="font-display text-xl font-bold mb-4">Childhood immunization chart</h2>
        <div className="bg-card border border-border rounded-2xl overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-accent/40 text-xs uppercase tracking-wider">
              <tr><th className="text-left p-3">Age</th><th className="text-left p-3">Vaccines</th></tr>
            </thead>
            <tbody>
              {child.map((r) => (
                <tr key={r.age} className="border-t border-border">
                  <td className="p-3 font-bold">{r.age}</td>
                  <td className="p-3 opacity-80">{r.vaccines.join(", ")}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-8 bg-gradient-to-br from-primary to-primary-dark text-white rounded-2xl p-8 text-center">
          <h3 className="text-xl font-display font-bold">Get a reminder before the next dose</h3>
          <p className="opacity-90 mt-1 text-sm">Sign up free — we'll text you 7 days before each vaccine is due.</p>
          <button className="mt-4 bg-white text-primary-dark px-6 py-2.5 rounded-full font-bold text-sm">Set up reminders</button>
        </div>
      </PageBody>
    </SiteShell>
  );
}
