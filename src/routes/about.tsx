import { ArrowRight, Check } from "lucide-react";
import { Link, createFileRoute } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";
import { PageIntro, SiteShell } from "@/components/site/site-shell";
import { company } from "@/lib/site-content";

export const Route = createFileRoute("/about")({
  component: AboutPage,
  head: () => ({
    meta: [
      { title: "About Karyvian Solutions | Career-first support" },
      { name: "description", content: "Learn about Karyvian Solutions, a Maharashtra-based business focused on practical career services." },
      { property: "og:title", content: "About Karyvian Solutions" },
      { property: "og:description", content: "Career services first, with recruitment support as a separate offering." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://verified-talent-site.lovable.app/about" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://verified-talent-site.lovable.app/about" }],
  }),
});

function AboutPage() {
  return <SiteShell>
    <PageIntro eyebrow="About Karyvian" title="People. Business. Technology.">
      <p>Karyvian Solutions is based in {company.location}. Career services are the primary focus, with recruitment support offered separately to employers.</p>
    </PageIntro>
    <section className="content-section">
      <div className="site-container two-column">
        <div><span className="eyebrow">Our focus</span><h2>Practical guidance, centered on people.</h2><p>Career decisions can feel complex. Our services are designed to help people present their experience clearly, prepare thoughtfully, and choose useful next steps.</p><p>For employers, recruitment support starts with understanding the roles, requirements, and expected timeline before agreeing on a scope.</p></div>
        <div><h2>What you can expect</h2><ul className="check-list">
          <li><Check aria-hidden="true" />A clear conversation about your needs</li>
          <li><Check aria-hidden="true" />Scope, price, and timing agreed before payment</li>
          <li><Check aria-hidden="true" />Career guidance without placement guarantees</li>
          <li><Check aria-hidden="true" />Candidate and employer enquiries handled separately</li>
        </ul></div>
      </div>
      <div className="site-container mt-12"><Button asChild><Link to="/career-services">Explore career services <ArrowRight aria-hidden="true" /></Link></Button></div>
    </section>
  </SiteShell>;
}