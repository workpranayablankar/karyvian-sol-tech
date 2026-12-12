import { ArrowRight, Check } from "lucide-react";
import { Link, createFileRoute } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";
import { PageIntro, SiteShell } from "@/components/site/site-shell";
import { ArtCard } from "@/components/site/art-card";
import { recruitmentServices } from "@/lib/site-content";

export const Route = createFileRoute("/recruitment-support")({
  component: RecruitmentPage,
  head: () => ({
    meta: [
      { title: "Recruitment Support for Employers | Infogenify" },
      { name: "description", content: "Discuss hiring requirements and recruitment support separately with Infogenify in Maharashtra, India." },
      { property: "og:title", content: "Recruitment Support for Employers | Infogenify" },
      { property: "og:description", content: "Share your hiring requirements, roles, and timeline for a recruitment support discussion." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://karyvian-sol-tech.lovable.app/recruitment-support" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://karyvian-sol-tech.lovable.app/recruitment-support" }],
  }),
});

function RecruitmentPage() {
  return <SiteShell>
    <PageIntro eyebrow="For employers" title="Recruitment support, tailored to your hiring needs." accent="hiring needs.">
      <p>Recruitment support is a separate service from candidate career guidance. Start with your roles, hiring requirements, and expected timeline.</p>
    </PageIntro>
    <section className="content-section">
      <div className="site-container two-column">
        <div><h2>Begin with a clear brief.</h2><p>Every hiring need is different. Share the roles and number of openings, what you need support with, and when you hope to hire. The scope and terms can then be discussed before any engagement.</p><p>No vacancies, candidate availability, or hiring outcomes are implied by this enquiry page.</p><Button asChild className="mt-4"><Link to="/contact">Send an employer enquiry <ArrowRight aria-hidden="true" /></Link></Button></div>
        <div><h2>Useful details to include</h2><ul className="check-list">
          <li><Check aria-hidden="true" />Company and contact details</li>
          <li><Check aria-hidden="true" />Job roles and number of openings</li>
          <li><Check aria-hidden="true" />Hiring requirements and key preferences</li>
          <li><Check aria-hidden="true" />Expected recruitment timeline</li>
        </ul></div>
      </div>
    </section>
    <section className="section-band section-band-soft">
      <div className="site-container">
        <div className="section-heading">
          <span className="eyebrow">What we support</span>
          <h2>Recruitment support we can discuss.</h2>
          <p>The scope, terms, and engagement are agreed with you before any work begins.</p>
        </div>
        <div className="service-grid art-grid recruitment-art-grid">
          {recruitmentServices.map((service, index) => <ArtCard
            key={service.title}
            art={`recruitment-${index + 1}`}
            title={service.title}
            description={service.description}
          />)}
        </div>
        <div className="mt-8"><Button asChild><Link to="/contact">Send an employer enquiry <ArrowRight aria-hidden="true" /></Link></Button></div>
      </div>
    </section>
  </SiteShell>;
}