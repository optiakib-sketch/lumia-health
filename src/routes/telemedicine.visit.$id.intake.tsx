import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { SiteShell } from "@/components/layout/SiteShell";
import { PageHero, PageBody } from "@/components/layout/PageShell";
import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { saveIntake } from "@/lib/telemedicine.functions";

export const Route = createFileRoute("/telemedicine/visit/$id/intake")({
  head: () => ({ meta: [{ title: "Pre-visit Questionnaire — LuminaHealth" }] }),
  component: Intake,
});

const SYMPTOMS = ["Fever", "Cough", "Headache", "Body ache", "Sore throat", "Shortness of breath", "Chest pain", "Nausea", "Dizziness", "Skin rash", "Abdominal pain", "Fatigue"];

function Intake() {
  const { id } = Route.useParams();
  const navigate = useNavigate();
  const save = useServerFn(saveIntake);
  const [symptoms, setSymptoms] = useState<string[]>([]);
  const [form, setForm] = useState({ duration: "", severity: 5, allergies: "", currentMeds: "", notes: "" });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function toggle(s: string) {
    setSymptoms((arr) => (arr.includes(s) ? arr.filter((x) => x !== s) : [...arr, s]));
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      await save({ data: { id, symptoms, ...form } });
      navigate({ to: "/telemedicine/visit/$id/room", params: { id } });
    } catch (err: any) {
      setError(err?.message || "Could not save");
    } finally {
      setBusy(false);
    }
  }

  return (
    <SiteShell>
      <PageHero
        eyebrow="Pre-visit intake"
        title="Tell your doctor what's going on"
        description="Takes about 2 minutes. Your doctor reviews this before joining the call."
        breadcrumbs={[{ label: "Telemedicine", to: "/telemedicine" }, { label: "Intake" }]}
      />
      <PageBody>
        <form onSubmit={submit} className="max-w-3xl space-y-6">
          <div className="bg-card border border-border rounded-2xl p-6">
            <h2 className="font-bold mb-3">What symptoms are you experiencing?</h2>
            <div className="flex flex-wrap gap-2">
              {SYMPTOMS.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => toggle(s)}
                  className={`text-xs font-bold px-3 py-1.5 rounded-full ${
                    symptoms.includes(s) ? "bg-primary text-white" : "bg-accent text-primary-dark"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-card border border-border rounded-2xl p-6 space-y-4">
            <div>
              <label className="text-xs font-bold uppercase opacity-60">How long has this been going on?</label>
              <input
                required
                value={form.duration}
                onChange={(e) => setForm({ ...form, duration: e.target.value })}
                className="mt-1 w-full bg-background border border-border rounded-xl px-3 py-2 text-sm"
                placeholder="e.g. 3 days"
              />
            </div>
            <div>
              <label className="text-xs font-bold uppercase opacity-60">Severity (1 = mild, 10 = severe): {form.severity}</label>
              <input
                type="range"
                min={1}
                max={10}
                value={form.severity}
                onChange={(e) => setForm({ ...form, severity: Number(e.target.value) })}
                className="mt-2 w-full"
              />
            </div>
            <div>
              <label className="text-xs font-bold uppercase opacity-60">Allergies (drug, food, environmental)</label>
              <input
                value={form.allergies}
                onChange={(e) => setForm({ ...form, allergies: e.target.value })}
                className="mt-1 w-full bg-background border border-border rounded-xl px-3 py-2 text-sm"
                placeholder="None, or list…"
              />
            </div>
            <div>
              <label className="text-xs font-bold uppercase opacity-60">Current medications</label>
              <input
                value={form.currentMeds}
                onChange={(e) => setForm({ ...form, currentMeds: e.target.value })}
                className="mt-1 w-full bg-background border border-border rounded-xl px-3 py-2 text-sm"
                placeholder="e.g. Metformin 500mg daily"
              />
            </div>
            <div>
              <label className="text-xs font-bold uppercase opacity-60">Anything else the doctor should know?</label>
              <textarea
                rows={3}
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
                className="mt-1 w-full bg-background border border-border rounded-xl px-3 py-2 text-sm"
              />
            </div>
            {error && <div className="text-emergency text-sm">{error}</div>}
          </div>

          <div className="flex gap-3">
            <button disabled={busy} className="bg-primary text-white font-bold px-6 py-3 rounded-xl disabled:opacity-50">
              {busy ? "Saving…" : "Save & continue to video room"}
            </button>
            <Link to="/telemedicine" className="px-6 py-3 rounded-xl bg-accent text-primary-dark font-bold">Cancel</Link>
          </div>
        </form>
      </PageBody>
    </SiteShell>
  );
}
