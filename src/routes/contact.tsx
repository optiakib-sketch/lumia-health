import { createFileRoute } from "@tanstack/react-router";
import { SiteShell } from "@/components/layout/SiteShell";
import { PageHero, PageBody } from "@/components/layout/PageShell";
import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — LuminaHealth" },
      { name: "description", content: "Get in touch. 24/7 hotline, email, WhatsApp, and visit our hospitals in Dhaka, Chittagong and Sylhet." },
    ],
  }),
  component: Contact,
});

function Contact() {
  return (
    <SiteShell>
      <PageHero eyebrow="Get in touch" title="Contact us" breadcrumbs={[{ label: "Contact" }]} />
      <PageBody>
        <div className="grid lg:grid-cols-2 gap-8">
          <div className="space-y-4">
            {[
              { i: Phone, t: "24/7 hotline", d: "10678" },
              { i: Mail, t: "Email", d: "care@luminahealth.com" },
              { i: MessageCircle, t: "WhatsApp", d: "+880 17 0000 0000" },
              { i: MapPin, t: "Main hospital", d: "Banani, Road 11, Dhaka 1213" },
            ].map((c) => (
              <div key={c.t} className="bg-card border border-border rounded-2xl p-5 flex gap-4">
                <div className="grid size-10 place-items-center rounded-xl bg-accent text-primary-dark shrink-0"><c.i className="size-5" /></div>
                <div>
                  <div className="text-xs uppercase tracking-widest opacity-60 font-bold">{c.t}</div>
                  <div className="font-bold mt-0.5">{c.d}</div>
                </div>
              </div>
            ))}
            <div className="bg-gradient-to-br from-accent/40 to-background rounded-2xl p-5 aspect-video grid place-items-center">
              <div className="text-center opacity-60">
                <MapPin className="size-8 mx-auto mb-2 text-primary" />
                <div className="text-sm font-bold">Map preview</div>
                <div className="text-xs">Google Maps embedded in production</div>
              </div>
            </div>
          </div>
          <div className="bg-card border border-border rounded-2xl p-6">
            <h2 className="font-display text-xl font-bold mb-4">Send us a message</h2>
            <form className="space-y-3">
              <input placeholder="Full name" className="w-full px-4 py-3 rounded-xl bg-background border border-border focus:outline-none focus:border-primary text-sm" />
              <input placeholder="Phone" className="w-full px-4 py-3 rounded-xl bg-background border border-border focus:outline-none focus:border-primary text-sm" />
              <input placeholder="Email" type="email" className="w-full px-4 py-3 rounded-xl bg-background border border-border focus:outline-none focus:border-primary text-sm" />
              <select className="w-full px-4 py-3 rounded-xl bg-background border border-border focus:outline-none focus:border-primary text-sm">
                <option>General inquiry</option>
                <option>Appointment</option>
                <option>Billing & insurance</option>
                <option>Feedback / complaint</option>
              </select>
              <textarea rows={4} placeholder="How can we help?" className="w-full px-4 py-3 rounded-xl bg-background border border-border focus:outline-none focus:border-primary text-sm resize-none" />
              <button type="button" className="w-full bg-primary text-white py-3 rounded-xl font-bold hover:bg-primary-dark transition-colors">Send message</button>
              <div className="text-xs text-center opacity-50">We respond within 24 hours.</div>
            </form>
          </div>
        </div>
      </PageBody>
    </SiteShell>
  );
}
