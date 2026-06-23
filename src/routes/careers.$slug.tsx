import { createFileRoute, notFound } from "@tanstack/react-router";
import { SiteShell } from "@/components/layout/SiteShell";
import { PageHero, PageBody } from "@/components/layout/PageShell";
import { jobOpenings } from "@/lib/data/hospital";

export const Route = createFileRoute("/careers/$slug")({
  loader: ({ params }) => {
    const job = jobOpenings.find((j) => j.slug === params.slug);
    if (!job) throw notFound();
    return { job };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.job.title} — LuminaHealth Careers` },
      { name: "description", content: `${loaderData?.job.title} role in ${loaderData?.job.department}, ${loaderData?.job.location}.` },
    ],
  }),
  component: JobDetail,
});

function JobDetail() {
  const { job } = Route.useLoaderData();
  return (
    <SiteShell>
      <PageHero
        eyebrow={`${job.department} · ${job.location} · ${job.type}`}
        title={job.title}
        breadcrumbs={[{ label: "Careers", to: "/careers" }, { label: job.title }]}
      />
      <PageBody>
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <div>
              <h2 className="font-display text-xl font-bold mb-3">About this role</h2>
              <p className="opacity-80 leading-relaxed">We're looking for an experienced professional to join our {job.department} team. You'll work alongside senior consultants and contribute to one of the country's most respected healthcare networks.</p>
            </div>
            <div>
              <h2 className="font-display text-xl font-bold mb-3">Requirements</h2>
              <ul className="space-y-2 text-sm opacity-80 list-disc pl-5">
                <li>Relevant degree and certification</li>
                <li>5+ years of clinical experience</li>
                <li>Excellent communication in Bangla and English</li>
                <li>Commitment to compassionate patient care</li>
              </ul>
            </div>
          </div>
          <aside>
            <div className="bg-card border border-border rounded-2xl p-6">
              <h3 className="font-bold mb-3">Apply now</h3>
              <form className="space-y-3">
                <input placeholder="Full name" className="w-full px-4 py-2.5 rounded-lg bg-background border border-border focus:outline-none focus:border-primary text-sm" />
                <input placeholder="Email" type="email" className="w-full px-4 py-2.5 rounded-lg bg-background border border-border focus:outline-none focus:border-primary text-sm" />
                <input placeholder="Phone" className="w-full px-4 py-2.5 rounded-lg bg-background border border-border focus:outline-none focus:border-primary text-sm" />
                <label className="block">
                  <div className="text-xs opacity-60 mb-1">CV / Resume (PDF)</div>
                  <input type="file" accept=".pdf" className="w-full text-xs" />
                </label>
                <button type="button" className="w-full bg-primary text-white py-2.5 rounded-lg font-bold text-sm hover:bg-primary-dark transition-colors">Submit application</button>
              </form>
            </div>
          </aside>
        </div>
      </PageBody>
    </SiteShell>
  );
}
