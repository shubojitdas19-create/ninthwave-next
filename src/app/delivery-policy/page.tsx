import type { Metadata } from "next";
import LegalPage, { type LegalSection } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Delivery & Fulfillment Policy",
  description:
    "Digital delivery, onboarding, and service fulfillment timelines for Ninthwave software products and engineering services.",
  alternates: { canonical: "/delivery-policy" },
};

const SECTIONS: LegalSection[] = [
  {
    title: "100% Digital Delivery",
    body: [
      "Ninthwave exclusively delivers digital products, software licenses, websites, cloud deployments, and automation services. No physical goods are shipped, and no physical shipping charges apply unless explicitly agreed in a separate hardware/onsite contract.",
    ],
  },
  {
    title: "Delivery Timelines",
    body: [
      {
        list: [
          "Ready-to-Use Software Licenses (e.g., Vanij Billing Software): Provisioned and delivered digitally via email/WhatsApp within 24 hours of payment confirmation (typically within a few hours during business hours).",
          "Websites & Landing Pages: Delivered in staged preview milestones, typically within 7–21 business days depending on scope and timely receipt of client content.",
          "Custom Software, ERP & AI Automation: Delivered in agreed sprint milestones as specified in the project proposal or Proforma Invoice.",
        ],
      },
    ],
  },
  {
    title: "Mode of Fulfillment & Confirmation",
    body: [
      "Deliverables are handed over electronically through secure download links, cloud staging/production URLs, license credentials, or source repository transfers to the client's registered email address and phone number.",
      "Upon payment confirmation and fulfillment, an official GST Tax Invoice and onboarding confirmation are sent to your registered email.",
    ],
  },
  {
    title: "Non-Delivery or Access Issues",
    body: [
      "If you do not receive your software access, license credentials, or onboarding confirmation within 24 hours of successful payment, please contact us immediately at business@ninthwave.in or +91 69097 92826 with your payment reference ID.",
    ],
  },
];

export default function DeliveryPolicyPage() {
  return (
    <LegalPage
      eyebrow="Legal · Service Fulfillment"
      title="Delivery & Fulfillment Policy"
      effectiveDate="19 December 2026"
      summary="How and when Ninthwave delivers digital software licenses, websites, and custom engineering milestones."
      sections={SECTIONS}
      activePath="/delivery-policy"
    />
  );
}
