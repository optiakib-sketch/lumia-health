import { createFileRoute } from "@tanstack/react-router";
import { SiteShell } from "@/components/layout/SiteShell";
import { PageHero, PageBody } from "@/components/layout/PageShell";
import { useMemo, useState } from "react";

export const Route = createFileRoute("/health-tools/bmi")({
  head: () => ({
    meta: [
      { title: "BMI Calculator — LuminaHealth" },
      { name: "description", content: "Free body mass index (BMI) calculator. Find your healthy weight range." },
    ],
  }),
  component: BMI,
});

function BMI() {
  const [height, setHeight] = useState("170");
  const [weight, setWeight] = useState("65");
  const bmi = useMemo(() => {
    const h = Number(height) / 100;
    const w = Number(weight);
    if (!h || !w) return 0;
    return w / (h * h);
  }, [height, weight]);
  const category = bmi < 18.5 ? { l: "Underweight", c: "text-info" }
    : bmi < 25 ? { l: "Healthy", c: "text-success" }
    : bmi < 30 ? { l: "Overweight", c: "text-warning" }
    : { l: "Obese", c: "text-emergency" };

  return (
    <SiteShell>
      <PageHero
        eyebrow="Health Tool"
        title="BMI Calculator"
        description="Body Mass Index is a screening tool to indicate whether a person is underweight, healthy, overweight, or obese."
        breadcrumbs={[{ label: "Health Tools", to: "/health-tools" }, { label: "BMI" }]}
      />
      <PageBody>
        <div className="max-w-xl mx-auto bg-card border border-border rounded-3xl p-8">
          <div className="space-y-5">
            <div>
              <label className="text-sm font-bold">Height (cm)</label>
              <input type="number" value={height} onChange={(e) => setHeight(e.target.value)} className="w-full mt-1 px-4 py-3 rounded-xl bg-background border border-border focus:outline-none focus:border-primary" />
            </div>
            <div>
              <label className="text-sm font-bold">Weight (kg)</label>
              <input type="number" value={weight} onChange={(e) => setWeight(e.target.value)} className="w-full mt-1 px-4 py-3 rounded-xl bg-background border border-border focus:outline-none focus:border-primary" />
            </div>
          </div>
          <div className="mt-8 text-center p-6 bg-accent/30 rounded-2xl">
            <div className="text-5xl font-display font-bold text-primary">{bmi ? bmi.toFixed(1) : "—"}</div>
            <div className={`mt-2 text-sm font-bold uppercase tracking-widest ${category.c}`}>{category.l}</div>
          </div>
          <div className="mt-6 text-xs opacity-60 space-y-1">
            <div>• Below 18.5 — Underweight</div>
            <div>• 18.5 to 24.9 — Healthy</div>
            <div>• 25 to 29.9 — Overweight</div>
            <div>• 30 and above — Obese</div>
          </div>
        </div>
      </PageBody>
    </SiteShell>
  );
}
