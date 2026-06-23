import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteShell } from "@/components/layout/SiteShell";
import { PageHero, PageBody } from "@/components/layout/PageShell";
import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { listMyVisits } from "@/lib/telemedicine.functions";
import { Video, FileText, Lock, Globe, Clock, CheckCircle2 } from "lucide-react";

export const Route = createFileRoute("/telemedicine")({
  head: () => ({
    meta: [
      { title: "Telemedicine — LuminaHealth" },
      { name: "description", content: "Secure video consultations with senior specialists. Intake questionnaire, encrypted Jitsi video, digital prescriptions." },
    ],
  }),
  component: Telemedicine,
});

function Telemedicine() {
  const fn = useServerFn(listMyVisits);
  const { data: visits = [], isLoading, error } = useQuery({ queryKey: ["my-visits"], queryFn: () => fn() });

  return (
    <SiteShell>
      <PageHero
        eyebrow="Online Consultation"
        title="See a specialist from anywhere"
        description="Pre-visit questionnaire, end-to-end encrypted video, digital prescription — all in one place."
        breadcrumbs={[{ label: "Telemedicine" }]}
      />
      <PageBody>
        <div className="grid lg:grid-cols-[1fr_360px] gap-8 mb-10">
          <div className="space-y-4">
            {[
              { i: Video, t: "HD video visits", d: "Secure Jitsi-powered video calls. No app install needed." },
              { i: FileText, t: "Pre-visit intake", d: "Symptoms, allergies, current meds — your doctor reviews before joining." },
              { i: FileText, t: "Digital prescription", d: "Issued after the visit, available in your dashboard." },
              { i: Globe, t: "From anywhere", d: "Works on any device with a browser and camera." },
              { i: Lock, t: "Privacy-first", d: "Encrypted media, RLS-protected records, your data stays yours." },
            ].map((f) => (
              <div key={f.t} className="flex gap-4">
                <div className="grid size-10 place-items-center rounded-xl bg-accent text-primary-dark shrink-0"><f.i className="size-5" /></div>
                <div><div className="font-bold">{f.t}</div><div className="text-sm opacity-60 mt-0.5">{f.d}</div></div>
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-br from-primary to-primary-dark text-white rounded-3xl p-8">
            <Video className="size-10 mb-4" />
            <h2 className="text-2xl font-display font-bold">Book a video visit</h2>
            <p className="text-sm opacity-90 mt-2">Choose a specialist, complete the intake, and join the room at your slot time.</p>
            <Link
              to="/appointment"
              search={{ mode: "video" } as any}
              className="mt-5 block bg-white text-primary-dark py-3 rounded-xl text-center font-bold hover:bg-accent transition-colors"
            >
              Book Video Consultation
            </Link>
            <div className="mt-3 flex items-center gap-2 text-xs opacity-90"><Clock className="size-3.5" /> Avg 15 min · ৳800–1,500</div>
          </div>
        </div>

        <h2 className="font-display text-xl font-bold mb-4">Your visits</h2>
        {isLoading && <div className="opacity-60 text-sm">Loading…</div>}
        {error && <div className="text-sm opacity-60">Sign in to see your visits. <Link to="/auth" className="text-primary underline">Sign in</Link></div>}
        {!isLoading && !error && visits.length === 0 && (
          <div className="bg-accent/30 rounded-2xl p-6 text-sm opacity-70">No video visits yet. Book one above.</div>
        )}
        <div className="grid sm:grid-cols-2 gap-3">
          {visits.map((v: any) => (
            <div key={v.id} className="bg-card border border-border rounded-2xl p-5">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-[10px] font-bold uppercase bg-accent text-primary-dark px-2 py-0.5 rounded-full">{v.status}</span>
                <span className="text-xs opacity-60">{new Date(v.scheduled_at).toLocaleString()}</span>
              </div>
              <div className="font-bold text-sm">Dr. {v.doctor_slug.replace(/^dr-/, "").replace(/-/g, " ")}</div>
              <div className="mt-3 flex gap-2">
                {v.status === "scheduled" && (
                  <Link to="/telemedicine/visit/$id/intake" params={{ id: v.id }} className="text-xs bg-primary text-white font-bold px-3 py-1.5 rounded-full">
                    Complete intake
                  </Link>
                )}
                {(v.status === "intake_complete" || v.status === "in_progress") && (
                  <Link to="/telemedicine/visit/$id/room" params={{ id: v.id }} className="text-xs bg-primary text-white font-bold px-3 py-1.5 rounded-full">
                    Join video
                  </Link>
                )}
                {v.status === "completed" && (
                  <Link to="/telemedicine/visit/$id/summary" params={{ id: v.id }} className="text-xs bg-accent text-primary-dark font-bold px-3 py-1.5 rounded-full">
                    View prescription
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="bg-accent/30 rounded-3xl p-8 mt-10">
          <h2 className="font-display text-xl font-bold mb-4">What you get</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 text-sm">
            {["Encrypted video room", "Pre-visit intake form", "Digital prescription", "Visit history", "Multi-device", "Multilingual doctors", "5-min free follow-up", "Lab test orders"].map((f) => (
              <div key={f} className="flex items-center gap-2"><CheckCircle2 className="size-4 text-primary" /> {f}</div>
            ))}
          </div>
        </div>
      </PageBody>
    </SiteShell>
  );
}
