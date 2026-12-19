import type { Metadata } from "next";
import LegalPage, { type LegalSection } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Ninthwave collects, uses, protects, and handles personal and payment information in compliance with Indian data protection laws.",
  alternates: { canonical: "/privacy" },
};

const SECTIONS: LegalSection[] = [
  {
    title: "Overview & Compliance",
    body: [
      "Ninthwave ('we', 'our', 'us') respects your privacy and is committed to protecting personal data in accordance with the Information Technology Act, 2000, the Information Technology (Reasonable Security Practices and Procedures and Sensitive Personal Data or Information) Rules, 2011, and the Digital Personal Data Protection Act, 2023 (DPDPA) of India.",
      "This Privacy Policy explains how we collect, use, store, and safeguard information when you visit ninthwave.in, contact us via WhatsApp, phone, or email, or purchase our software and services.",
    ],
  },
  {
    title: "Information We Collect",
    body: [
      "We collect only the information necessary to communicate with you, deliver software or services, and comply with legal/tax obligations:",
      {
        list: [
          "Contact & Business Details: Name, business/brand name, phone number, email address, and billing address.",
          "Project & Support Information: Requirements, technical specifications, files, and communications shared with our team.",
          "Billing & Transaction Metadata: Invoice references, transaction IDs, and payment status confirmations (never your raw card/UPI credentials).",
          "Technical Data: Basic browser, device, and server log data (such as IP address and timestamps) for security and site reliability.",
        ],
      },
    ],
  },
  {
    title: "Payment Security & Third-Party Gateways",
    body: [
      "All online payments are processed through PCI-DSS compliant third-party payment gateways such as Razorpay. Ninthwave does NOT collect, store, or process your credit card numbers, debit card numbers, CVV, net-banking passwords, or UPI PINs on our servers.",
      "When you complete a payment, your transaction is governed by the payment gateway's security standards and privacy policy.",
    ],
  },
  {
    title: "How We Use Your Information",
    body: [
      "We use collected information strictly for legitimate business purposes:",
      {
        list: [
          "Providing quotes, Proforma Invoices, official GST Tax Invoices, and software licenses.",
          "Designing, developing, deploying, and supporting your websites, custom software, or automation systems.",
          "Sending essential service updates, onboarding instructions, and support responses.",
          "Complying with Indian statutory, accounting, and tax regulations.",
        ],
      },
      "We never sell, rent, or trade your personal data to third-party marketers or data brokers.",
    ],
  },
  {
    title: "Cookies & Local Storage",
    body: [
      "ninthwave.in uses minimal browser storage (such as localStorage for your sound toggle preference) and essential functional cookies required for performance and security. We do not use intrusive third-party ad-tracking cookies.",
    ],
  },
  {
    title: "Data Retention & Security",
    body: [
      "We retain personal and billing records only for as long as necessary to fulfill the service, maintain active software support, or satisfy statutory tax/audit retention requirements under Indian law.",
      "We implement industry-standard HTTPS/TLS encryption, access controls, and least-privilege practices to protect your information against unauthorized access or disclosure.",
    ],
  },
  {
    title: "Your Rights",
    body: [
      "Under Indian data protection law, you have the right to request access to your personal data, ask for corrections to inaccurate information, withdraw consent (where processing is consent-based), or request deletion of data no longer required for legal or contractual obligations.",
      "To exercise any of these rights, email us at business@ninthwave.in.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <LegalPage
      eyebrow="Legal · Data Protection"
      title="Privacy Policy"
      effectiveDate="19 December 2026"
      summary="How Ninthwave collects, processes, and protects your business, contact, and payment information."
      sections={SECTIONS}
      activePath="/privacy"
    />
  );
}
