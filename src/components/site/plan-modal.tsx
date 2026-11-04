import { useEffect, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { QRCodeCanvas } from "qrcode.react";
import { ArrowRight, Check, Copy, Loader2, MessageCircle, ShieldCheck, Smartphone } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { planIntentSchema } from "@/lib/enquiry-schemas";
import { submitPlanIntent } from "@/lib/enquiries.functions";
import { careerDisclaimer, packages, upiPayment } from "@/lib/site-content";
import { buildUpiUri, whatsappConfirmUrl } from "@/lib/upi";

type Plan = (typeof packages)[number];
type Step = "details" | "contact" | "payment";

export function PlanModal({
  plan,
  open,
  onOpenChange,
}: {
  plan: Plan | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const submitPlanIntentFn = useServerFn(submitPlanIntent);
  const [step, setStep] = useState<Step>("details");
  const [copied, setCopied] = useState(false);
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [honeypot, setHoneypot] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (open) {
      setStep("details");
      setCopied(false);
      setError(null);
      setSaving(false);
      setFullName("");
      setPhone("");
      setEmail("");
      setConsent(false);
      setHoneypot("");
    }
  }, [open, plan?.name]);

  if (!plan) return null;

  const uri = buildUpiUri(plan.name, plan.price);
  const contact = { fullName: fullName.trim(), phone: phone.trim() };

  async function handleContinueToPayment(event: React.FormEvent) {
    event.preventDefault();
    setError(null);

    const parsed = planIntentSchema.safeParse({
      plan_name: plan!.name,
      full_name: fullName,
      phone,
      email,
      consent_given: consent,
      website: honeypot,
    });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Please check your details and try again.");
      return;
    }

    setSaving(true);
    const result = await submitPlanIntentFn({ data: parsed.data });
    setSaving(false);
    if (!result.ok) {
      setError("Could not save your details right now. Please try again.");
      return;
    }
    setStep("payment");
  }

  async function copyUpiId() {
    try {
      await navigator.clipboard.writeText(upiPayment.upiId);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg">
        {step === "details" ? (
          <>
            <DialogHeader>
              <DialogTitle className="text-left">{plan.name} plan</DialogTitle>
              <DialogDescription className="text-left">{plan.audience}</DialogDescription>
            </DialogHeader>
            <p className="price-amount">₹{plan.price.toLocaleString("en-IN")}</p>
            <p className="text-sm text-muted-foreground">Everything covered under this plan:</p>
            <ul className="check-list">
              {plan.includes.map((item) => (
                <li key={item}>
                  <Check aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
            <p className="text-sm text-muted-foreground">{upiPayment.paymentNote}</p>
            <Button className="w-full" onClick={() => setStep("contact")}>
              Continue <ArrowRight aria-hidden="true" />
            </Button>
          </>
        ) : step === "contact" ? (
          <>
            <DialogHeader>
              <DialogTitle className="text-left">Your details before payment</DialogTitle>
              <DialogDescription className="text-left">
                Share your name and number so we can confirm your payment and start your service.
              </DialogDescription>
            </DialogHeader>
            <p className="text-sm font-medium">
              {plan.name} plan · ₹{plan.price.toLocaleString("en-IN")}
            </p>
            <form className="flex flex-col gap-4" onSubmit={handleContinueToPayment} noValidate>
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="plan-full-name">Full name *</Label>
                <Input
                  id="plan-full-name"
                  name="full_name"
                  autoComplete="name"
                  value={fullName}
                  onChange={(event) => setFullName(event.target.value)}
                  required
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="plan-phone">Phone number (WhatsApp preferred) *</Label>
                <Input
                  id="plan-phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  value={phone}
                  onChange={(event) => setPhone(event.target.value)}
                  required
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="plan-email">Email (optional)</Label>
                <Input
                  id="plan-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                />
              </div>
              {/* Honeypot: hidden from people, catches bots */}
              <input
                type="text"
                name="website"
                value={honeypot}
                onChange={(event) => setHoneypot(event.target.value)}
                className="hidden"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
              />
              <div className="flex items-start gap-2">
                <Checkbox
                  id="plan-consent"
                  checked={consent}
                  onCheckedChange={(checked) => setConsent(checked === true)}
                  className="mt-0.5"
                />
                <Label htmlFor="plan-consent" className="text-sm font-normal leading-snug">
                  I agree to the privacy notice and to be contacted about this plan. *
                </Label>
              </div>
              {error ? (
                <p role="alert" className="text-sm text-destructive">
                  {error}
                </p>
              ) : null}
              <Button type="submit" className="w-full" disabled={saving}>
                {saving ? (
                  <>
                    <Loader2 size={16} className="animate-spin" aria-hidden="true" /> Saving your details…
                  </>
                ) : (
                  <>
                    Continue to payment <ArrowRight aria-hidden="true" />
                  </>
                )}
              </Button>
            </form>
          </>
        ) : (
          <>
            <DialogHeader>
              <DialogTitle className="text-left">Pay ₹{plan.price.toLocaleString("en-IN")} for the {plan.name} plan</DialogTitle>
              <DialogDescription className="text-left">
                Scan the QR with any UPI app (GPay, PhonePe, Paytm, CRED) or pay directly to {upiPayment.upiId}.
              </DialogDescription>
            </DialogHeader>
            <div className="upi-payment-box">
              <QRCodeCanvas value={uri} size={200} level="M" marginSize={0} bgColor="#ffffff" fgColor="#000000" />
              <p className="text-sm font-medium">{upiPayment.payeeName}</p>
              <p className="text-sm text-muted-foreground">{upiPayment.upiId}</p>
              <Button variant="outline" size="sm" onClick={copyUpiId}>
                <Copy size={14} aria-hidden="true" />
                {copied ? "UPI ID copied" : "Copy UPI ID"}
              </Button>
            </div>
            <Button asChild className="w-full">
              <a href={uri}>
                <Smartphone size={16} aria-hidden="true" />
                Open in UPI app
              </a>
            </Button>
            <Button asChild className="w-full" variant="secondary">
              <a href={whatsappConfirmUrl(plan.name, plan.price, contact)} target="_blank" rel="noopener noreferrer">
                <MessageCircle size={16} aria-hidden="true" />
                I&apos;ve paid — confirm on WhatsApp
              </a>
            </Button>
            <p className="text-sm text-muted-foreground">
              <ShieldCheck size={14} className="mr-1 inline" aria-hidden="true" />
              {upiPayment.confirmNote}
            </p>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
