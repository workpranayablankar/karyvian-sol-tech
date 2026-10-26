import { useEffect, useState } from "react";
import { QRCodeCanvas } from "qrcode.react";
import { ArrowRight, Check, Copy, MessageCircle, ShieldCheck, Smartphone } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { careerDisclaimer, packages, upiPayment } from "@/lib/site-content";
import { buildUpiUri, whatsappConfirmUrl } from "@/lib/upi";

type Plan = (typeof packages)[number];

export function PlanModal({
  plan,
  open,
  onOpenChange,
}: {
  plan: Plan | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const [step, setStep] = useState<"details" | "payment">("details");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (open) {
      setStep("details");
      setCopied(false);
    }
  }, [open, plan?.name]);

  if (!plan) return null;

  const uri = buildUpiUri(plan.name, plan.price);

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
            <Button className="w-full" onClick={() => setStep("payment")}>
              Continue to payment <ArrowRight aria-hidden="true" />
            </Button>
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
              <a href={whatsappConfirmUrl(plan.name, plan.price)} target="_blank" rel="noopener noreferrer">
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
