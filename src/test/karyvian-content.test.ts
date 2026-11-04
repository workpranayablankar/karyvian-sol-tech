import { describe, expect, it } from "vitest";

import {
  candidateEnquirySchema,
  employerEnquirySchema,
  planIntentSchema,
  projectEnquirySchema,
} from "@/lib/enquiry-schemas";
import { company, interviewGoal, packages, upiPayment } from "@/lib/site-content";
import { buildUpiUri, whatsappConfirmUrl } from "@/lib/upi";

describe("Infogenify career plan pricing", () => {
  it("keeps the three career consulting plan prices", () => {
    expect(packages.map(({ name, price }) => [name, price])).toEqual([
      ["Starter Plan", 499],
      ["Career Boost", 999],
      ["Career Accelerator", 2999],
    ]);
  });

  it("lists what each plan covers", () => {
    expect(packages[0].includes).toContain("Career guidance session (20 minutes)");
    expect(packages[1].includes).toContain("Relevant job opportunity sharing for 30 days");
    expect(packages[2].includes).toContain("Weekly progress review");
  });
});

describe("UPI payment details", () => {
  it("builds the payment link for the confirmed UPI ID and plan amount", () => {
    const uri = buildUpiUri("Career Boost", 999);
    expect(uri).toContain("pa=pranayablankar%40oksbi");
    expect(uri).toContain("am=999.00");
    expect(uri).toContain("cu=INR");
    expect(uri).toContain("tn=Infogenify%20Career%20Boost");
    expect(uri.startsWith("upi://pay?")).toBe(true);
  });

  it("builds a WhatsApp confirmation link to the business number", () => {
    const url = whatsappConfirmUrl("Starter Plan", 499);
    expect(url).toContain("https://wa.me/917447332480");
    expect(url).toContain("Starter%20Plan");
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
describe("project enquiry validation", () => {
  const validProject = {
    enquiry_type: "project" as const,
    full_name: "Ravi Kumar",
    email: "ravi@example.com",
    phone: "+91 98765 43210",
    company_name: "",
    project_type: "Web Development",
    project_description: "We need a business website with an enquiry form and admin panel.",
    estimated_budget: "₹25,000–₹50,000",
    expected_timeline: "Within two months",
    consent_given: true,
    website: "",
  };

  it("accepts a complete project enquiry", () => {
    expect(projectEnquirySchema.safeParse(validProject).success).toBe(true);
  });

  it("rejects a project enquiry without a real project description", () => {
    expect(projectEnquirySchema.safeParse({ ...validProject, project_description: "short" }).success).toBe(false);
  });

  it("rejects a project enquiry without consent", () => {
    expect(projectEnquirySchema.safeParse({ ...validProject, consent_given: false }).success).toBe(false);
  });
});
