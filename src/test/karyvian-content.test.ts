import { describe, expect, it } from "vitest";

import { candidateEnquirySchema, employerEnquirySchema } from "@/lib/enquiry-schemas";
import { company, interviewGoal, packages } from "@/lib/site-content";

describe("Karyvian package pricing", () => {
  it("keeps the three example package prices from the brief", () => {
    expect(packages.map(({ name, price }) => [name, price])).toEqual([
      ["Starter", 499],
      ["Professional", 999],
      ["Interview Ready", 1499],
    ]);
  });
});

describe("owner-confirmed contact details", () => {
  it("shows the phone and WhatsApp number from the poster", () => {
    expect(company.contact.phoneDisplay).toBe("+91 7447332480");
    expect(company.contact.phoneHref).toBe("tel:+917447332480");
    expect(company.contact.whatsappUrl).toBe("https://wa.me/917447332480");
  });

  it("shows the email from the poster", () => {
    expect(company.contact.email).toBe("prajwalkhapekar96@gmail.com");
  });

  it("states the monthly interview goal with its dependency caveat", () => {
    expect(interviewGoal.headline).toContain("4–5");
    expect(interviewGoal.detail).toContain("depend");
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