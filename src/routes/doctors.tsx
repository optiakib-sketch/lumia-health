import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteShell } from "@/components/layout/SiteShell";
import { PageHero, PageBody } from "@/components/layout/PageShell";
import { useState } from "react";
import { Star, Search } from "lucide-react";
import { doctors, departments } from "@/lib/data/hospital";

export const Route = createFileRoute("/doctors")({
  head: () => ({
    meta: [
      { title: "Our Doctors — LuminaHealth" },
      { name: "description", content: "Browse 150+ expert specialists across 30+ departments. Filter by specialty and book online." },
      { property: "og:title", content: "Our Doctors" },
    ],
  }),
  component: Doctors,
});

function Doctors() {
  const [filter, setFilter] = useState<string>("all");
  const [query, setQuery] = useState("");
  const filtered = doctors.filter(
    (d) => (filter === "all" || d.departmentSlug === filter) && d.name.toLowerCase().includes(query.toLowerCase()),
  );
  return (
    <SiteShell>
      <PageHero
        eyebrow="Find a Specialist"
        title="Our doctors"
        description="Browse 150+ expert specialists. Filter by department, check availability, and book a consultation."
        breadcrumbs={[{ label: "Doctors" }]}
      />
      <PageBody>
        <div className="flex flex-col md:flex-row gap-3 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 opacity-50" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by name…"
              className="w-full pl-10 pr-4 py-3 rounded-xl bg-card border border-border focus:outline-none focus:border-primary"
            />
          </div>
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="px-4 py-3 rounded-xl bg-card border border-border focus:outline-none focus:border-primary"
          >
            <option value="all">All departments</option>
            {departments.map((d) => (
              <option key={d.slug} value={d.slug}>{d.name}</option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {filtered.map((doc) => (
            <Link key={doc.slug} to="/doctors/$slug" params={{ slug: doc.slug }} className="bg-card rounded-2xl p-4 border border-border hover:border-primary/40 transition-all">
              <div className="aspect-[4/5] rounded-xl bg-gradient-to-br from-accent to-primary/20 mb-3 overflow-hidden">
                <img src={doc.image} alt={doc.name} className="h-full w-full object-cover" />
              </div>
              <div className="flex items-center gap-1.5 mb-1">
                {doc.availableToday ? (
                  <><span className="size-1.5 rounded-full bg-success animate-pulse" /><span className="text-[10px] font-bold text-success uppercase">Available today</span></>
                ) : (
                  <><span className="size-1.5 rounded-full bg-muted-foreground/40" /><span className="text-[10px] font-bold uppercase opacity-50">Fully booked</span></>
                )}
              </div>
              <h3 className="font-bold">{doc.name}</h3>
              <div className="text-xs opacity-60">{doc.specialization}</div>
              <div className="flex items-center gap-1 mt-2 text-xs">
                <Star className="size-3 fill-warning text-warning" />
                <span className="font-semibold">{doc.rating}</span>
                <span className="opacity-50">· {doc.experience}y · ৳{doc.fee}</span>
              </div>
            </Link>
          ))}
        </div>
        {filtered.length === 0 && (
          <div className="text-center py-20 opacity-60">No doctors match your search.</div>
        )}
      </PageBody>
    </SiteShell>
  );
}
