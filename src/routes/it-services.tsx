import { ArrowRight, Bot, Cloud, Code2, Cog, Layers, Layout, LifeBuoy, Smartphone } from "lucide-react";
import { Link, createFileRoute } from "@tanstack/react-router";

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { ProjectEnquiryForm } from "@/components/site/project-enquiry-form";
import { PageIntro, SiteShell } from "@/components/site/site-shell";
import { ArtCard } from "@/components/site/art-card";
import { company, itCapabilities, itFaqs, itIndustries, itProcess, itServices } from "@/lib/site-content";

export const Route = createFileRoute("/it-services")({
  component: ItServicesPage,
  head: () => ({
    meta: [
      { title: "IT & Software Development | Infogenify" },
      { name: "description", content: "Custom software, web and mobile apps, UI/UX design, APIs, AI and automation from Infogenify in Maharashtra, India." },
      { property: "og:title", content: "IT & Software Development | Infogenify" },
      { property: "og:description", content: "Turning ideas into powerful digital solutions — software, web, mobile, and AI built for your business." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://karyvian-sol-tech.lovable.app/it-services" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://karyvian-sol-tech.lovable.app/it-services" }],
  }),
});

const itIcons = [Cog, Layout, Layers, Smartphone, Code2, Cloud, Bot, LifeBuoy] as const;

function ItServicesPage() {
  return <SiteShell>
    <PageIntro eyebrow="IT & Software Development" title="Turning Ideas Into Powerful Digital Solutions." accent="Digital Solutions.">
      <p>Infogenify builds software, web platforms, and intelligent tools for startups, businesses, entrepreneurs, and organizations — from the first sketch to launch and beyond.</p>
      <div className="hero-actions mt-5">
        <Button asChild size="lg"><a href="#project-enquiry">Let’s Build Your Project <ArrowRight aria-hidden="true" /></a></Button>
        <Button asChild size="lg" variant="outline"><a href={`mailto:${company.contact.email}`}>Email the team</a></Button>
      </div>
    </PageIntro>

    <section className="section-band">
      <div className="site-container">
        <div className="section-heading">
          <span className="eyebrow">What we build</span>
          <h2>Software and digital solutions, end to end.</h2>
          <p>Start with the capability your project needs; combine them as your product grows.</p>
        </div>
        <div className="it-service-grid art-grid">
          {itServices.map((service, index) => {
            const Icon = itIcons[index % itIcons.length] ?? Cog;
            return <ArtCard
              key={service.title}
              art={`technology-${index + 1}`}
              title={service.title}
              description={service.description}
            >
              <span className="art-card-service-mark"><Icon size={18} aria-hidden="true" /> Digital capability</span>
            </ArtCard>;
          })}
        </div>
      </div>
    </section>

    <section className="section-band section-band-soft">
      <div className="site-container">
        <div className="section-heading">
          <span className="eyebrow">Technologies</span>
          <h2>Built with modern, proven tools.</h2>
          <p>We choose the stack that fits your product, not the other way round.</p>
        </div>
        <div className="capability-chip-row">
          {itCapabilities.map((capability) => <span className="capability-chip" key={capability}>{capability}</span>)}
        </div>
      </div>
    </section>

    <section className="section-band">
      <div className="site-container">
        <div className="section-heading">
          <span className="eyebrow">How we work</span>
          <h2>Our development process.</h2>
          <p>A clear path from first conversation to launched product.</p>
        </div>
        <ol className="numbered-list">
          {itProcess.map((phase, index) => <li key={phase.step}>
            <span className="step-number">{String(index + 1).padStart(2, "0")}</span>
            <div><strong>{phase.step}</strong><p>{phase.description}</p></div>
          </li>)}
        </ol>
      </div>
    </section>

    <section className="section-band section-band-soft">
      <div className="site-container two-column">
        <div>
          <span className="eyebrow">Who we build for</span>
          <h2 className="inner-title">Industries we serve.</h2>
          <p className="inner-intro">From first product to everyday operations, we adapt the build to your sector and your users.</p>
          <div className="capability-chip-row mt-4">
            {itIndustries.map((industry) => <span className="capability-chip" key={industry}>{industry}</span>)}
          </div>
        </div>
        <div className="notice-box">
          <p className="font-semibold">Project portfolio coming soon</p>
          <p className="mt-1 text-sm">We’ll showcase completed projects here as they wrap up. In the meantime, ask for a walkthrough of what we can build together during your scoping call.</p>
        </div>
      </div>
    </section>

    <section className="section-band">
      <div className="site-container">
        <div className="section-heading">
          <span className="eyebrow">Questions</span>
          <h2>Frequently asked questions.</h2>
        </div>
        <Accordion type="single" collapsible className="it-faq">
          {itFaqs.map((faq) => <AccordionItem key={faq.question} value={faq.question}>
            <AccordionTrigger>{faq.question}</AccordionTrigger>
            <AccordionContent>{faq.answer}</AccordionContent>
          </AccordionItem>)}
        </Accordion>
      </div>
    </section>

    <section className="section-band section-band-soft" id="project-enquiry">
      <div className="site-container contact-layout">
        <aside className="contact-sidebar">
          <h2 className="text-xl font-bold text-primary">Let’s Build Your Project.</h2>
          <p className="mt-3 text-sm text-muted-foreground">Describe your idea and we’ll set up a scoping conversation. Scope, timeline, and estimate are confirmed with you before development begins.</p>
          <p className="mt-3 text-sm text-muted-foreground">Prefer to talk first? Call or message us and we’ll walk through your requirements together.</p>
          <div className="mt-5 space-y-2 text-sm">
            <p><a className="font-medium underline-offset-4 hover:underline" href={company.contact.phoneHref}>{company.contact.phoneDisplay}</a></p>
            <p><a className="font-medium underline-offset-4 hover:underline" href={`mailto:${company.contact.email}`}>{company.contact.email}</a></p>
          </div>
          <Button asChild variant="outline" className="mt-4">
            <a href={company.contact.whatsappUrl} target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a>
          </Button>
          <Button asChild variant="ghost" className="mt-2"><Link to="/contact">Send a career or hiring enquiry instead <ArrowRight aria-hidden="true" /></Link></Button>
        </aside>
        <div>
          <section className="form-panel" aria-labelledby="project-enquiry-title">
            <h2 id="project-enquiry-title">Project enquiry</h2>
            <p className="text-sm text-muted-foreground">Share the essentials; we reply with next steps and a scoping call.</p>
            <ProjectEnquiryForm />
          </section>
        </div>
      </div>
    </section>
  </SiteShell>;
}
