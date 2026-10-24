import { Link, createFileRoute } from "@tanstack/react-router";

import { PageIntro, SiteShell } from "@/components/site/site-shell";

export const Route = createFileRoute("/cancellation")({
  component: CancellationPage,
  head: () => ({
    meta: [
      { title: "Cancellation & Refunds (Draft) | Karyvian Solutions" },
      { name: "description", content: "Draft cancellation and refund information for Karyvian Solutions services; final terms require owner review." },
      { property: "og:title", content: "Cancellation & Refunds (Draft) | Karyvian Solutions" },
      { property: "og:description", content: "Review proposed cancellation and refund terms before booking a Karyvian Solutions service." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://verified-talent-site.lovable.app/cancellation" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://verified-talent-site.lovable.app/cancellation" }],
  }),
});

function CancellationPage() {
  return <SiteShell>
    <PageIntro eyebrow="Information" title="Cancellation & refunds"><span className="policy-draft">Draft — owner review required</span></PageIntro>
    <section className="content-section"><div className="site-container max-w-3xl">
      <p className="notice-box">No cancellation window or refund entitlement has been confirmed for this draft. The owner must approve specific terms before accepting payment or representing this as a final policy.</p>
      <h2>Before payment</h2><p>Please confirm the service scope, deliverables, price, timing, and cancellation or refund arrangements directly with Karyvian Solutions before making a payment. The example packages on this website are subject to confirmation.</p>
      <h2>Requesting a change or cancellation</h2><p>If you have an existing service arrangement, use the <Link className="text-link !mt-0 !inline" to="/contact">contact page</Link> to explain your request. The applicable terms must be confirmed in the written agreement for your service.</p>
      <h2>Owner review needed</h2><p>The owner should define how cancellation requests are made, any applicable deadlines or fees, how refunds are calculated and issued, and how to handle work already completed. These terms have not been invented here.</p>
    </div></section>
  </SiteShell>;
}