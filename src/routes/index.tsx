import { useState } from "react";
import { ArrowRight, Check, Compass, FileText, MessagesSquare } from "lucide-react";
import { Link, createFileRoute } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";
import { PageIntro, SiteShell } from "@/components/site/site-shell";
import { PlanModal } from "@/components/site/plan-modal";
import careerGuidanceImage from "@/assets/career-guidance.jpg";
import { careerDisclaimer, careerServices, company, interviewGoal, itServices, packages } from "@/lib/site-content";

export const Route = createFileRoute("/")({
  component: HomePage,
  head: () => ({
    meta: [
      { title: "Karyvian Solutions | Career guidance in Maharashtra" },
      { name: "description", content: "Practical career services and recruitment support from Karyvian Solutions in Maharashtra, India." },
      { property: "og:title", content: "Karyvian Solutions | Career guidance in Maharashtra" },
      { property: "og:description", content: "Practical career services and recruitment support from Karyvian Solutions in Maharashtra, India." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://karyvian-sol-tech.lovable.app/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://karyvian-sol-tech.lovable.app/" }],
  }),
});

function HomePage() {
  const [selectedPlan, setSelectedPlan] = useState<(typeof packages)[number] | null>(null);
  const [planModalOpen, setPlanModalOpen] = useState(false);

  function openPlan(plan: (typeof packages)[number]) {
    setSelectedPlan(plan);
    setPlanModalOpen(true);
  }

  return (
    <SiteShell>
      <section className="hero-section">
        <div className="site-container hero-grid">
          <div>
            <span className="eyebrow">Career support, made personal</span>
            <h1 className="hero-title">Make your next career move with clarity.</h1>
            <p className="hero-description">
              Practical guidance for your resume, professional profile, interviews, and job search—built around where you want to go.
            </p>
            <p className="mt-3 text-sm font-medium text-primary">{company.promise}</p>
            <div className="hero-actions">
              <Button asChild size="lg"><Link to="/career-services">Explore career services <ArrowRight aria-hidden="true" /></Link></Button>
              <Button asChild size="lg" variant="outline"><Link to="/contact">Start an enquiry</Link></Button>
            </div>
            <p className="mt-4 text-sm text-muted-foreground">{company.strapline} · Based in {company.location}</p>
          </div>
          <div className="hero-visual">
            <img className="hero-photo" src={careerGuidanceImage} alt="A career guidance conversation in a bright, welcoming workspace" fetchPriority="high" />
            <div className="photo-caption">
              <span className="caption-icon"><Compass size={20} aria-hidden="true" /></span>
              <span><strong className="block text-sm">A clearer next step</strong><span className="text-xs text-muted-foreground">Guidance shaped around your goals</span></span>
            </div>
          </div>
        </div>
      </section>

      <section className="site-container" aria-label="How we support you">
        <div className="benefit-strip">
          <div className="benefit-item"><Check className="benefit-icon" size={20} aria-hidden="true" /> Practical, focused support</div>
          <div className="benefit-item"><Check className="benefit-icon" size={20} aria-hidden="true" /> Clear deliverables before you begin</div>
          <div className="benefit-item"><Check className="benefit-icon" size={20} aria-hidden="true" /> No job or placement promises</div>
        </div>
      </section>

      <section className="section-band">
        <div className="site-container">
          <div className="section-heading">
            <span className="eyebrow">Career services</span>
            <h2>Support for the steps that move you forward.</h2>
            <p>Choose focused help for a specific challenge or start with a conversation about your goals.</p>
          </div>
          <div className="service-grid">
            {careerServices.map((service, index) => {
              const serviceIcons = [FileText, MessagesSquare, Compass] as const;
              const Icon = serviceIcons[index % serviceIcons.length] ?? FileText;
              return <article className="service-item" key={service.title}>
                <span className="service-icon"><Icon size={21} aria-hidden="true" /></span>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <Link to="/career-services">Explore service <ArrowRight size={16} aria-hidden="true" /></Link>
              </article>;
            })}
          </div>
          <div className="mt-8"><Button asChild variant="outline"><Link to="/career-services">See all services and pricing <ArrowRight aria-hidden="true" /></Link></Button></div>
          <div className="notice-box mt-6">
            <p className="font-semibold">{interviewGoal.headline}</p>
            <p className="mt-1 text-sm">{interviewGoal.detail}</p>
          </div>
        </div>
      </section>

      <section className="section-band section-band-soft">
        <div className="site-container two-column">
          <div>
            <span className="eyebrow">A thoughtful process</span>
            <h2 className="inner-title">Make the next step feel manageable.</h2>
            <p className="inner-intro">Start with your situation. Agree on the support and deliverables. Move forward with practical feedback you can use.</p>
            <Button asChild className="mt-6"><Link to="/contact">Tell us what you need <ArrowRight aria-hidden="true" /></Link></Button>
          </div>
          <ol className="numbered-list">
            <li><span className="step-number">01</span><div><strong>Share your goals</strong><p>Tell us where you are now and what kind of support would help.</p></div></li>
            <li><span className="step-number">02</span><div><strong>Agree on the scope</strong><p>Confirm the service, price, timing, and deliverables before payment.</p></div></li>
            <li><span className="step-number">03</span><div><strong>Work through the plan</strong><p>Receive focused guidance for your chosen career step.</p></div></li>
          </ol>
        </div>
      </section>

      <section className="section-band">
        <div className="site-container">
          <div className="section-heading">
            <span className="eyebrow">Career consulting plans</span>
            <h2>Pick a plan, see everything it covers.</h2>
            <p>Open any plan for the full details, then continue to payment when you’re ready.</p>
          </div>
          <div className="pricing-grid">
            {packages.map((item, index) => <article className={`price-item${index === 1 ? " price-item-featured" : ""}`} key={item.name}>
              {index === 1 ? <span className="plan-badge">Recommended</span> : null}
              <h3>{item.name}</h3><p className="mt-2 text-sm text-muted-foreground">{item.audience}</p>
              <p className="price-amount">₹{item.price.toLocaleString("en-IN")}</p>
              <Button variant="outline" className="mt-5" onClick={() => openPlan(item)}>See full details</Button>
            </article>)}
          </div>
          <p className="notice-box mt-5">Each plan is a one-time payment, confirmed with you before you pay. {careerDisclaimer}</p>
        </div>
      </section>

      <section className="section-band section-band-soft">
        <div className="site-container">
          <div className="section-heading">
            <span className="eyebrow">IT & Software Development</span>
            <h2>Turning ideas into powerful digital solutions.</h2>
            <p>Custom software, web and mobile applications, UI/UX design, APIs, and AI-powered tools for startups and businesses.</p>
          </div>
          <div className="service-grid">
            {itServices.slice(0, 4).map((service) => <article className="service-item" key={service.title}>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </article>)}
          </div>
          <div className="mt-8"><Button asChild variant="outline"><Link to="/it-services">Explore IT & Software Development <ArrowRight aria-hidden="true" /></Link></Button></div>
        </div>
      </section>

      <section className="section-band">
        <div className="site-container trust-band">
          <div><span className="eyebrow">For growing teams</span><h2>Recruitment support, as a separate service.</h2></div>
          <div><p className="text-sm">Tell us about your hiring requirements and timeline. We’ll discuss whether the support you need is a fit.</p><Button asChild variant="secondary" className="mt-4"><Link to="/recruitment-support">Explore recruitment support <ArrowRight aria-hidden="true" /></Link></Button></div>
        </div>
      </section>
      <PlanModal plan={selectedPlan} open={planModalOpen} onOpenChange={setPlanModalOpen} />
    </SiteShell>
  );
}