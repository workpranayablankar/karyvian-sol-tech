import { z } from "zod";

import { packages, projectEnquiryTypes } from "@/lib/site-content";

const common = {
  consent_given: z.boolean().refine((value) => value, { message: "Please agree to the privacy notice." }),
  website: z.string().max(0, "Invalid submission.").optional().default(""),
};

const phoneSchema = z
  .string()
  .trim()
  .min(6, "Enter a valid phone number.")
  .max(24, "Phone number is too long.")
  .regex(/^[+\d\s().-]+$/, "Enter a valid phone number.");

export const candidateEnquirySchema = z.object({
  enquiry_type: z.literal("candidate"),
  full_name: z.string().trim().min(2, "Enter your name.").max(100),
  email: z.string().trim().email("Enter a valid email address.").max(254),
  phone: phoneSchema,
  qualification_or_profession: z.string().trim().min(2).max(160),
  experience_level: z.enum(["Student or fresher", "Less than 2 years", "2–5 years", "More than 5 years"]),
  preferred_service: z.enum([
    "Resume Review",
    "Profile Optimization",
    "Interview Preparation",
    "Career Guidance",
    "Job-Search Strategy",
    "Other",
  ]),
  career_goal: z.string().trim().min(5, "Tell us a little about your career goal.").max(1200),
  additional_details: z.string().trim().max(1500).optional().default(""),
  ...common,
});

export const employerEnquirySchema = z.object({
  enquiry_type: z.literal("employer"),
  company_name: z.string().trim().min(2, "Enter your company name.").max(160),
  contact_person: z.string().trim().min(2, "Enter a contact name.").max(100),
  business_email: z.string().trim().email("Enter a valid business email.").max(254),
  phone: phoneSchema,
  hiring_requirements: z.string().trim().min(5).max(1500),
  job_roles_and_openings: z.string().trim().min(2).max(500),
  expected_timeline: z.string().trim().min(2).max(160),
  additional_details: z.string().trim().max(1500).optional().default(""),
  ...common,
});

export const projectEnquirySchema = z.object({
  enquiry_type: z.literal("project"),
  full_name: z.string().trim().min(2, "Enter your name.").max(100),
  email: z.string().trim().email("Enter a valid email address.").max(254),
  phone: phoneSchema,
  company_name: z.string().trim().max(160).optional().default(""),
  project_type: z.enum(projectEnquiryTypes),
  project_description: z.string().trim().min(10, "Describe your project in a little more detail.").max(2000),
  estimated_budget: z.string().trim().min(2, "Enter an estimated budget.").max(160),
  expected_timeline: z.string().trim().min(2, "Enter an expected timeline.").max(160),
  ...common,
});

export const enquirySchema = z.discriminatedUnion("enquiry_type", [candidateEnquirySchema, employerEnquirySchema]);

// Details a customer shares before the payment screen opens. The plan price is
// never accepted from the client: the server looks it up from the plan name.
export const planIntentSchema = z.object({
  plan_name: z.enum(packages.map((p) => p.name) as [string, ...string[]]),
  full_name: z.string().trim().min(2, "Enter your name.").max(100),
  phone: phoneSchema,
  email: z
    .string()
    .trim()
    .max(254)
    .optional()
    .default("")
    .refine((value) => value === "" || z.string().email().safeParse(value).success, {
      message: "Enter a valid email address.",
    }),
  consent_given: z.boolean().refine((value) => value, { message: "Please agree to the privacy notice." }),
  website: z.string().max(0, "Invalid submission.").optional().default(""),
});

export type CandidateEnquiry = z.infer<typeof candidateEnquirySchema>;
export type EmployerEnquiry = z.infer<typeof employerEnquirySchema>;
export type EnquirySubmission = z.infer<typeof enquirySchema>;
export type ProjectEnquiry = z.infer<typeof projectEnquirySchema>;