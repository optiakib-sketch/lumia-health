import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { SiteShell } from "@/components/layout/SiteShell";
import { PageHero, PageBody } from "@/components/layout/PageShell";
import { doctors, departments } from "@/lib/data/hospital";
import { Star, Award, Calendar, Stethoscope } from "lucide-react";

export const Route = createFileRoute("/doctors/$slug")({
  loader: ({ params }) => {
    const doctor = doctors.find((d) => d.slug === params.slug);
    if (!doctor) throw notFound();
    return { doctor };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.doctor.name} — LuminaHealth` },
      { name: "description", content: `${loaderData?.doctor.specialization}. ${loaderData?.doctor.qualifications}. Book a consultation online.` },
    ],
  }),
  component: DoctorProfile,
});

function DoctorProfile() {
  const { doctor } = Route.useLoaderData();
  const dept = departments.find((d) => d.slug === doctor.departmentSlug);
  return (
    <SiteShell>
      <PageHero
        eyebrow={dept?.name}
        title={doctor.name}
        description={`${doctor.qualifications} · ${doctor.specialization}`}
        breadcrumbs={[{ label: "Doctors", to: "/doctors" }, { label: doctor.name }]}
      />
      <PageBody>
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-card border border-border rounded-2xl p-6">
              <h2 className="font-display text-xl font-bold mb-3">Biography</h2>
              <p className="text-sm opacity-80 leading-relaxed">
                {doctor.name} is a senior {doctor.specialization.toLowerCase()} with {doctor.experience} years of clinical experience. Trained at top institutions in Bangladesh and abroad, {doctor.name.split(" ")[0]} specializes in complex diagnostic cases and minimally invasive procedures.
              </p>
            </div>
            <div className="bg-card border border-border rounded-2xl p-6">
              <h2 className="font-display text-xl font-bold mb-3 flex items-center gap-2"><Award className="size-5 text-primary" /> Education & training</h2>
              <ul className="text-sm space-y-2 opacity-80">
                <li>• MBBS — University of Dhaka</li>
                <li>• FCPS — Bangladesh College of Physicians & Surgeons</li>
                <li>• Fellowship — Singapore General Hospital</li>
              </ul>
            </div>
            <div className="bg-card border border-border rounded-2xl p-6">
              <h2 className="font-display text-xl font-bold mb-3 flex items-center gap-2"><Stethoscope className="size-5 text-primary" /> Procedures & treatments</h2>
              <div className="flex flex-wrap gap-2">
                {["Consultation", "Diagnostic Imaging", "Minimally Invasive Surgery", "Post-op Follow-up", "Health Screening"].map((p) => (
                  <span key={p} className="text-xs bg-accent text-primary-dark px-3 py-1 rounded-full font-semibold">{p}</span>
                ))}
              </div>
            </div>
          </div>
          <aside className="space-y-4">
            <div className="bg-card border border-border rounded-2xl p-6 text-center">
              <img src={doctor.image} alt={doctor.name} className="mx-auto h-32 w-32 rounded-full object-cover" />
              <div className="mt-4 flex justify-center gap-1">
                <Star className="size-4 fill-warning text-warning" />
                <span className="font-bold">{doctor.rating}</span>
                <span className="opacity-50 text-sm">/5</span>
              </div>
              <div className="mt-4 text-sm space-y-1.5 text-left">
                <div className="flex justify-between"><span className="opacity-60">Consultation fee</span><span className="font-bold">৳ {doctor.fee.toLocaleString()}</span></div>
                <div className="flex justify-between"><span className="opacity-60">Experience</span><span className="font-bold">{doctor.experience} years</span></div>
                <div className="flex justify-between"><span className="opacity-60">Next slot</span><span className="font-bold text-primary">{doctor.nextSlot || "Tomorrow 10 AM"}</span></div>
              </div>
              <Link to="/appointment" className="mt-5 block bg-primary hover:bg-primary-dark text-white py-3 rounded-xl font-bold transition-colors">
                Book Appointment
              </Link>
              <Link to="/telemedicine" className="mt-2 block bg-accent text-primary-dark py-3 rounded-xl font-bold hover:bg-primary hover:text-white transition-colors">
                Video Consultation
              </Link>
            </div>
            <div className="bg-card border border-border rounded-2xl p-6">
              <h3 className="font-bold flex items-center gap-2"><Calendar className="size-4 text-primary" /> Visiting schedule</h3>
              <ul className="mt-3 text-sm space-y-1.5">
                <li className="flex justify-between"><span>Sun, Tue, Thu</span><span className="opacity-60">4–8 PM</span></li>
                <li className="flex justify-between"><span>Sat</span><span className="opacity-60">10 AM–1 PM</span></li>
                <li className="flex justify-between"><span>Mon, Wed</span><span className="opacity-60">Off</span></li>
              </ul>
            </div>
          </aside>
        </div>
      </PageBody>
    </SiteShell>
  );
}
