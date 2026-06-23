import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { SiteShell } from "@/components/layout/SiteShell";
import { PageHero, PageBody } from "@/components/layout/PageShell";
import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { createLabReport } from "@/lib/lab.functions";
import { supabase } from "@/integrations/supabase/client";
import { Plus, Trash2, Upload } from "lucide-react";

export const Route = createFileRoute("/lab-reports/upload")({
  head: () => ({ meta: [{ title: "Upload Lab Report — LuminaHealth" }] }),
  component: UploadReport,
});

const COMMON_MARKERS = [
  { marker: "Hemoglobin", unit: "g/dL", low: 12, high: 16 },
  { marker: "WBC", unit: "10^9/L", low: 4, high: 11 },
  { marker: "Platelets", unit: "10^9/L", low: 150, high: 450 },
  { marker: "Fasting Glucose", unit: "mg/dL", low: 70, high: 100 },
  { marker: "HbA1c", unit: "%", low: 4, high: 5.6 },
  { marker: "Total Cholesterol", unit: "mg/dL", low: 0, high: 200 },
  { marker: "LDL", unit: "mg/dL", low: 0, high: 100 },
  { marker: "HDL", unit: "mg/dL", low: 40, high: 100 },
  { marker: "Triglycerides", unit: "mg/dL", low: 0, high: 150 },
  { marker: "Creatinine", unit: "mg/dL", low: 0.6, high: 1.3 },
  { marker: "TSH", unit: "mIU/L", low: 0.4, high: 4 },
  { marker: "Vitamin D", unit: "ng/mL", low: 30, high: 100 },
];

type Row = { marker: string; value: string; unit: string; low: string; high: string };

function UploadReport() {
  const navigate = useNavigate();
  const create = useServerFn(createLabReport);
  const [title, setTitle] = useState("");
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [lab, setLab] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [rows, setRows] = useState<Row[]>([{ marker: "", value: "", unit: "", low: "", high: "" }]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function addPreset(p: typeof COMMON_MARKERS[number]) {
    setRows((r) => [...r.filter(x => x.marker), { marker: p.marker, value: "", unit: p.unit, low: String(p.low), high: String(p.high) }]);
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) { navigate({ to: "/auth" }); return; }

      let fileUrl: string | undefined;
      if (file) {
        const path = `${user.id}/${Date.now()}-${file.name}`;
        const { error: upErr } = await supabase.storage.from("lab-reports").upload(path, file);
        if (upErr) throw upErr;
        const { data: signed } = await supabase.storage.from("lab-reports").createSignedUrl(path, 60 * 60 * 24 * 365);
        fileUrl = signed?.signedUrl;
      }

      const values = rows
        .filter((r) => r.marker && r.value)
        .map((r) => ({
          marker: r.marker,
          value: Number(r.value),
          unit: r.unit || undefined,
          reference_low: r.low ? Number(r.low) : null,
          reference_high: r.high ? Number(r.high) : null,
        }));

      const res = await create({ data: { title, report_date: date, lab_name: lab || undefined, file_url: fileUrl, values } });
      navigate({ to: "/lab-reports/$id", params: { id: res.id } });
    } catch (err: any) {
      setError(err?.message || "Could not upload");
    } finally { setBusy(false); }
  }

  return (
    <SiteShell>
      <PageHero
        eyebrow="Lab Reports"
        title="Upload report"
        description="Attach the file and enter the key values. We'll generate an AI explanation and trend chart."
        breadcrumbs={[{ label: "Lab Reports", to: "/lab-reports" }, { label: "Upload" }]}
      />
      <PageBody>
        <form onSubmit={submit} className="max-w-4xl space-y-5">
          <div className="bg-card border border-border rounded-2xl p-6 grid sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-bold uppercase opacity-60">Report title</label>
              <input required value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. CBC + Lipid Profile" className="mt-1 w-full bg-background border border-border rounded-xl px-3 py-2 text-sm" />
            </div>
            <div>
              <label className="text-xs font-bold uppercase opacity-60">Report date</label>
              <input required type="date" value={date} onChange={(e) => setDate(e.target.value)} className="mt-1 w-full bg-background border border-border rounded-xl px-3 py-2 text-sm" />
            </div>
            <div>
              <label className="text-xs font-bold uppercase opacity-60">Lab name (optional)</label>
              <input value={lab} onChange={(e) => setLab(e.target.value)} placeholder="LabAid, Popular…" className="mt-1 w-full bg-background border border-border rounded-xl px-3 py-2 text-sm" />
            </div>
            <div>
              <label className="text-xs font-bold uppercase opacity-60">Report file (PDF/image)</label>
              <input type="file" accept=".pdf,image/*" onChange={(e) => setFile(e.target.files?.[0] ?? null)} className="mt-1 w-full text-sm" />
            </div>
          </div>

          <div className="bg-card border border-border rounded-2xl p-6">
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-display font-bold">Test values</h2>
              <div className="text-xs opacity-60">Quick add:</div>
            </div>
            <div className="flex flex-wrap gap-2 mb-4">
              {COMMON_MARKERS.map((p) => (
                <button key={p.marker} type="button" onClick={() => addPreset(p)} className="text-xs font-bold px-3 py-1.5 rounded-full bg-accent text-primary-dark hover:bg-primary hover:text-white">
                  + {p.marker}
                </button>
              ))}
            </div>

            <div className="space-y-2">
              {rows.map((r, i) => (
                <div key={i} className="grid grid-cols-2 sm:grid-cols-[2fr_1fr_1fr_1fr_1fr_auto] gap-2">
                  <input placeholder="Marker" value={r.marker} onChange={(e) => setRows(arr => arr.map((x, j) => j === i ? { ...x, marker: e.target.value } : x))} className="bg-background border border-border rounded-xl px-3 py-2 text-sm" />
                  <input placeholder="Value" type="number" step="any" value={r.value} onChange={(e) => setRows(arr => arr.map((x, j) => j === i ? { ...x, value: e.target.value } : x))} className="bg-background border border-border rounded-xl px-3 py-2 text-sm" />
                  <input placeholder="Unit" value={r.unit} onChange={(e) => setRows(arr => arr.map((x, j) => j === i ? { ...x, unit: e.target.value } : x))} className="bg-background border border-border rounded-xl px-3 py-2 text-sm" />
                  <input placeholder="Ref low" type="number" step="any" value={r.low} onChange={(e) => setRows(arr => arr.map((x, j) => j === i ? { ...x, low: e.target.value } : x))} className="bg-background border border-border rounded-xl px-3 py-2 text-sm" />
                  <input placeholder="Ref high" type="number" step="any" value={r.high} onChange={(e) => setRows(arr => arr.map((x, j) => j === i ? { ...x, high: e.target.value } : x))} className="bg-background border border-border rounded-xl px-3 py-2 text-sm" />
                  <button type="button" onClick={() => setRows(arr => arr.filter((_, j) => j !== i))} className="size-9 grid place-items-center rounded-full bg-emergency/10 text-emergency"><Trash2 className="size-3" /></button>
                </div>
              ))}
              <button type="button" onClick={() => setRows(arr => [...arr, { marker: "", value: "", unit: "", low: "", high: "" }])} className="text-xs bg-accent text-primary-dark font-bold px-3 py-1.5 rounded-full inline-flex items-center gap-1"><Plus className="size-3" /> Add row</button>
            </div>
          </div>

          {error && <div className="text-emergency text-sm">{error}</div>}

          <div className="flex gap-3">
            <button disabled={busy} className="inline-flex items-center gap-2 bg-primary text-white font-bold px-6 py-3 rounded-xl disabled:opacity-50">
              <Upload className="size-4" /> {busy ? "Uploading…" : "Save report"}
            </button>
            <Link to="/lab-reports" className="px-6 py-3 rounded-xl bg-accent text-primary-dark font-bold">Cancel</Link>
          </div>
        </form>
      </PageBody>
    </SiteShell>
  );
}
