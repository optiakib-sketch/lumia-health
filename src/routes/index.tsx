import { createFileRoute } from "@tanstack/react-router";
import { SiteShell } from "@/components/layout/SiteShell";
import { HomePage } from "@/components/home/HomePage";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "LuminaHealth — Advanced Healthcare For Better Living" },
      { name: "description", content: "Multi-specialty hospital with 30+ departments, 150+ specialists, 24/7 emergency, telemedicine, lab reports, pharmacy and ambulance services in Bangladesh." },
      { property: "og:title", content: "LuminaHealth — Advanced Healthcare" },
      { property: "og:description", content: "Book appointments, consult online, manage your health — all in one place." },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <SiteShell>
      <HomePage />
    </SiteShell>
  );
}
