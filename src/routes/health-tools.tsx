import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteShell } from "@/components/layout/SiteShell";
import { PageHero, PageBody } from "@/components/layout/PageShell";
import { Calculator, Heart, Activity, Droplets, Baby, Scale } from "lucide-react";

export const Route = createFileRoute("/health-tools")({
  head: () => ({
    meta: [
      { title: "Health Tools — LuminaHealth" },
      { name: "description", content: "Free health calculators: BMI, calorie, heart rate, water intake, due date, ovulation and more." },
    ],
  }),
  component: Tools,
});

function Tools() {
  const tools = [
    { to: "/health-tools/bmi", i: Calculator, t: "BMI Calculator", d: "Calculate your body mass index" },
    { to: "/health-tools", i: Activity, t: "Calorie Calculator", d: "Daily caloric needs" },
    { to: "/health-tools", i: Heart, t: "Heart Rate Zones", d: "Target zones by age" },
    { to: "/health-tools", i: Droplets, t: "Water Intake", d: "Daily hydration goal" },
    { to: "/health-tools", i: Scale, t: "Ideal Weight", d: "Based on height & frame" },
    { to: "/health-tools", i: Baby, t: "Pregnancy Due Date", d: "Estimate your due date" },
    { to: "/health-tools", i: Baby, t: "Ovulation Calc", d: "Track your cycle" },
    { to: "/health-tools", i: Calculator, t: "Medication Dose", d: "Pediatric dosage by weight" },
    { to: "/symptom-checker", i: Activity, t: "Symptom Checker", d: "AI-assisted triage" },
  ];
  return (
    <SiteShell>
      <PageHero
        eyebrow="Free Tools"
        title="Health calculators & checkers"
        breadcrumbs={[{ label: "Health Tools" }]}
      />
      <PageBody>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {tools.map((t) => (
            <Link key={t.t} to={t.to} className="bg-card border border-border rounded-2xl p-5 hover:border-primary/40 transition-all">
              <t.i className="size-6 text-primary mb-3" />
              <div className="font-bold">{t.t}</div>
              <div className="text-sm opacity-60 mt-1">{t.d}</div>
            </Link>
          ))}
        </div>
      </PageBody>
    </SiteShell>
  );
}
