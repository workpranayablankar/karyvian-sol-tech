import { createFileRoute } from "@tanstack/react-router";

import { PageIntro, SiteShell } from "@/components/site/site-shell";

export const Route = createFileRoute("/terms")({
  component: TermsPage,
  head: () => ({
    meta: [
      { title: "Terms of Service (Draft) | Karyvian Solutions" },
      { name: "description", content: "Draft service terms for Karyvian Solutions career services and employer recruitment enquiries, pending owner and legal review." },
      { property: "og:title", content: "Terms of Service (Draft) | Karyvian Solutions" },
      { property: "og:description", content: "Review draft terms for service scope, payment confirmation, and career-service limitations." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://verified-talent-site.lovable.app/terms" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://verified-talent-site.lovable.app/terms" }],
  }),
});

function TermsPage() {
  return <SiteShell>
    <PageIntro eyebrow="Information" title="Terms of service"><span className="policy-draft">Draft — owner review required</span></PageIntro>
    <section className="content-section"><div className="site-container max-w-3xl">
      <p className="notice-box">This draft is not a final contract or legal opinion. The owner should review it with a qualified adviser, complete the missing commercial details, and approve it before relying on it.</p>
      <h2>Enquiries and service agreements</h2><p>Submitting an enquiry does not itself create a paid service agreement. The service, scope, deliverables, timing, price, payment arrangements, and any applicable revisions should be confirmed with you in writing before payment or work begins.</p>
      <h2>Example prices</h2><p>Prices shown on the career-services page are initial examples. They are subject to confirmation and are not a final offer until the scope and price are agreed before purchase.</p>
      <h2>Career support</h2><p>Career services provide guidance and preparation support. Hiring decisions depend on candidates, employers, qualifications, experience, and other circumstances. Karyvian Solutions does not guarantee interviews, employment, salary, selection, or placement.</p>
      <h2>Recruitment support</h2><p>Recruitment support is discussed separately with employers. An enquiry does not confirm availability of candidates, a vacancy, or a hiring outcome.</p>
      <h2>Owner review needed</h2><p>Governing law, dispute handling, intellectual property, service limitations, and any additional terms must be reviewed and completed by the owner before this draft is published as final.</p>
    </div></section>
  </SiteShell>;
}