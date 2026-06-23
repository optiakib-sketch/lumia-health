import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteShell } from "@/components/layout/SiteShell";
import { PageHero, PageBody } from "@/components/layout/PageShell";
import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { getVisit, savePrescription } from "@/lib/telemedicine.functions";
import { useState } from "react";
import { Printer, Plus, Trash2 } from "lucide-react";

export const Route = createFileRoute("/telemedicine/visit/$id/summary")({
  head: () => ({ meta: [{ title: "Visit Summary — LuminaHealth" }] }),
  component: Summary,
});

type Med = { name: string; dosage: string; frequency: string; duration: string };

function Summary() {
  const { id } = Route.useParams();
  const fn = useServerFn(getVisit);
  const save = useServerFn(savePrescription);
  const { data: visit, isLoading, refetch } = useQuery({ queryKey: ["visit", id], queryFn: () => fn({ data: { id } }) });

  const [edit, setEdit] = useState(false);
  const [meds, setMeds] = useState<Med[]>([{ name: "", dosage: "", frequency: "", duration: "" }]);
  const [diag, setDiag] = useState("");
  const [advice, setAdvice] = useState("");
  const [follow, setFollow] = useState("");
  const [busy, setBusy] = useState(false);

  if (isLoading) return <SiteShell><PageBody><div className="opacity-60">Loading…</div></PageBody></SiteShell>;
  if (!visit) return <SiteShell><PageBody><div>Not found.</div></PageBody></SiteShell>;

  const rx = (visit.prescription as any) || null;
  const q = (visit.questionnaire as any) || null;

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    try {
      await save({ data: { id, diagnosis: diag, medications: meds.filter(m => m.name), advice: advice || undefined, followUp: follow || undefined } });
      setEdit(false);
      refetch();
    } finally { setBusy(false); }
  }

  return (
    <SiteShell>
      <PageHero
        eyebrow="Video Visit"
        title="Visit summary"
        description={new Date(visit.scheduled_at).toLocaleString()}
        breadcrumbs={[{ label: "Telemedicine", to: "/telemedicine" }, { label: "Summary" }]}
      />
      <PageBody>
        <div className="max-w-3xl space-y-5">
          {q && (
            <div className="bg-card border border-border rounded-2xl p-6">
              <h2 className="font-display font-bold mb-3">Pre-visit intake</h2>
              <div className="text-sm space-y-1">
                <div><b>Symptoms:</b> {(q.symptoms || []).join(", ") || "—"}</div>
                <div><b>Duration:</b> {q.duration}</div>
                <div><b>Severity:</b> {q.severity}/10</div>
                {q.allergies && <div><b>Allergies:</b> {q.allergies}</div>}
                {q.currentMeds && <div><b>Current meds:</b> {q.currentMeds}</div>}
                {q.notes && <div><b>Notes:</b> {q.notes}</div>}
              </div>
            </div>
          )}

          {rx && !edit ? (
            <div className="bg-card border border-border rounded-2xl p-6 print:border-0">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-display font-bold">Prescription</h2>
                <button onClick={() => window.print()} className="text-xs bg-accent text-primary-dark font-bold px-3 py-1.5 rounded-full inline-flex items-center gap-1">
                  <Printer className="size-3" /> Print / Save PDF
                </button>
              </div>
              <div className="text-sm"><b>Diagnosis:</b> {rx.diagnosis}</div>
              <table className="w-full mt-4 text-sm">
                <thead><tr className="text-left opacity-60 text-xs uppercase border-b border-border">
                  <th className="py-2">Medication</th><th>Dosage</th><th>Frequency</th><th>Duration</th>
                </tr></thead>
                <tbody>
                  {(rx.medications || []).map((m: Med, i: number) => (
                    <tr key={i} className="border-b border-border/50"><td className="py-2 font-bold">{m.name}</td><td>{m.dosage}</td><td>{m.frequency}</td><td>{m.duration}</td></tr>
                  ))}
                </tbody>
              </table>
              {rx.advice && <div className="mt-4 text-sm"><b>Advice:</b> {rx.advice}</div>}
              {rx.followUp && <div className="mt-2 text-sm"><b>Follow-up:</b> {rx.followUp}</div>}
              <div className="text-[10px] opacity-50 mt-6 print:mt-12">Signed digitally by your LuminaHealth physician.</div>
            </div>
          ) : (
            <form onSubmit={submit} className="bg-card border border-border rounded-2xl p-6 space-y-4">
              <h2 className="font-display font-bold">{rx ? "Edit prescription" : "Add prescription (doctor)"}</h2>
              <div>
                <label className="text-xs font-bold uppercase opacity-60">Diagnosis</label>
                <input required value={diag} onChange={(e) => setDiag(e.target.value)} className="mt-1 w-full bg-background border border-border rounded-xl px-3 py-2 text-sm" />
              </div>
              <div>
                <label className="text-xs font-bold uppercase opacity-60">Medications</label>
                <div className="space-y-2 mt-1">
                  {meds.map((m, i) => (
                    <div key={i} className="grid grid-cols-1 sm:grid-cols-[2fr_1fr_1fr_1fr_auto] gap-2">
                      <input placeholder="Name" value={m.name} onChange={(e) => setMeds(arr => arr.map((x, j) => j === i ? { ...x, name: e.target.value } : x))} className="bg-background border border-border rounded-xl px-3 py-2 text-sm" />
                      <input placeholder="Dosage" value={m.dosage} onChange={(e) => setMeds(arr => arr.map((x, j) => j === i ? { ...x, dosage: e.target.value } : x))} className="bg-background border border-border rounded-xl px-3 py-2 text-sm" />
                      <input placeholder="Frequency" value={m.frequency} onChange={(e) => setMeds(arr => arr.map((x, j) => j === i ? { ...x, frequency: e.target.value } : x))} className="bg-background border border-border rounded-xl px-3 py-2 text-sm" />
                      <input placeholder="Duration" value={m.duration} onChange={(e) => setMeds(arr => arr.map((x, j) => j === i ? { ...x, duration: e.target.value } : x))} className="bg-background border border-border rounded-xl px-3 py-2 text-sm" />
                      <button type="button" onClick={() => setMeds(arr => arr.filter((_, j) => j !== i))} className="size-9 grid place-items-center rounded-full bg-emergency/10 text-emergency"><Trash2 className="size-3" /></button>
                    </div>
                  ))}
                  <button type="button" onClick={() => setMeds(arr => [...arr, { name: "", dosage: "", frequency: "", duration: "" }])} className="text-xs bg-accent text-primary-dark font-bold px-3 py-1.5 rounded-full inline-flex items-center gap-1"><Plus className="size-3" /> Add medication</button>
                </div>
              </div>
              <div>
                <label className="text-xs font-bold uppercase opacity-60">Advice</label>
                <textarea rows={2} value={advice} onChange={(e) => setAdvice(e.target.value)} className="mt-1 w-full bg-background border border-border rounded-xl px-3 py-2 text-sm" />
              </div>
              <div>
                <label className="text-xs font-bold uppercase opacity-60">Follow-up</label>
                <input value={follow} onChange={(e) => setFollow(e.target.value)} className="mt-1 w-full bg-background border border-border rounded-xl px-3 py-2 text-sm" placeholder="e.g. In 2 weeks if symptoms persist" />
              </div>
              <button disabled={busy} className="bg-primary text-white font-bold px-6 py-2.5 rounded-xl disabled:opacity-50">{busy ? "Saving…" : "Save prescription"}</button>
            </form>
          )}

          {rx && !edit && (
            <button onClick={() => { setEdit(true); setDiag(rx.diagnosis); setMeds(rx.medications); setAdvice(rx.advice || ""); setFollow(rx.followUp || ""); }} className="text-xs underline opacity-60">Edit prescription</button>
          )}

          <Link to="/telemedicine" className="inline-block text-xs underline opacity-60">Back to visits</Link>
        </div>
      </PageBody>
    </SiteShell>
  );
}
