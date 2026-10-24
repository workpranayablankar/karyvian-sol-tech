import { useState, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { candidateEnquirySchema, employerEnquirySchema } from "@/lib/enquiry-schemas";
import { submitEnquiry } from "@/lib/enquiries.functions";

type EnquiryKind = "candidate" | "employer";

function Status({ status }: { status: "success" | "error" | null }) {
  if (status === "success") {
    return <p className="form-status form-status-success" role="status">Your enquiry has been received. The team will review it and follow up.</p>;
  }
  if (status === "error") {
    return <p className="form-status form-status-error" role="alert">We couldn’t save your enquiry. Please check the form and try again.</p>;
  }
  return null;
}

export function EnquiryForm({ kind }: { kind: EnquiryKind }) {
  const submit = useServerFn(submitEnquiry);
  const [status, setStatus] = useState<"success" | "error" | null>(null);
  const [busy, setBusy] = useState(false);
  const isCandidate = kind === "candidate";

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    setStatus(null);
    const form = event.currentTarget;
    const formData = new FormData(form);
    const values = Object.fromEntries(formData.entries());
    const payload = {
      ...values,
      enquiry_type: kind,
      consent_given: formData.get("consent_given") === "on",
    };
    const parsed = (isCandidate ? candidateEnquirySchema : employerEnquirySchema).safeParse(payload);
    if (!parsed.success) {
      setStatus("error");
      return;
    }

    setBusy(true);
    try {
      const result = await submit({ data: parsed.data });
      if (!result.ok) {
        setStatus("error");
        return;
      }
      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="honeypot-field" aria-hidden="true">
        <label htmlFor={`${kind}-website`}>Leave this field empty</label>
        <input id={`${kind}-website`} name="website" tabIndex={-1} autoComplete="off" />
      </div>

      {isCandidate ? <CandidateFields /> : <EmployerFields />}

      <div className="form-field-wide mt-5">
        <label className="consent-row">
          <input name="consent_given" type="checkbox" required />
          <span>
            I agree that Karyvian Solutions may use these details to respond to my enquiry, as explained in the{" "}
            <Link className="text-link !mt-0 !inline" to="/privacy">Privacy Policy</Link>.
          </span>
        </label>
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-4">
        <Button type="submit" disabled={busy}>
          {busy ? "Sending…" : isCandidate ? "Send candidate enquiry" : "Send employer enquiry"}
        </Button>
        <Status status={status} />
      </div>
    </form>
  );
}

function CandidateFields() {
  return (
    <div className="form-grid">
      <Field label="Full name" name="full_name" required autoComplete="name" />
      <Field label="Email address" name="email" type="email" required autoComplete="email" />
      <Field label="Phone number" name="phone" type="tel" required autoComplete="tel" />
      <Field label="Current qualification or profession" name="qualification_or_profession" required />
      <SelectField label="Experience level" name="experience_level" options={["Student or fresher", "Less than 2 years", "2–5 years", "More than 5 years"]} />
      <SelectField label="Preferred service" name="preferred_service" options={["Resume Review", "Profile Optimization", "Interview Preparation", "Career Guidance", "Job-Search Strategy", "Other"]} />
      <TextField label="Career goal" name="career_goal" required placeholder="What would you like support with?" />
      <TextField label="Additional message (optional)" name="additional_details" placeholder="Anything else you would like us to know?" />
    </div>
  );
}

function EmployerFields() {
  return (
    <div className="form-grid">
      <Field label="Company name" name="company_name" required autoComplete="organization" />
      <Field label="Contact person" name="contact_person" required autoComplete="name" />
      <Field label="Business email" name="business_email" type="email" required autoComplete="email" />
      <Field label="Phone number" name="phone" type="tel" required autoComplete="tel" />
      <TextField label="Hiring requirements" name="hiring_requirements" required placeholder="Tell us about the support needed." />
      <Field label="Job roles and number of openings" name="job_roles_and_openings" required />
      <Field label="Expected recruitment timeline" name="expected_timeline" required />
      <TextField label="Additional details (optional)" name="additional_details" placeholder="Add any helpful context." />
    </div>
  );
}

function Field({
  label,
  name,
  type = "text",
  required = false,
  autoComplete,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  autoComplete?: string;
}) {
  return (
    <div className="form-field">
      <Label htmlFor={name}>{label}{required ? " *" : ""}</Label>
      <Input id={name} name={name} type={type} required={required} autoComplete={autoComplete} maxLength={254} />
    </div>
  );
}

function TextField({ label, name, required = false, placeholder }: { label: string; name: string; required?: boolean; placeholder?: string }) {
  return (
    <div className="form-field form-field-wide">
      <Label htmlFor={name}>{label}{required ? " *" : ""}</Label>
      <Textarea id={name} name={name} required={required} maxLength={1500} placeholder={placeholder} rows={4} />
    </div>
  );
}

function SelectField({ label, name, options }: { label: string; name: string; options: string[] }) {
  return (
    <div className="form-field">
      <Label htmlFor={name}>{label} *</Label>
      <select id={name} name={name} required defaultValue="">
        <option value="" disabled>Select an option</option>
        {options.map((option) => <option key={option} value={option}>{option}</option>)}
      </select>
    </div>
  );
}