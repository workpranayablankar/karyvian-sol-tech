import { useState } from "react";
import { ArrowDown, ArrowRight, Check, Compass, FileText, MessagesSquare } from "lucide-react";
import { Link, createFileRoute } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";
import { PageIntro, SiteShell } from "@/components/site/site-shell";
import { PlanModal } from "@/components/site/plan-modal";
import { ArtCard } from "@/components/site/art-card";
import careerGuidanceImage from "@/assets/career-guidance.jpg";
import { careerDisclaimer, careerServices, company, interviewGoal, packages } from "@/lib/site-content";

export const Route = createFileRoute("/")({
  component: HomePage,
  head: () => ({
    meta: [
      { title: "Infogenify | Career guidance in Maharashtra" },
      { name: "description", content: "Practical career services and recruitment support from Infogenify in Maharashtra, India." },
      { property: "og:title", content: "Infogenify | Career guidance in Maharashtra" },
      { property: "og:description", content: "Practical career services and recruitment support from Infogenify in Maharashtra, India." },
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
        <div className="hero-backdrop" aria-hidden="true" />
        <div className="site-container hero-grid">
          <div className="hero-copy">
            <span className="eyebrow">Career support, made personal</span>
            <h1 className="hero-title">Make your next career move with <span className="gradient-text">clarity.</span></h1>
            <p className="hero-description">
              Practical guidance for your resume, professional profile, interviews, and job search—built around where you want to go.
            </p>
            <p className="hero-promise">{company.promise}</p>
            <div className="hero-actions">
              <Button asChild size="lg" className="hero-primary-action"><Link to="/contact">Start an enquiry <ArrowRight aria-hidden="true" /></Link></Button>
              <Button asChild size="lg" variant="outline" className="hero-secondary-action"><Link to="/contact">Book a session</Link></Button>
            </div>
            <Link className="hero-text-link" to="/career-services">Explore career services <ArrowRight aria-hidden="true" /></Link>
            <p className="hero-location">{company.strapline} <span aria-hidden="true">·</span> Based in {company.location}</p>
          </div>
          <div className="hero-visual">
            <img className="hero-photo" src={careerGuidanceImage} alt="A career guidance conversation in a bright, welcoming workspace" fetchPriority="high" />
            <div className="photo-caption">
              <span className="caption-icon"><Compass size={20} aria-hidden="true" /></span>
              <span><strong className="block text-sm">A clearer next step</strong><span className="text-xs">Guidance shaped around your goals</span></span>
            </div>
            <span className="hero-photo-index">01 / A more intentional next step</span>
          </div>
        </div>
        <div className="site-container hero-bottom-row">
          <div className="benefit-strip" aria-label="Our commitments">
            <div className="benefit-item"><Check className="benefit-icon" size={20} aria-hidden="true" /> Practical, focused support</div>
            <div className="benefit-item"><Check className="benefit-icon" size={20} aria-hidden="true" /> Clear deliverables before you begin</div>
            <div className="benefit-item"><Check className="benefit-icon" size={20} aria-hidden="true" /> No job or placement promises</div>
          </div>
          <a className="hero-scroll-cue" href="#career-services">Scroll to explore <ArrowDown aria-hidden="true" /></a>
        </div>
      </section>

      <section id="career-services" className="section-band">
        <div className="site-container">
          <div className="section-heading">
            <span className="eyebrow">Career services</span>
            <h2>Support for the steps that move you forward.</h2>
            <p>Choose focused help for a specific challenge or start with a conversation about your goals.</p>
          </div>
          <div className="service-grid art-grid">
            {careerServices.map((service, index) => {
              const serviceIcons = [FileText, MessagesSquare, Compass] as const;
              const Icon = serviceIcons[index % serviceIcons.length] ?? FileText;
              return <ArtCard
                key={service.title}
                art={`career-${index + 1}`}
                title={service.title}
                description={service.description}
                to="/career-services"
                cta="Explore service"
              >
                <span className="art-card-service-mark"><Icon size={18} aria-hidden="true" /> Career development</span>
              </ArtCard>;
            })}
          </div>
          <div className="mt-8"><Button asChild variant="outline"><Link to="/career-services">See all services and pricing <ArrowRight aria-hidden="true" /></Link></Button></div>
          <div className="notice-box interview-callout mt-6">
            <p className="font-semibold">{interviewGoal.headline}</p>
            <p className="mt-1 text-sm">{interviewGoal.detail}</p>
          </div>
        </div>
      </section>

      <section className="section-band process-section">
        <div className="site-container two-column">
          <div>
            <span className="eyebrow">A thoughtful process</span>
            <h2 className="inner-title">Make the next step feel manageable.</h2>
            <p className="inner-intro">Start with your situation. Agree on the support and deliverables. Move forward with practical feedback you can use.</p>
            <Button asChild className="mt-6"><Link to="/contact">Tell us what you need <ArrowRight aria-hidden="true" /></Link></Button>
          </div>
          <ol className="process-card-grid">
            <li><span className="process-card-number">01</span><strong>Share your goals</strong><p>Tell us where you are now and what kind of support would help.</p></li>
            <li><span className="process-card-number">02</span><strong>Agree on the scope</strong><p>Confirm the service, price, timing, and deliverables before payment.</p></li>
            <li><span className="process-card-number">03</span><strong>Work through the plan</strong><p>Receive focused guidance for your chosen career step.</p></li>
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
              <Button variant="outline" className="mt-5" onClick={() => openPlan(item)}>See full details <ArrowRight aria-hidden="true" /></Button>
            </article>)}
          </div>
          <p className="notice-box mt-5">Each plan is a one-time payment, confirmed with you before you pay. {careerDisclaimer}</p>
        </div>
      </section>

      <section className="section-band audience-section">
        <div className="site-container">
          <div className="section-heading">
            <span className="eyebrow">Who we help</span>
            <h2>Support shaped around where you are.</h2>
            <p>Explore the right conversation for your career stage or business needs.</p>
          </div>
          <div className="audience-grid">
            <ArtCard art="audience-students" tag="For Students & Freshers" title="Start with a stronger foundation." description="Get practical help with your resume, career direction, and first job-search steps." to="/career-services" cta="Explore career services" />
            <ArtCard art="audience-professionals" tag="For Working Professionals" title="Make your experience easier to see." description="Refine how you present your experience and prepare for the next opportunity." to="/career-services" cta="Explore career services" />
            <ArtCard art="audience-companies" tag="For Companies" title="Build the team and tools you need." description="Discuss recruitment support or software and digital technology requirements." to="/recruitment-support" cta="Explore business support" />
          </div>
          <div className="audience-secondary-link"><Link to="/it-services">Looking for IT & Software Development? Explore that team <ArrowRight aria-hidden="true" /></Link></div>
        </div>
      </section>

      <section className="section-band section-band-soft division-section">
        <div className="site-container">
          <div className="section-heading">
            <span className="eyebrow">Beyond career services</span>
            <h2>People, business, and technology.</h2>
            <p>Explore the separate support available to employers and growing teams.</p>
          </div>
          <div className="division-grid">
            <ArtCard art="division-recruitment" tag="Recruitment Support" title="A thoughtful approach to hiring." description="Tell us about your hiring requirements and timeline. We’ll discuss whether the support you need is a fit." to="/recruitment-support" cta="Explore recruitment support" />
            <ArtCard art="division-technology" tag="IT & Software Development" title="Turning ideas into powerful digital solutions." description="Custom software, web and mobile applications, UI/UX design, APIs, and AI-powered tools for startups and businesses." to="/it-services" cta="Explore IT & Software" />
          </div>
        </div>
      </section>

      <section className="final-cta-section">
        <div className="site-container final-cta-inner">
          <div><span className="eyebrow">Your next step starts here</span><h2>Ready for your next <span className="gradient-text">step?</span></h2></div>
          <div className="final-cta-actions">
            <Button asChild size="lg" className="cta-primary-action"><Link to="/contact">Start an enquiry <ArrowRight aria-hidden="true" /></Link></Button>
            <Button asChild size="lg" variant="outline" className="cta-secondary-action"><Link to="/contact">Book a session</Link></Button>
            <a className="final-cta-email" href={`mailto:${company.contact.email}`}>Prefer email? Contact support</a>
          </div>
        </div>
      </section>
      <PlanModal plan={selectedPlan} open={planModalOpen} onOpenChange={setPlanModalOpen} />
    </SiteShell>
  );
}