import { createServerFn } from "@tanstack/react-start";

import { enquirySchema, planIntentSchema, projectEnquirySchema } from "@/lib/enquiry-schemas";
import { packages } from "@/lib/site-content";

export const submitEnquiry = createServerFn({ method: "POST" })
  .inputValidator((input) => enquirySchema.parse(input))
  .handler(async ({ data }) => {
    try {
      const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
      if (data.enquiry_type === "candidate") {
        const { error } = await supabaseAdmin.from("karyvian_enquiries").insert({
          enquiry_type: data.enquiry_type,
          full_name: data.full_name,
          email: data.email,
          phone: data.phone,
          qualification_or_profession: data.qualification_or_profession,
          experience_level: data.experience_level,
          preferred_service: data.preferred_service,
          career_goal: data.career_goal,
          additional_details: data.additional_details || null,
          consent_given: data.consent_given,
        });
        if (error) return { ok: false as const };
        return { ok: true as const };
      }

      const { error } = await supabaseAdmin.from("karyvian_enquiries").insert({
        enquiry_type: data.enquiry_type,
        full_name: data.contact_person,
        email: data.business_email,
        phone: data.phone,
        company_name: data.company_name,
        contact_person: data.contact_person,
        business_email: data.business_email,
        hiring_requirements: data.hiring_requirements,
        job_roles_and_openings: data.job_roles_and_openings,
        expected_timeline: data.expected_timeline,
        additional_details: data.additional_details || null,
        consent_given: data.consent_given,
      });
      if (error) return { ok: false as const };
      return { ok: true as const };
    } catch {
      return { ok: false as const };
    }
  });

export const submitProjectEnquiry = createServerFn({ method: "POST" })
  .inputValidator((input) => projectEnquirySchema.parse(input))
  .handler(async ({ data }) => {
    try {
      const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
      const { error } = await supabaseAdmin.from("karyvian_project_enquiries").insert({
        full_name: data.full_name,
        email: data.email,
        phone: data.phone,
        company_name: data.company_name || null,
        project_type: data.project_type,
        project_description: data.project_description,
        estimated_budget: data.estimated_budget,
        expected_timeline: data.expected_timeline,
        consent_given: data.consent_given,
      });
      if (error) return { ok: false as const };
      return { ok: true as const };
    } catch {
      return { ok: false as const };
    }
  });

// Records who is about to pay for which plan, before the payment screen opens.
// The amount is looked up from the confirmed plan list, never taken from the client.
export const submitPlanIntent = createServerFn({ method: "POST" })
  .inputValidator((input) => planIntentSchema.parse(input))
  .handler(async ({ data }) => {
    try {
      const plan = packages.find((p) => p.name === data.plan_name);
      if (!plan) return { ok: false as const };
      const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
      const { error } = await supabaseAdmin.from("karyvian_plan_intents").insert({
        plan_name: data.plan_name,
        plan_price: plan.price,
        full_name: data.full_name,
        phone: data.phone,
        email: data.email || null,
        consent_given: data.consent_given,
      });
      if (error) return { ok: false as const };
      return { ok: true as const };
    } catch {
      return { ok: false as const };
    }
  });