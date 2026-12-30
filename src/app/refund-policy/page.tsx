import type { Metadata } from "next";
import PolicyPage from "@/app/components/PolicyPage";

export const metadata: Metadata = {
  title: "Refund Policy | Hotel Rudra Regency",
  description: "Review the cancellation and refund process for bookings and payments with Hotel Rudra Regency.",
  alternates: { canonical: "/refund-policy" },
};

export default function RefundPolicyPage() {
  return (
    <PolicyPage
      title="Refund Policy"
      intro="This policy explains how cancellation requests and eligible refunds for Hotel Rudra Regency bookings and services are handled."
      sections={[
        {
          heading: "Cancellation and refund eligibility",
          paragraphs: [
            "Refund eligibility depends on the cancellation and payment terms provided for the specific room, event, or service when you make your booking. Please review those terms before paying. Any non-refundable amount or cancellation charge will be applied only where it was disclosed as part of the booking terms.",
            "To request a cancellation or refund, contact us using the details below and provide your booking name, booking reference, and payment reference if available. We will review the request and confirm whether a refund is due.",
          ],
        },
        {
          heading: "Refund processing time",
          paragraphs: [
            "Once a refund is approved, Hotel Rudra Regency will initiate it within 7 working days. Approved refunds are generally returned to the original payment method. The time taken for the amount to appear in your account can depend on the payment provider, bank, or card issuer.",
          ],
        },
        {
          heading: "Changes, no-shows, and partial refunds",
          paragraphs: [
            "Changes to a booking, missed check-in or event dates, and requests for partial refunds are handled according to the terms shared for that booking. Please contact us as soon as possible so our team can review your request. A payment-provider transaction reference may be needed to trace a payment.",
          ],
        },
        {
          heading: "Payment security",
          paragraphs: [
            "If you paid through PhonePe, use the payment reference from your transaction when contacting us. Do not share your UPI PIN, one-time password, or payment password with hotel staff; these are not required to process a refund.",
          ],
        },
      ]}
    />
  );
}
