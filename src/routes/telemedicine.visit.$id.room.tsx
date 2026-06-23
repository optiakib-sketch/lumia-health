import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteShell } from "@/components/layout/SiteShell";
import { PageBody } from "@/components/layout/PageShell";
import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { getVisit } from "@/lib/telemedicine.functions";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/telemedicine/visit/$id/room")({
  head: () => ({ meta: [{ title: "Video Visit — LuminaHealth" }] }),
  component: Room,
});

function Room() {
  const { id } = Route.useParams();
  const fn = useServerFn(getVisit);
  const { data: visit, isLoading } = useQuery({ queryKey: ["visit", id], queryFn: () => fn({ data: { id } }) });
  const [name, setName] = useState("Patient");

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      const u = data.user;
      if (u) setName((u.user_metadata?.full_name as string) || u.email?.split("@")[0] || "Patient");
    });
  }, []);

  if (isLoading) return <SiteShell><PageBody><div className="opacity-60">Loading…</div></PageBody></SiteShell>;
  if (!visit) return <SiteShell><PageBody><div>Visit not found.</div></PageBody></SiteShell>;

  const jitsiUrl =
    `https://meet.jit.si/${visit.room_name}` +
    `#userInfo.displayName=%22${encodeURIComponent(name)}%22` +
    `&config.prejoinPageEnabled=false`;

  return (
    <SiteShell>
      <PageBody>
        <div className="flex items-center justify-between mb-4">
          <div>
            <div className="text-xs uppercase font-bold opacity-60">Video Visit</div>
            <div className="font-display text-xl font-bold">Dr. {visit.doctor_slug.replace(/^dr-/, "").replace(/-/g, " ")}</div>
            <div className="text-xs opacity-60">Room: {visit.room_name}</div>
          </div>
          <Link to="/telemedicine" className="text-xs bg-accent text-primary-dark font-bold px-4 py-2 rounded-full">End & exit</Link>
        </div>

        <div className="aspect-video w-full bg-black rounded-2xl overflow-hidden border border-border">
          <iframe
            title="Video call"
            src={jitsiUrl}
            allow="camera; microphone; fullscreen; display-capture; autoplay"
            className="w-full h-full"
          />
        </div>

        <div className="mt-4 bg-accent/30 rounded-2xl p-4 text-xs opacity-80">
          The video call is hosted on Jitsi Meet (end-to-end encrypted). After your doctor ends the visit, your prescription will appear in your dashboard.
        </div>
      </PageBody>
    </SiteShell>
  );
}
