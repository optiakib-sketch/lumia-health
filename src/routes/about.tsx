import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteShell } from "@/components/layout/SiteShell";
import { PageHero, PageBody } from "@/components/layout/PageShell";
import { Award, Heart, ShieldCheck, Users, Sparkles, Eye, Target, Compass } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — LuminaHealth" },
      { name: "description", content: "25+ years of compassionate, world-class healthcare. JCIA accredited multi-specialty hospital." },
      { property: "og:title", content: "About LuminaHealth" },
    ],
  }),
  component: About,
});

function About() {
  return (
    <SiteShell>
      <PageHero
        eyebrow="About Us"
        title="25+ years of compassionate, world-class care."
        description="From a single clinic in 1998 to a 600-bed multi-specialty hospital network. Our mission has never changed: bring expert healthcare within reach of every community."
        breadcrumbs={[{ label: "About" }]}
      />
      <PageBody>
        <div className="grid md:grid-cols-3 gap-4 mb-12">
          {[
            { i: Target, t: "Mission", d: "Make world-class healthcare affordable and accessible for every patient who walks through our doors." },
            { i: Eye, t: "Vision", d: "Become South Asia's most trusted healthcare system — known for clinical excellence and human warmth." },
            { i: Compass, t: "Values", d: "Care. Compassion. Excellence. Integrity. These four words guide every decision we make." },
          ].map((b) => (
            <div key={b.t} className="bg-card border border-border rounded-2xl p-6">
              <b.i className="size-6 text-primary mb-3" />
              <h3 className="font-display text-xl font-bold">{b.t}</h3>
              <p className="text-sm opacity-70 mt-2 leading-relaxed">{b.d}</p>
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-10 items-center mb-16">
          <div>
            <h2 className="text-3xl font-display font-bold">Our story</h2>
            <p className="mt-4 text-foreground/70 leading-relaxed">
              In 1998, Dr. Rashid Khan opened a 20-bed clinic in Dhaka with a simple promise: every patient would be treated like family. Over the next 25 years, that promise grew into a network of three hospitals, 600 beds, and 150+ specialists serving 50,000+ patients annually.
            </p>
            <p className="mt-3 text-foreground/70 leading-relaxed">
              We invested in technology before it was fashionable, in compassion before it was branded, and in our staff before it was strategic. Today, LuminaHealth is JCIA accredited, ISO 9001:2015 certified, and one of the few hospitals in the region with a dedicated international patient desk.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {[
              { n: "50,000+", l: "Patients served / year" },
              { n: "150+", l: "Expert doctors" },
              { n: "600", l: "Inpatient beds" },
              { n: "30+", l: "Specialties" },
            ].map((s) => (
              <div key={s.l} className="bg-accent/50 rounded-2xl p-6 text-center">
                <div className="text-3xl font-display font-bold text-primary">{s.n}</div>
                <div className="text-xs uppercase tracking-wider opacity-60 mt-1">{s.l}</div>
              </div>
            ))}
          </div>
        </div>

        <h2 className="text-2xl font-display font-bold mb-6">Accreditations & recognition</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-12">
          {["JCIA Accredited", "ISO 9001:2015", "NABH Certified", "Green OT Certified"].map((b) => (
            <div key={b} className="bg-card border border-border rounded-2xl p-5 text-center">
              <Award className="size-8 text-primary mx-auto mb-3" />
              <div className="text-sm font-bold">{b}</div>
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-br from-primary to-primary-dark rounded-3xl p-10 text-white text-center">
          <h3 className="text-2xl font-display font-bold">Join our team</h3>
          <p className="opacity-90 mt-2">We're always looking for clinicians, technologists, and caregivers who share our values.</p>
          <Link to="/careers" className="inline-block mt-5 bg-white text-primary-dark px-6 py-2.5 rounded-full text-sm font-bold hover:bg-accent transition-colors">
            View open positions
          </Link>
        </div>
      </PageBody>
    </SiteShell>
  );
}
