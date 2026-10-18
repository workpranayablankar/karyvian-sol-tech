import { describe, expect, it } from "vitest";

import { candidateEnquirySchema, employerEnquirySchema } from "@/lib/enquiry-schemas";
import { packages } from "@/lib/site-content";

describe("Karyvian package pricing", () => {
  it("keeps the three example package prices from the brief", () => {
    expect(packages.map(({ name, price }) => [name, price])).toEqual([
      ["Starter", 499],
      ["Professional", 999],
      ["Interview Ready", 1499],
    ]);
  });
});

describe("enquiry validation", () => {
  it("rejects a candidate enquiry without consent", () => {
    const result = candidateEnquirySchema.safeParse({
      enquiry_type: "candidate",
      full_name: "Asha Rao",
      email: "asha@example.com",
      phone: "+91 98765 43210",
      qualification_or_profession: "Graduate",
      experience_level: "Student or fresher",
      preferred_service: "Resume Review",
      career_goal: "Improve my resume for entry-level roles.",
      consent_given: false,
    });

    expect(result.success).toBe(false);
  });

  it("rejects an employer enquiry with a filled honeypot", () => {
    const result = employerEnquirySchema.safeParse({
      enquiry_type: "employer",
      company_name: "Acme India",
      contact_person: "Asha Rao",
      business_email: "asha@acme.example",
      phone: "+91 98765 43210",
      hiring_requirements: "Support with a small hiring campaign.",
      job_roles_and_openings: "Two support roles",
      expected_timeline: "Within two months",
      consent_given: true,
      website: "bot-filled-this",
    });

    expect(result.success).toBe(false);
  });
});