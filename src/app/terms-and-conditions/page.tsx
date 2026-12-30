import type { Metadata } from "next";
import PolicyPage from "@/app/components/PolicyPage";

export const metadata: Metadata = {
  title: "Terms & Conditions | Hotel Rudra Regency",
  description: "Read the terms for using the Hotel Rudra Regency website, enquiries, reservations, and payments.",
  alternates: { canonical: "/terms-and-conditions" },
};

export default function TermsAndConditionsPage() {
  return (
    <PolicyPage
      title="Terms & Conditions"
      intro="These terms apply to your use of rudraregency.com and enquiries or reservations made with Hotel Rudra Regency. By using the website or proceeding with a booking, you agree to the applicable terms described here and the booking-specific terms shared with you."
      sections={[
        {
          heading: "Website information and room rates",
          paragraphs: [
            "Website content, images, facilities, offers, and availability are provided for general information and may change. Room prices displayed as starting rates are indicative, subject to change, and may vary with dates, availability, selected inclusions, and applicable taxes. Confirm the final rate, inclusions, and applicable charges with the hotel before payment.",
          ],
        },
        {
          heading: "Reservations and payments",
          paragraphs: [
            "An enquiry or payment request does not by itself confirm a reservation. A booking is confirmed when Hotel Rudra Regency communicates confirmation and any required booking details. Payment requirements and due dates will be shared for the relevant booking.",
            "Online payments, where available, are subject to authorization by the payment provider and relevant financial institution. PhonePe and its payment partners may apply their own terms. Never disclose your UPI PIN, one-time password, or payment password to hotel staff.",
          ],
        },
        {
          heading: "Cancellations and refunds",
          paragraphs: [
            "Cancellation eligibility, applicable charges, and refund processing are governed by the terms provided for your specific booking and our Refund Policy. Approved refunds are initiated within 7 working days; the payment provider or bank may take additional time to post the amount.",
          ],
        },
        {
          heading: "Guest responsibilities and acceptable use",
          paragraphs: [
            "You agree to provide accurate contact and booking information, use the website lawfully, and not interfere with its operation or attempt unauthorized access. Guests must follow the hotel rules and instructions communicated for their stay, event, or use of facilities.",
          ],
        },
        {
          heading: "Third-party services and updates",
          paragraphs: [
            "Some website features may rely on third-party services, including payment providers and external links. Their services are subject to their own terms and privacy practices. We may revise these terms by publishing an updated version on this page; the terms applicable to a confirmed booking will also include the booking-specific information provided to you.",
          ],
        },
        {
          heading: "Applicable law",
          paragraphs: [
            "These terms are governed by the laws of India. Nothing in these terms limits rights that cannot be excluded under applicable law.",
          ],
        },
      ]}
    />
  );
}
