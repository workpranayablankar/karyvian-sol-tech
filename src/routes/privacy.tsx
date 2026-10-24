import { Link, createFileRoute } from "@tanstack/react-router";

import { PageIntro, SiteShell } from "@/components/site/site-shell";

export const Route = createFileRoute("/privacy")({
  component: PrivacyPage,
  head: () => ({
    meta: [
      { title: "Privacy Notice (Draft) | Karyvian Solutions" },
      { name: "description", content: "Draft privacy notice explaining the details collected through Karyvian Solutions candidate and employer enquiry forms." },
      { property: "og:title", content: "Privacy Notice (Draft) | Karyvian Solutions" },
      { property: "og:description", content: "Review how enquiry details are used by Karyvian Solutions. This draft requires owner review." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://verified-talent-site.lovable.app/privacy" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://verified-talent-site.lovable.app/privacy" }],
  }),
});

function PrivacyPage() {
  return <SiteShell>
    <PageIntro eyebrow="Information" title="Privacy notice"><span className="policy-draft">Draft — owner review required</span></PageIntro>
    <section className="content-section"><div className="site-container max-w-3xl">
      <p className="notice-box">This draft is for review and is not a final legal notice. The business owner should confirm the details, retention periods, and applicable requirements before publication.</p>
      <h2>Information you provide</h2><p>When you send an enquiry, the form may collect your name, email address, phone number, and details relevant to your request. Candidate enquiries can include your profession or qualification, experience level, preferred service, career goal, and optional message. Employer enquiries can include company and contact details, hiring requirements, roles, openings, timeline, and optional message.</p>
      <h2>How the information is used</h2><p>The information is submitted so Karyvian Solutions can review and respond to your enquiry. Enquiry details are not displayed publicly on this website.</p>
      <h2>Sharing and handling</h2><p>Do not include sensitive personal information that is not needed to respond. The owner should confirm which service providers process enquiry details, whether any sharing is necessary, and how those arrangements are explained before this draft becomes final.</p>
      <h2>Retention and your requests</h2><p>The owner must set and publish an appropriate retention period and a process for requests to access, correct, or remove submitted details. Those specifics have not been confirmed in this draft.</p>
      <h2>Contact about privacy</h2><p>Use the <Link className="text-link !mt-0 !inline" to="/contact">contact page</Link> to send a privacy-related question. No business email address or phone number is published here because official contact details have not been confirmed.</p>
    </div></section>
  </SiteShell>;
}