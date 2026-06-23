import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteShell } from "@/components/layout/SiteShell";
import { PageHero, PageBody } from "@/components/layout/PageShell";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { getLabReport, analyzeLabReport } from "@/lib/lab.functions";
import { Sparkles, FileDown, TrendingUp } from "lucide-react";
import { useMemo, useState } from "react";
import { LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer, ReferenceLine } from "recharts";

export const Route = createFileRoute("/lab-reports/$id")({
  head: () => ({ meta: [{ title: "Lab Report — LuminaHealth" }] }),
  component: ReportDetail,
});

const STATUS_STYLES: Record<string, string> = {
  normal: "bg-emerald-100 text-emerald-700",
  high: "bg-rose-100 text-rose-700",
  low: "bg-amber-100 text-amber-700",
};

function ReportDetail() {
  const { id } = Route.useParams();
  const fn = useServerFn(getLabReport);
  const analyze = useServerFn(analyzeLabReport);
  const { data, isLoading, refetch } = useQuery({ queryKey: ["lab-report", id], queryFn: () => fn({ data: { id } }) });

  const analyzeMut = useMutation({
    mutationFn: () => analyze({ data: { id } }),
    onSuccess: () => refetch(),
  });

  const [selectedMarker, setSelectedMarker] = useState<string | null>(null);

  const trendData = useMemo(() => {
    if (!data?.history || !selectedMarker) return [];
    return (data.history as any[])
      .filter((h) => h.marker === selectedMarker)
      .map((h) => ({
        date: (h.lab_reports as any).report_date,
        value: Number(h.value),
      }))
      .sort((a, b) => a.date.localeCompare(b.date));
  }, [data, selectedMarker]);

  if (isLoading) return <SiteShell><PageBody><div className="opacity-60">Loading…</div></PageBody></SiteShell>;
  if (!data?.report) return <SiteShell><PageBody><div>Not found. <Link to="/lab-reports" className="text-primary underline">Back</Link></div></PageBody></SiteShell>;

  const r = data.report;
  const values = (r.lab_values as any[]) || [];
  const markers = Array.from(new Set(values.map((v) => v.marker)));
  const activeMarker = selectedMarker || markers[0];

  return (
    <SiteShell>
      <PageHero
        eyebrow="Lab Report"
        title={r.title}
        description={`${r.report_date}${r.lab_name ? " · " + r.lab_name : ""}`}
        breadcrumbs={[{ label: "Lab Reports", to: "/lab-reports" }, { label: r.title }]}
      />
      <PageBody>
        <div className="grid lg:grid-cols-[1fr_320px] gap-6">
          <div className="space-y-5">
            <div className="bg-card border border-border rounded-2xl p-6">
              <h2 className="font-display font-bold mb-3">Test values</h2>
              <table className="w-full text-sm">
                <thead><tr className="text-left text-xs uppercase opacity-60 border-b border-border">
                  <th className="py-2">Marker</th><th>Value</th><th>Reference</th><th>Status</th>
                </tr></thead>
                <tbody>
                  {values.map((v) => (
                    <tr key={v.id} className="border-b border-border/50">
                      <td className="py-2 font-bold">{v.marker}</td>
                      <td>{v.value} {v.unit}</td>
                      <td className="opacity-60">{v.reference_low ?? "?"}–{v.reference_high ?? "?"}</td>
                      <td>
                        <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${STATUS_STYLES[v.status] || "bg-slate-100"}`}>{v.status}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="bg-card border border-border rounded-2xl p-6">
              <div className="flex items-center justify-between mb-3">
                <h2 className="font-display font-bold flex items-center gap-2"><TrendingUp className="size-5 text-primary" /> Trend over time</h2>
              </div>
              {markers.length === 0 ? (
                <div className="text-sm opacity-60">No structured values to trend.</div>
              ) : (
                <>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {markers.map((m) => (
                      <button key={m} onClick={() => setSelectedMarker(m)} className={`text-xs font-bold px-3 py-1 rounded-full ${activeMarker === m ? "bg-primary text-white" : "bg-accent text-primary-dark"}`}>{m}</button>
                    ))}
                  </div>
                  <div className="h-64">
                    {trendData.length > 1 ? (
                      <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={trendData}>
                          <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
                          <XAxis dataKey="date" fontSize={11} />
                          <YAxis fontSize={11} />
                          <Tooltip />
                          {(() => {
                            const v = values.find((x) => x.marker === activeMarker);
                            return (
                              <>
                                {v?.reference_low != null && <ReferenceLine y={Number(v.reference_low)} stroke="#10b981" strokeDasharray="3 3" />}
                                {v?.reference_high != null && <ReferenceLine y={Number(v.reference_high)} stroke="#ef4444" strokeDasharray="3 3" />}
                              </>
                            );
                          })()}
                          <Line type="monotone" dataKey="value" stroke="#06b6d4" strokeWidth={2} dot={{ r: 4 }} />
                        </LineChart>
                      </ResponsiveContainer>
                    ) : (
                      <div className="h-full grid place-items-center text-sm opacity-60 text-center">
                        Upload another report with <b className="mx-1">{activeMarker}</b> to see a trend.
                      </div>
                    )}
                  </div>
                </>
              )}
            </div>
          </div>

          <aside className="space-y-4">
            <div className="bg-card border border-border rounded-2xl p-5">
              <div className="flex items-center gap-2 mb-3">
                <Sparkles className="size-5 text-primary" />
                <h3 className="font-display font-bold">AI Explainer</h3>
              </div>
              {r.ai_status === "ready" && r.ai_explanation ? (
                <div className="text-sm whitespace-pre-wrap leading-relaxed">{r.ai_explanation}</div>
              ) : (
                <>
                  <p className="text-xs opacity-60 mb-3">Get a plain-language explanation of what these results mean and what to ask your doctor.</p>
                  <button onClick={() => analyzeMut.mutate()} disabled={analyzeMut.isPending} className="w-full bg-primary text-white font-bold py-2.5 rounded-xl text-sm disabled:opacity-50">
                    {analyzeMut.isPending ? "Analyzing…" : "Explain my report"}
                  </button>
                  {analyzeMut.error && <div className="text-emergency text-xs mt-2">{(analyzeMut.error as Error).message}</div>}
                  <div className="text-[10px] opacity-50 mt-2">Powered by AI insights. Not medical advice.</div>
                </>
              )}
            </div>

            {r.file_url && (
              <a href={r.file_url} target="_blank" rel="noreferrer" className="bg-accent text-primary-dark font-bold rounded-2xl p-4 inline-flex items-center gap-2 w-full justify-center">
                <FileDown className="size-4" /> Open original file
              </a>
            )}
          </aside>
        </div>
      </PageBody>
    </SiteShell>
  );
}
