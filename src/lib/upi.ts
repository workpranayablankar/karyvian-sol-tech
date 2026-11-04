import { upiPayment } from "@/lib/site-content";

/**
 * Builds a UPI deep link for a plan payment.
 * URLSearchParams encodes spaces as "+"; UPI apps expect %20.
 */
export function buildUpiUri(planName: string, price: number) {
  const params = new URLSearchParams();
  params.set("pa", upiPayment.upiId);
  params.set("pn", upiPayment.payeeName);
  params.set("am", price.toFixed(2));
  params.set("cu", "INR");
  params.set("tn", `Infogenify ${planName}`);
  return "upi://pay?" + params.toString().replace(/\+/g, "%20");
}

export function whatsappConfirmUrl(planName: string, price: number, contact?: { fullName: string; phone: string }) {
  const message = `Hi Infogenify, I have paid ₹${price.toLocaleString("en-IN")} via UPI for the ${planName} plan.${contact ? ` My name is ${contact.fullName} and my number is ${contact.phone}.` : " My name is: "}`;
  return `https://wa.me/917447332480?text=${encodeURIComponent(message)}`;
}
