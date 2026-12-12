import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Link, createFileRoute } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";
import { EnquiryForm } from "@/components/site/enquiry-form";
import { PageIntro, SiteShell } from "@/components/site/site-shell";
import { company } from "@/lib/site-content";

export const Route = createFileRoute("/contact")({
  component: ContactPage,
  head: () => ({
    meta: [
      { title: "Contact Infogenify | Send an enquiry" },
      { name: "description", content: "Send a private candidate or employer enquiry to Infogenify. Share what support you need and the team can follow up." },
      { property: "og:title", content: "Contact Infogenify" },
      { property: "og:description", content: "Choose a candidate or employer enquiry to get the conversation started." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://karyvian-sol-tech.lovable.app/contact" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://karyvian-sol-tech.lovable.app/contact" }],
  }),
});

function ContactPage() {
  return <SiteShell>
    <PageIntro eyebrow="Get in touch" title="Tell us what support you’re looking for." accent="support you’re looking for.">
      <p>Choose the enquiry that fits. Share only the details needed to understand your request.</p>
    </PageIntro>
    <section className="content-section">
      <div className="site-container contact-layout">
        <aside className="contact-sidebar">
          <h2 className="text-xl font-bold text-primary">A note before you begin</h2>
          <p className="mt-3 text-sm text-muted-foreground">We're based in Maharashtra, India. Service scope, price, timing, and deliverables are confirmed individually before payment.</p>
          <p className="mt-3 text-sm text-muted-foreground">Career services support preparation and professional development; they do not guarantee interviews, employment, or placement.</p>
          <div className="mt-5 space-y-2 text-sm">
            <p><a className="font-medium underline-offset-4 hover:underline" href={company.contact.phoneHref}>{company.contact.phoneDisplay}</a></p>
            <p><a className="font-medium underline-offset-4 hover:underline" href={`mailto:${company.contact.email}`}>{company.contact.email}</a></p>
          </div>
          <Button asChild variant="outline" className="mt-4">
            <a href={company.contact.whatsappUrl} target="_blank" rel="noopener noreferrer">Chat on WhatsApp <ArrowUpRight aria-hidden="true" /></a>
          </Button>
          <Button asChild variant="ghost" className="mt-2"><Link to="/privacy">Read the privacy notice <ArrowRight aria-hidden="true" /></Link></Button>
        </aside>
        <div>
          <section className="form-panel" aria-labelledby="candidate-enquiry-title">
            <h2 id="candidate-enquiry-title">Candidate enquiry</h2>
            <p className="text-sm text-muted-foreground">For resume, profile, interview, career guidance, and job-search support.</p>
            <EnquiryForm kind="candidate" />
          </section>
          <section className="form-panel" aria-labelledby="employer-enquiry-title">
            <h2 id="employer-enquiry-title">Employer enquiry</h2>
            <p className="text-sm text-muted-foreground">For recruitment support and hiring requirements.</p>
            <EnquiryForm kind="employer" />
          </section>
        </div>
      </div>
    </section>
  </SiteShell>;
}