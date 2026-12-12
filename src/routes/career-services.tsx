import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { Link, createFileRoute } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";
import { PageIntro, SiteShell } from "@/components/site/site-shell";
import { PlanModal } from "@/components/site/plan-modal";
import { ArtCard } from "@/components/site/art-card";
import { careerDisclaimer, careerServices, interviewGoal, packages } from "@/lib/site-content";

export const Route = createFileRoute("/career-services")({
  component: CareerServicesPage,
  head: () => ({
    meta: [
      { title: "Career Services & Example Pricing | Infogenify" },
      { name: "description", content: "Explore resume, profile, interview, career guidance, and job-search services with example packages from Infogenify." },
      { property: "og:title", content: "Career Services & Example Pricing | Infogenify" },
      { property: "og:description", content: "Practical support for your resume, professional profile, interviews, and job search." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://karyvian-sol-tech.lovable.app/career-services" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://karyvian-sol-tech.lovable.app/career-services" }],
  }),
});

function CareerServicesPage() {
  const [selectedPlan, setSelectedPlan] = useState<(typeof packages)[number] | null>(null);
  const [planModalOpen, setPlanModalOpen] = useState(false);

  function openPlan(plan: (typeof packages)[number]) {
    setSelectedPlan(plan);
    setPlanModalOpen(true);
  }

  return <SiteShell>
    <PageIntro eyebrow="Career services" title="Practical support for your next step." accent="next step.">
      <p>Choose focused help for the part of your career journey you’re working on. We’ll confirm the scope, deliverables, price, and timing before you begin.</p>
    </PageIntro>
    <section className="content-section">
      <div className="site-container service-detail-list art-detail-grid">
        {careerServices.map((service, index) => <ArtCard
          key={service.title}
          art={`career-detail-${index + 1}`}
          title={service.title}
          description={service.description}
          className="service-detail-card"
        >
          <ul className="check-list">{service.deliverables.map((deliverable) => <li key={deliverable}><Check aria-hidden="true" />{deliverable}</li>)}</ul>
        </ArtCard>)}
        </div>
        <div className="notice-box mt-6">
          <p className="font-semibold">{interviewGoal.headline}</p>
          <p className="mt-1 text-sm">{interviewGoal.detail}</p>
        </div>
    </section>
    <section className="section-band section-band-soft">
      <div className="site-container">
        <div className="section-heading"><span className="eyebrow">Career consulting plans</span><h2>Pick a plan, see everything it covers.</h2><p>Open any plan to review the full details, then continue to payment when you’re ready.</p></div>
        <div className="pricing-grid">{packages.map((item, index) => <article className={`price-item${index === 1 ? " price-item-featured" : ""}`} key={item.name}>
          {index === 1 ? <span className="plan-badge">Recommended</span> : null}
          <h3>{item.name}</h3><p className="mt-2 text-sm text-muted-foreground">{item.audience}</p>
          <p className="price-amount">₹{item.price.toLocaleString("en-IN")}</p>
          <ul className="check-list">{item.includes.map((detail) => <li key={detail}><Check aria-hidden="true" />{detail}</li>)}</ul>
          <Button onClick={() => openPlan(item)}>View full details <ArrowRight aria-hidden="true" /></Button>
          <Link className="price-aside-link" to="/contact">Prefer to ask first? Send an enquiry.</Link>
        </article>)}</div>
        <p className="notice-box mt-5">Each plan is a one-time payment. Final scope, deliverables, and timing are confirmed with you before you pay. {careerDisclaimer}</p>
      </div>
    </section>
    <PlanModal plan={selectedPlan} open={planModalOpen} onOpenChange={setPlanModalOpen} />
  </SiteShell>;
}