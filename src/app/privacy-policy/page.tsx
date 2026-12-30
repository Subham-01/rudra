import type { Metadata } from "next";
import PolicyPage from "@/app/components/PolicyPage";

export const metadata: Metadata = {
  title: "Privacy Policy | Hotel Rudra Regency",
  description: "Learn how Hotel Rudra Regency handles personal information, reservations, and payments made through its website.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <PolicyPage
      title="Privacy Policy"
      intro="This policy explains how Hotel Rudra Regency handles information when you visit rudraregency.com, contact us, make a reservation, or use an online payment option. We use information only for legitimate hotel, booking, support, safety, and legal purposes."
      sections={[
        {
          heading: "Information we may collect",
          paragraphs: [
            "Depending on how you use our website and services, we may collect information you provide, such as your name, phone number, email address, reservation dates, room or event preferences, and messages sent to us.",
            "For a payment or refund, we may receive the amount, transaction status, booking details, and a payment reference needed to verify and support the transaction. Our website may also receive basic technical information, such as browser, device, and usage data.",
          ],
        },
        {
          heading: "How we use information",
          bullets: [
            "Respond to enquiries and manage reservations, hotel services, and guest support.",
            "Verify payments, address payment questions, and process eligible refunds.",
            "Maintain website operations, protect against misuse, and comply with applicable legal obligations.",
            "Send service-related updates; promotional messages are sent only where permitted and can be declined.",
          ],
        },
        {
          heading: "Online payments and PhonePe",
          paragraphs: [
            "Where PhonePe is offered as a payment option, your payment is handled through PhonePe and the relevant payment, banking, or card network partners under their applicable terms and privacy practices. We may receive transaction status and reference information needed to reconcile your booking and assist with payment support.",
            "Hotel Rudra Regency will not ask you to disclose your UPI PIN, payment password, or one-time password to staff by phone, email, or message. Enter payment credentials only in the payment provider's checkout flow and never share them with anyone.",
          ],
        },
        {
          heading: "When information is shared",
          paragraphs: [
            "We share only information needed to provide the requested service with relevant providers, such as payment processors, booking or website service providers, and customer-support providers. We may also disclose information when required by law or to protect guests, the hotel, or our legal rights. We do not sell personal information.",
          ],
        },
        {
          heading: "Cookies, retention, and security",
          paragraphs: [
            "Our website or its service providers may use cookies or similar technologies for essential site operation, preferences, and usage measurement. You can manage cookies through your browser, although some site features may not work as intended if they are disabled.",
            "We retain information for as long as reasonably needed to handle your enquiry or booking, meet operational needs, resolve disputes, and comply with legal requirements. We use reasonable safeguards, but no internet transmission or storage system can be guaranteed to be completely secure.",
          ],
        },
        {
          heading: "Your choices and policy updates",
          paragraphs: [
            "You may contact us to request access to, correction of, or deletion of personal information, subject to applicable law and records we are required to keep. We may update this policy from time to time; the latest version will be published on this page.",
            "This website and our hotel services are intended for adults making or managing a reservation. Please contact us if you believe a child has provided personal information without appropriate consent.",
          ],
        },
      ]}
    />
  );
}
