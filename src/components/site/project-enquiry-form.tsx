import { useState, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { projectEnquirySchema } from "@/lib/enquiry-schemas";
import { projectEnquiryTypes } from "@/lib/site-content";
import { submitProjectEnquiry } from "@/lib/enquiries.functions";

export function ProjectEnquiryForm() {
  const submit = useServerFn(submitProjectEnquiry);
  const [status, setStatus] = useState<"success" | "error" | null>(null);
  const [busy, setBusy] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    setStatus(null);
    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = {
      ...Object.fromEntries(formData.entries()),
      enquiry_type: "project" as const,
      consent_given: formData.get("consent_given") === "on",
    };
    const parsed = projectEnquirySchema.safeParse(payload);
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
        <label htmlFor="project-website">Leave this field empty</label>
        <input id="project-website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="form-grid">
        <div className="form-field">
          <Label htmlFor="p-full-name">Full name *</Label>
          <Input id="p-full-name" name="full_name" required autoComplete="name" maxLength={100} />
        </div>
        <div className="form-field">
          <Label htmlFor="p-email">Email address *</Label>
          <Input id="p-email" name="email" type="email" required autoComplete="email" maxLength={254} />
        </div>
        <div className="form-field">
          <Label htmlFor="p-phone">Phone number *</Label>
          <Input id="p-phone" name="phone" type="tel" required autoComplete="tel" maxLength={24} />
        </div>
        <div className="form-field">
          <Label htmlFor="p-company">Company name (optional)</Label>
          <Input id="p-company" name="company_name" autoComplete="organization" maxLength={160} />
        </div>
        <div className="form-field">
          <Label htmlFor="p-type">Project type *</Label>
          <select id="p-type" name="project_type" required defaultValue="">
            <option value="" disabled>Select a project type</option>
            {projectEnquiryTypes.map((option) => <option key={option} value={option}>{option}</option>)}
          </select>
        </div>
        <div className="form-field">
          <Label htmlFor="p-budget">Estimated budget *</Label>
          <Input id="p-budget" name="estimated_budget" required placeholder="e.g. ₹25,000–₹50,000" maxLength={160} />
        </div>
        <div className="form-field form-field-wide">
          <Label htmlFor="p-description">Project description *</Label>
          <Textarea id="p-description" name="project_description" required rows={4} maxLength={2000} placeholder="What are you building, and what problem does it solve?" />
        </div>
        <div className="form-field form-field-wide">
          <Label htmlFor="p-timeline">Expected timeline *</Label>
          <Input id="p-timeline" name="expected_timeline" required placeholder="e.g. Launch within two months" maxLength={160} />
        </div>
      </div>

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
          {busy ? "Sending…" : "Send project enquiry"}
        </Button>
        {status === "success" ? (
          <p className="form-status form-status-success" role="status">Your project enquiry has been received. The team will review it and follow up.</p>
        ) : null}
        {status === "error" ? (
          <p className="form-status form-status-error" role="alert">We couldn’t save your enquiry. Please check the form and try again.</p>
        ) : null}
      </div>
    </form>
  );
}
