import { createFileRoute, notFound } from "@tanstack/react-router";
import { SiteShell } from "@/components/layout/SiteShell";
import { PageHero, PageBody } from "@/components/layout/PageShell";
import { blogPosts } from "@/lib/data/hospital";

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    const post = blogPosts.find((p) => p.slug === params.slug);
    if (!post) throw notFound();
    return { post };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.post.title} — LuminaHealth Blog` },
      { name: "description", content: loaderData?.post.excerpt },
      { property: "og:title", content: loaderData?.post.title },
    ],
  }),
  component: BlogPost,
});

function BlogPost() {
  const { post } = Route.useLoaderData();
  return (
    <SiteShell>
      <PageHero
        eyebrow={`${post.category} · ${post.readTime} min read`}
        title={post.title}
        description={`By ${post.author} · ${post.date}`}
        breadcrumbs={[{ label: "Blog", to: "/blog" }, { label: post.title.slice(0, 40) + "…" }]}
      />
      <PageBody>
        <article className="prose prose-lg max-w-3xl mx-auto">
          <p className="text-lg leading-relaxed opacity-90">{post.excerpt}</p>
          <p className="mt-6 leading-relaxed opacity-80">
            Maintaining good health is a daily practice, not a one-time event. Small, consistent choices — what we eat, how we move, when we sleep — compound over months and years into dramatically better outcomes. In this article, our team walks you through evidence-based habits that any adult can adopt this week.
          </p>
          <h2 className="font-display text-2xl font-bold mt-8 mb-3">Why this matters</h2>
          <p className="leading-relaxed opacity-80">Chronic disease is now the leading cause of preventable death globally. The good news: most of the risk factors are within your control. From cardiovascular health to metabolic resilience, the levers are remarkably similar.</p>
          <h2 className="font-display text-2xl font-bold mt-8 mb-3">Five habits to start this week</h2>
          <ol className="space-y-2 opacity-80">
            <li>Walk 30 minutes a day — split into two sessions if needed.</li>
            <li>Drink 2.5 liters of water daily; replace one sugary drink with water.</li>
            <li>Sleep 7–8 hours; same bedtime, same wake time, weekends included.</li>
            <li>Eat one serving of leafy greens per day.</li>
            <li>Take 5 minutes to breathe deeply — morning and evening.</li>
          </ol>
          <div className="mt-10 p-5 bg-accent/40 rounded-2xl text-sm">
            <strong>Medical disclaimer:</strong> This article is for general information. For personalized advice, consult a qualified medical professional.
          </div>
        </article>
      </PageBody>
    </SiteShell>
  );
}
