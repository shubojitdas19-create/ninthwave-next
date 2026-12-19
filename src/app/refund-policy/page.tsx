import type { Metadata } from "next";
import LegalPage, { type LegalSection } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Refund & Cancellation Policy",
  description:
    "Clear refund, cancellation, and dispute resolution terms for Ninthwave websites, custom software, and digital products.",
  alternates: { canonical: "/refund-policy" },
};

const SECTIONS: LegalSection[] = [
  {
    title: "General Policy",
    body: [
      "At Ninthwave, we strive for complete transparency before any payment is made. Because our work involves custom software engineering, digital product licensing, and dedicated engineering hours, refunds and cancellations are governed by the clear rules below.",
    ],
  },
  {
    title: "Custom Websites, Software & Automation Projects",
    body: [
      {
        list: [
          "Cancellation Before Kickoff: If a project is cancelled in writing before development or design work has commenced, 100% of the advance paid (less any non-refundable payment gateway fees or third-party purchases already made on your behalf) will be refunded.",
          "Cancellation After Work Begins: Once design, development, or milestone work has started, payments for completed milestones or hours already delivered are non-refundable. Any unused balance for unstarted future milestones may be refunded at Ninthwave's discretion.",
          "Client-Side Delays: Projects paused or abandoned by the client for more than 45 days without written notice are not eligible for a refund.",
        ],
      },
    ],
  },
  {
    title: "Software Licenses & Digital Products",
    body: [
      "For ready-to-deploy software licenses (such as Vanij Billing Software) and SaaS subscriptions:",
      {
        list: [
          "Once a software license key is issued, activated, or deployed to your business environment, the purchase is generally non-refundable.",
          "If the software has a verifiable technical defect that prevents core functionality and our team is unable to resolve or provide a working fix within 7 business days of your written report, you are eligible for a full refund.",
          "Duplicate payments or accidental overcharges are refunded 100% upon verification.",
        ],
      },
    ],
  },
  {
    title: "Non-Refundable Third-Party Costs",
    body: [
      "Payments made toward third-party services—including domain name registrations, cloud hosting, SSL certificates, AI/API credits, SMS/WhatsApp API top-ups, or third-party plugins—are strictly non-refundable once procured.",
    ],
  },
  {
    title: "Refund Processing Timeline",
    body: [
      "All approved refunds are processed within 5–7 business days from the date of approval. Refunds are credited strictly back to the original payment method (credit card, debit card, UPI, or bank account) used during the transaction. Bank or card-issuer settlement times may take an additional 2–5 business days depending on your bank.",
    ],
  },
  {
    title: "How to Request a Cancellation or Refund",
    body: [
      "To request a cancellation or refund, email business@ninthwave.in or message +91 69097 92826 with your Reference / Invoice Number, registered phone/email, and reason for the request. Our team will review and respond within 2 business days.",
    ],
  },
];

export default function RefundPolicyPage() {
  return (
    <LegalPage
      eyebrow="Legal · Cancellations & Refunds"
      title="Refund & Cancellation Policy"
      effectiveDate="19 December 2026"
      summary="Transparent rules and timelines for project cancellations, software licenses, and approved refunds."
      sections={SECTIONS}
      activePath="/refund-policy"
    />
  );
}
