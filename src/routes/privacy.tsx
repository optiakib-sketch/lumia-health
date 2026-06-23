import { createFileRoute } from "@tanstack/react-router";
import { SiteShell } from "@/components/layout/SiteShell";
import { PageHero, PageBody } from "@/components/layout/PageShell";

export const Route = createFileRoute("/privacy")({
  head: () => ({ meta: [{ title: "Privacy Policy — LuminaHealth" }, { name: "description", content: "How we collect, use, and protect your personal and medical data." }] }),
  component: Privacy,
});

function Privacy() {
  return (
    <SiteShell>
      <PageHero eyebrow="Legal" title="Privacy Policy" breadcrumbs={[{ label: "Privacy" }]} />
      <PageBody>
        <article className="prose max-w-3xl mx-auto opacity-80 space-y-4 text-sm leading-relaxed">
          <p>LuminaHealth ("we", "us", "our") is committed to protecting your privacy. This policy explains how we collect, use, store and protect personal and health information.</p>
          <h2 className="font-display text-lg font-bold mt-6">Information we collect</h2>
          <p>Personal identifiers (name, date of birth, contact details), health information (medical history, lab results, prescriptions), and usage data when you interact with our website or patient portal.</p>
          <h2 className="font-display text-lg font-bold mt-6">How we use it</h2>
          <p>To provide medical care, communicate with you about appointments and results, process payments, comply with legal obligations, and improve our services.</p>
          <h2 className="font-display text-lg font-bold mt-6">Data security</h2>
          <p>All patient data is encrypted at rest and in transit using AES-256. Access is role-based and audited. We comply with applicable health data regulations.</p>
          <h2 className="font-display text-lg font-bold mt-6">Your rights</h2>
          <p>You can request a copy of your data, ask for corrections, or request deletion (subject to legal retention requirements). Contact our privacy officer at privacy@luminahealth.com.</p>
        </article>
      </PageBody>
    </SiteShell>
  );
}
