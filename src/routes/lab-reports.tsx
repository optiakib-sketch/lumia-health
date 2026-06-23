import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteShell } from "@/components/layout/SiteShell";
import { PageHero, PageBody } from "@/components/layout/PageShell";
import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { listMyLabReports } from "@/lib/lab.functions";
import { FlaskConical, Plus, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/lab-reports")({
  ssr: false,
  head: () => ({
    meta: [
      { title: "Lab Reports — LuminaHealth" },
      { name: "description", content: "Upload, store, and understand your lab reports. AI plain-language explanations and trend graphs." },
    ],
  }),
  component: LabReports,
});

function LabReports() {
  const fn = useServerFn(listMyLabReports);
  const [hasSession, setHasSession] = useState<boolean | null>(null);
  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setHasSession(!!data.session));
    const { data: sub } = supabase.auth.onAuthStateChange((_e, s) => setHasSession(!!s));
    return () => sub.subscription.unsubscribe();
  }, []);
  const { data: reports = [], isLoading, error } = useQuery({
    queryKey: ["my-lab-reports"],
    queryFn: () => fn(),
    enabled: hasSession === true,
    retry: false,
  });

  return (
    <SiteShell>
      <PageHero
        eyebrow="Patient Portal"
        title="Your lab reports"
        description="Upload, view AI-powered plain-language explanations, and track trends across visits."
        breadcrumbs={[{ label: "Lab Reports" }]}
      />
      <PageBody>
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-display text-xl font-bold">My reports</h2>
          <Link to="/lab-reports/upload" className="inline-flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-full font-bold text-sm">
            <Plus className="size-4" /> Upload report
          </Link>
        </div>

        {hasSession === false && (
          <div className="bg-card border border-border rounded-2xl p-8 text-center">
            <div className="opacity-60 mb-3">Sign in to view your lab reports.</div>
            <Link to="/auth" className="bg-primary text-white px-5 py-2.5 rounded-xl font-bold">Sign in</Link>
          </div>
        )}

        {hasSession && error && (
          <div className="bg-card border border-border rounded-2xl p-8 text-center">
            <div className="opacity-60 mb-3">Couldn't load your lab reports.</div>
          </div>
        )}

        {hasSession && !error && isLoading && <div className="opacity-60">Loading…</div>}

        {hasSession && !error && !isLoading && reports.length === 0 && (
          <div className="bg-card border border-border rounded-2xl p-10 text-center">
            <FlaskConical className="size-12 mx-auto opacity-30 mb-3" />
            <div className="font-bold mb-2">No reports yet</div>
            <p className="opacity-60 text-sm mb-4">Upload your first lab report to get an AI explanation and trend chart.</p>
            <Link to="/lab-reports/upload" className="bg-primary text-white px-5 py-2.5 rounded-xl font-bold inline-flex items-center gap-2">
              <Plus className="size-4" /> Upload report
            </Link>
          </div>
        )}

        <div className="grid sm:grid-cols-2 gap-3">
          {reports.map((r: any) => {
            const abnormal = (r.lab_values || []).filter((v: any) => v.status !== "normal").length;
            return (
              <Link key={r.id} to="/lab-reports/$id" params={{ id: r.id }} className="bg-card border border-border rounded-2xl p-5 hover:border-primary transition-colors">
                <div className="flex items-start justify-between mb-2">
                  <FlaskConical className="size-5 text-primary" />
                  {r.ai_status === "ready" && <span className="inline-flex items-center gap-1 text-[10px] font-bold bg-primary/10 text-primary px-2 py-0.5 rounded-full"><Sparkles className="size-3" /> AI ready</span>}
                </div>
                <div className="font-bold">{r.title}</div>
                <div className="text-xs opacity-60 mt-0.5">{r.report_date} {r.lab_name && `· ${r.lab_name}`}</div>
                <div className="text-xs mt-3">
                  <span className="text-primary font-bold">{r.lab_values?.length || 0} values</span>
                  {abnormal > 0 && <span className="ml-2 text-emergency font-bold">{abnormal} flagged</span>}
                </div>
              </Link>
            );
          })}
        </div>
      </PageBody>
    </SiteShell>
  );
}
