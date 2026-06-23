import { createFileRoute } from "@tanstack/react-router";
import { SiteShell } from "@/components/layout/SiteShell";
import { PageHero, PageBody } from "@/components/layout/PageShell";
import { Image as ImageIcon } from "lucide-react";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery — LuminaHealth" },
      { name: "description", content: "Hospital exterior, reception, ICU, operation theaters, patient rooms and staff." },
    ],
  }),
  component: Gallery,
});

function Gallery() {
  const tiles = [
    "Hospital exterior", "Reception lobby", "Doctor consultation room", "Operation theater",
    "ICU & critical care", "Diagnostic equipment", "Private patient room", "Nursing station",
    "Pharmacy counter", "Cafeteria", "Children's ward", "Awards wall",
  ];
  return (
    <SiteShell>
      <PageHero eyebrow="A look inside" title="Gallery" breadcrumbs={[{ label: "Gallery" }]} />
      <PageBody>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
          {tiles.map((t, i) => (
            <div key={t} className={`bg-gradient-to-br from-primary/20 to-accent rounded-2xl ${i % 5 === 0 ? "aspect-square row-span-2" : "aspect-square"} grid place-items-center p-4 text-center`}>
              <div>
                <ImageIcon className="size-8 text-primary/50 mx-auto mb-2" />
                <div className="text-xs font-bold opacity-70">{t}</div>
              </div>
            </div>
          ))}
        </div>
      </PageBody>
    </SiteShell>
  );
}
