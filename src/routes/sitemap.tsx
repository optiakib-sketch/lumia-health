import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteShell } from "@/components/layout/SiteShell";
import { PageHero, PageBody } from "@/components/layout/PageShell";

export const Route = createFileRoute("/sitemap")({
  head: () => ({ meta: [{ title: "Sitemap — LuminaHealth" }, { name: "description", content: "All pages on the LuminaHealth website." }] }),
  component: Sitemap,
});

const sections = [
  { title: "Main", links: [["/", "Home"], ["/about", "About"], ["/services", "Services"], ["/contact", "Contact"]] },
  { title: "Care", links: [["/doctors", "Doctors"], ["/departments", "Departments"], ["/health-packages", "Health Packages"], ["/appointment", "Book Appointment"]] },
  { title: "Online services", links: [["/telemedicine", "Telemedicine"], ["/pharmacy", "Pharmacy"], ["/lab-reports", "Lab Reports"], ["/ambulance", "Ambulance"]] },
  { title: "Resources", links: [["/blog", "Health Blog"], ["/health-tools", "Health Tools"], ["/symptom-checker", "Symptom Checker"], ["/vaccine-schedule", "Vaccine Schedule"], ["/insurance", "Insurance"], ["/blood-bank", "Blood Bank"]] },
  { title: "Hospital", links: [["/gallery", "Gallery"], ["/testimonials", "Testimonials"], ["/faq", "FAQ"], ["/careers", "Careers"], ["/emergency", "Emergency"]] },
  { title: "Legal", links: [["/privacy", "Privacy Policy"], ["/terms", "Terms & Conditions"]] },
];

function Sitemap() {
  return (
    <SiteShell>
      <PageHero eyebrow="All pages" title="Sitemap" breadcrumbs={[{ label: "Sitemap" }]} />
      <PageBody>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {sections.map((s) => (
            <div key={s.title}>
              <h3 className="font-bold text-xs uppercase tracking-widest text-primary mb-3">{s.title}</h3>
              <ul className="space-y-2 text-sm">
                {s.links.map(([to, label]) => (
                  <li key={to}><Link to={to} className="hover:text-primary">{label}</Link></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </PageBody>
    </SiteShell>
  );
}
