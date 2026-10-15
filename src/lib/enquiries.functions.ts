import { createServerFn } from "@tanstack/react-start";

import { enquirySchema } from "@/lib/enquiry-schemas";

export const submitEnquiry = createServerFn({ method: "POST" })
  .inputValidator((input) => enquirySchema.parse(input))
  .handler(async ({ data }) => {
    try {
      const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
      const record =
        data.enquiry_type === "candidate"
          ? {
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
            }
          : {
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
            };

      const { error } = await supabaseAdmin.from("karyvian_enquiries").insert(record);
      if (error) return { ok: false as const };
      return { ok: true as const };
    } catch {
      return { ok: false as const };
    }
  });