import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { SiteShell } from "@/components/layout/SiteShell";
import { PageHero, PageBody } from "@/components/layout/PageShell";
import { departments, doctors } from "@/lib/data/hospital";
import { Star, CheckCircle2 } from "lucide-react";

export const Route = createFileRoute("/departments/$slug")({
  loader: ({ params }) => {
    const dept = departments.find((d) => d.slug === params.slug);
    if (!dept) throw notFound();
    return { dept };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.dept.name} — LuminaHealth` },
      { name: "description", content: `${loaderData?.dept.description}. Meet our consultants and book a consultation.` },
    ],
  }),
  component: DepartmentDetail,
});

function DepartmentDetail() {
  const { dept } = Route.useLoaderData();
  const deptDoctors = doctors.filter((d) => d.departmentSlug === dept.slug);
  return (
    <SiteShell>
      <PageHero
        eyebrow="Department"
        title={`${dept.icon}  ${dept.name}`}
        description={dept.description}
        breadcrumbs={[{ label: "Departments", to: "/departments" }, { label: dept.name }]}
      />
      <PageBody>
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-card border border-border rounded-2xl p-6">
              <h2 className="font-display text-xl font-bold mb-3">About this department</h2>
              <p className="opacity-80 leading-relaxed">
                Our {dept.name} department brings together senior consultants, modern diagnostic equipment, and dedicated nursing staff to deliver comprehensive care. We handle routine consultations, advanced procedures, and inpatient care under one roof.
              </p>
            </div>
            <div className="bg-card border border-border rounded-2xl p-6">
              <h2 className="font-display text-xl font-bold mb-4">Services & procedures</h2>
              <div className="grid sm:grid-cols-2 gap-2">
                {["Initial Consultation", "Diagnostic Tests", "Specialized Procedures", "Post-treatment Follow-up", "Inpatient Care", "Emergency Support"].map((s) => (
                  <div key={s} className="flex items-center gap-2 text-sm"><CheckCircle2 className="size-4 text-primary" /> {s}</div>
                ))}
              </div>
            </div>
            {deptDoctors.length > 0 && (
              <div>
                <h2 className="font-display text-xl font-bold mb-4">Our consultants</h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  {deptDoctors.map((doc) => (
                    <Link key={doc.slug} to="/doctors/$slug" params={{ slug: doc.slug }} className="bg-card border border-border rounded-2xl p-4 flex gap-4 hover:border-primary/40">
                      <div className="size-16 shrink-0 rounded-xl bg-primary text-white grid place-items-center font-bold text-lg">{doc.initials}</div>
                      <div>
                        <div className="font-bold text-sm">{doc.name}</div>
                        <div className="text-xs opacity-60">{doc.specialization}</div>
                        <div className="flex items-center gap-1 mt-1 text-xs"><Star className="size-3 fill-warning text-warning" /> {doc.rating} · {doc.experience}y</div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
          <aside>
            <div className="bg-gradient-to-br from-primary to-primary-dark text-white rounded-2xl p-6 sticky top-24">
              <h3 className="font-display text-lg font-bold">Book a consultation</h3>
              <p className="text-sm opacity-90 mt-1">Get an appointment with a {dept.name.toLowerCase()} specialist in 60 seconds.</p>
              <Link to="/appointment" className="mt-4 block bg-white text-primary-dark py-3 rounded-xl text-center font-bold hover:bg-accent transition-colors">
                Book now
              </Link>
            </div>
          </aside>
        </div>
      </PageBody>
    </SiteShell>
  );
}
