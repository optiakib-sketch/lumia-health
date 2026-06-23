import { createFileRoute } from "@tanstack/react-router";
import { SiteShell } from "@/components/layout/SiteShell";
import { PageHero, PageBody } from "@/components/layout/PageShell";

export const Route = createFileRoute("/terms")({
  head: () => ({ meta: [{ title: "Terms & Conditions — LuminaHealth" }, { name: "description", content: "Terms governing use of the LuminaHealth website and patient services." }] }),
  component: Terms,
});

function Terms() {
  return (
    <SiteShell>
      <PageHero eyebrow="Legal" title="Terms & Conditions" breadcrumbs={[{ label: "Terms" }]} />
      <PageBody>
        <article className="prose max-w-3xl mx-auto opacity-80 space-y-4 text-sm leading-relaxed">
          <p>These Terms govern your access to and use of the LuminaHealth website, patient portal, and related services.</p>
          <h2 className="font-display text-lg font-bold mt-6">Medical disclaimer</h2>
          <p>Content on this website is for general information. It is not a substitute for professional medical advice, diagnosis, or treatment. Always consult a qualified healthcare provider.</p>
          <h2 className="font-display text-lg font-bold mt-6">Accounts</h2>
          <p>You are responsible for safeguarding your account credentials and for any activity under your account.</p>
          <h2 className="font-display text-lg font-bold mt-6">Payments & refunds</h2>
          <p>Payment terms are described at the point of booking. Refunds for cancellations are issued per our policy.</p>
          <h2 className="font-display text-lg font-bold mt-6">Limitation of liability</h2>
          <p>To the maximum extent permitted by law, LuminaHealth is not liable for indirect or consequential damages arising from website use.</p>
        </article>
      </PageBody>
    </SiteShell>
  );
}
