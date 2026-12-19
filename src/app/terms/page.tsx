import type { Metadata } from "next";
import LegalPage, { type LegalSection } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Terms and Conditions governing websites, custom software, AI automation, and digital products provided by Ninthwave.",
  alternates: { canonical: "/terms" },
};

const SECTIONS: LegalSection[] = [
  {
    title: "Acceptance of Terms",
    body: [
      "By accessing ninthwave.in, requesting a quote, engaging Ninthwave for software or web development services, or purchasing any digital product or software license (including Vanij Billing Software and custom systems), you agree to be bound by these Terms & Conditions. If you are entering into these terms on behalf of a business or legal entity, you represent that you have the authority to bind that entity.",
    ],
  },
  {
    title: "Scope of Services & Products",
    body: [
      "Ninthwave provides digital engineering services and software products, including but not limited to:",
      {
        list: [
          "Business websites, e-commerce storefronts, and high-conversion landing pages.",
          "Custom web applications, ERP modules, client portals, and API integrations.",
          "AI workflows, process automation, smart alerts, and business software.",
          "Proprietary digital products, SaaS platforms, and software licenses.",
        ],
      },
      "Exact project scope, deliverables, timelines, and pricing are governed by the written proposal, quotation, or Proforma Invoice accepted by the client.",
    ],
  },
  {
    title: "Pricing, Taxes & Payments",
    body: [
      "All fees are quoted in Indian Rupees (INR) unless explicitly stated otherwise. Applicable Goods and Services Tax (GST) and payment gateway or card processing charges (where applicable) are communicated prior to payment.",
      "Payments are processed through authorized payment gateways (such as Razorpay), UPI, NEFT/IMPS, or bank transfer. Work on custom projects commences upon receipt of the agreed advance/milestone payment. Official GST Tax Invoices are issued upon realization of payment.",
    ],
  },
  {
    title: "Client Responsibilities",
    body: [
      "Timely delivery depends on client cooperation. The client agrees to:",
      {
        list: [
          "Provide accurate business information, branding assets, domain/hosting access, and approvals within agreed timelines.",
          "Ensure that all content, logos, images, and data supplied to Ninthwave are legally owned or licensed by the client.",
          "Review deliverables and report defects or change requests within the specified review window.",
        ],
      },
    ],
  },
  {
    title: "Intellectual Property Rights",
    body: [
      "Upon full and final payment of all applicable fees, the client receives ownership or the agreed commercial usage license for the custom deliverables created specifically for their project.",
      "Ninthwave retains all intellectual property rights over its pre-existing frameworks, reusable code libraries, proprietary SaaS products, and software architectures. Third-party software, themes, fonts, and APIs remain subject to their respective third-party licenses.",
    ],
  },
  {
    title: "Acceptable Use & Restrictions",
    body: [
      "You agree not to reverse-engineer, resell, redistribute without authorization, or use Ninthwave's software, websites, or automation systems for any unlawful, fraudulent, or prohibited activity under Indian law.",
    ],
  },
  {
    title: "Limitation of Liability & Warranties",
    body: [
      "While Ninthwave engineers systems for reliability and security, services and software are provided on an 'as-is' and 'as-available' basis subject to the agreed support scope. Ninthwave shall not be liable for indirect, incidental, or consequential damages, loss of profits, or downtime caused by third-party hosting providers, internet outages, payment gateways, or external APIs.",
      "In all cases, Ninthwave's maximum aggregate liability arising out of any claim shall not exceed the total fees actually paid by the client to Ninthwave for the specific service or product giving rise to the claim during the preceding three (3) months.",
    ],
  },
  {
    title: "Governing Law & Jurisdiction",
    body: [
      "These Terms & Conditions shall be governed by and construed in accordance with the laws of India. Any disputes arising out of or in connection with these terms shall be subject to the exclusive jurisdiction of the competent courts in Dharmanagar, Tripura, India.",
    ],
  },
];

export default function TermsPage() {
  return (
    <LegalPage
      eyebrow="Legal · Terms of Service"
      title="Terms & Conditions"
      effectiveDate="19 December 2026"
      summary="Clear terms governing software licenses, custom engineering, web development, payments, and client engagements with Ninthwave."
      sections={SECTIONS}
      activePath="/terms"
    />
  );
}
