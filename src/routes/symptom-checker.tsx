import { createFileRoute } from "@tanstack/react-router";
import { SiteShell } from "@/components/layout/SiteShell";
import { PageHero, PageBody } from "@/components/layout/PageShell";
import { useState } from "react";

export const Route = createFileRoute("/symptom-checker")({
  head: () => ({
    meta: [
      { title: "Symptom Checker — LuminaHealth" },
      { name: "description", content: "Rule-based symptom checker. Get a suggested specialist based on your symptoms." },
    ],
  }),
  component: SymptomChecker,
});

const SYMPTOMS: Record<string, string> = {
  "chest pain": "Cardiology",
  "shortness of breath": "Pulmonology",
  "headache": "Neurology",
  "back pain": "Orthopedics",
  "stomach pain": "Gastroenterology",
  "skin rash": "Dermatology",
  "fever": "General Medicine",
  "joint pain": "Rheumatology",
  "blurred vision": "Ophthalmology",
  "ear pain": "ENT",
};

function SymptomChecker() {
  const [picked, setPicked] = useState<string[]>([]);
  const suggestions = Array.from(new Set(picked.map((s) => SYMPTOMS[s]).filter(Boolean)));

  function toggle(s: string) {
    setPicked((cur) => cur.includes(s) ? cur.filter((x) => x !== s) : [...cur, s]);
  }

  return (
    <SiteShell>
      <PageHero
        eyebrow="Health Tool"
        title="Symptom checker"
        description="Select your symptoms below — we'll suggest a department. This is not a diagnosis."
        breadcrumbs={[{ label: "Symptom Checker" }]}
      />
      <PageBody>
        <div className="max-w-2xl mx-auto">
          <div className="bg-card border border-border rounded-3xl p-6">
            <h2 className="font-bold mb-3">Select symptoms</h2>
            <div className="flex flex-wrap gap-2">
              {Object.keys(SYMPTOMS).map((s) => (
                <button
                  key={s}
                  onClick={() => toggle(s)}
                  className={`px-3 py-1.5 rounded-full text-sm font-medium border transition ${picked.includes(s) ? "bg-primary text-white border-primary" : "bg-background border-border hover:border-primary/40"}`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
          {suggestions.length > 0 && (
            <div className="mt-6 bg-gradient-to-br from-primary to-primary-dark text-white rounded-3xl p-6">
              <div className="text-xs uppercase tracking-widest opacity-80 mb-2">Suggested specialist</div>
              <div className="text-2xl font-display font-bold">{suggestions.join(", ")}</div>
              <p className="mt-3 text-sm opacity-90">Please consult a specialist for a proper diagnosis. This tool is not a substitute for medical advice.</p>
              <a href="/appointment" className="mt-4 inline-block bg-white text-primary-dark px-5 py-2 rounded-full text-sm font-bold">Book an appointment</a>
            </div>
          )}
        </div>
      </PageBody>
    </SiteShell>
  );
}
