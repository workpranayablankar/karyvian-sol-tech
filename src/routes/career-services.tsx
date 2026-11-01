import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { Link, createFileRoute } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";
import { PageIntro, SiteShell } from "@/components/site/site-shell";
import { PlanModal } from "@/components/site/plan-modal";
import { careerDisclaimer, careerServices, interviewGoal, packages } from "@/lib/site-content";

export const Route = createFileRoute("/career-services")({
  component: CareerServicesPage,
  head: () => ({
    meta: [
      { title: "Career Services & Example Pricing | Karyvian Solutions" },
      { name: "description", content: "Explore resume, profile, interview, career guidance, and job-search services with example packages from Karyvian Solutions." },
      { property: "og:title", content: "Career Services & Example Pricing | Karyvian Solutions" },
      { property: "og:description", content: "Practical support for your resume, professional profile, interviews, and job search." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://karyvian-sol-tech.lovable.app/career-services" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://karyvian-sol-tech.lovable.app/career-services" }],
  }),
});

function CareerServicesPage() {
  return <SiteShell>
    <PageIntro eyebrow="Career services" title="Practical support for your next step.">
      <p>Choose focused help for the part of your career journey you’re working on. We’ll confirm the scope, deliverables, price, and timing before you begin.</p>
    </PageIntro>
    <section className="content-section">
      <div className="site-container service-detail-list">
        {careerServices.map((service) => <article className="service-detail" key={service.title}>
          <h2>{service.title}</h2><p>{service.description}</p>
          <ul className="check-list">{service.deliverables.map((deliverable) => <li key={deliverable}><Check aria-hidden="true" />{deliverable}</li>)}</ul>
        </article>)}
        </div>
        <div className="notice-box mt-6">
          <p className="font-semibold">{interviewGoal.headline}</p>
          <p className="mt-1 text-sm">{interviewGoal.detail}</p>
        </div>
    </section>
    <section className="section-band section-band-soft">
      <div className="site-container">
        <div className="section-heading"><span className="eyebrow">Example pricing</span><h2>Packages to start a conversation.</h2><p>These initial examples help set expectations; final price and service details are confirmed before purchase.</p></div>
        <div className="pricing-grid">{packages.map((item, index) => <article className={`price-item${index === 1 ? " price-item-featured" : ""}`} key={item.name}>
          <h3>{item.name}</h3><p className="mt-2 text-sm text-muted-foreground">{item.service}</p>
          <p className="price-amount">₹{item.price.toLocaleString("en-IN")}</p><p className="text-sm text-muted-foreground">{item.description}</p>
          <ul className="check-list">{item.includes.map((detail) => <li key={detail}><Check aria-hidden="true" />{detail}</li>)}</ul>
          <Button asChild><Link to="/contact">Enquire about this package <ArrowRight aria-hidden="true" /></Link></Button>
        </article>)}</div>
        <p className="notice-box mt-5">Pricing and scope are examples and subject to confirmation before purchase. Turnaround, revisions, and deliverables will be agreed individually before payment. {careerDisclaimer}</p>
      </div>
    </section>
  </SiteShell>;
}